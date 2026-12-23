/* ==========================================================================
   Jóvenes de Emaús — Lógica del sitio
   Lee toda la configuración desde config.js (window.EMAUS_CONFIG).
   ========================================================================== */

(() => {
    'use strict';

    const config = window.EMAUS_CONFIG;
    const $ = (id) => document.getElementById(id);

    document.addEventListener('DOMContentLoaded', () => {
        if (!config) {
            console.warn('EMAUS_CONFIG no está definido. Revisa config.js.');
            return;
        }

        applyConfig();
        setupAccordion();
        setupQR();
        setupTilt($('.card'));
        startEmberParticles();
    });

    /* ---------------------------------------------------------------------
       Inyección de contenido y enlaces desde config.js
       --------------------------------------------------------------------- */
    function applyConfig() {
        setText('config-identity', config.group?.identity);
        setText('config-parish', config.group?.parish);
        setText('group-name', config.group?.name);
        setText('motto-text', config.motto?.text);
        setText('motto-ref', config.motto?.reference);
        setText('group-intro', config.intro);

        const logo = $('logo-image');
        if (logo && config.logo) {
            if (logo.getAttribute('src') !== config.logo.src) logo.src = config.logo.src;
            if (config.logo.alt) logo.alt = config.logo.alt;
        }

        renderPillars();

        // Acordeón "¿Qué es Emaús?"
        setText('emaus-title', config.emaus?.title);
        setText('emaus-quote', config.emaus?.quote);
        setText('emaus-reference', config.emaus?.reference);
        setText('emaus-description', config.emaus?.description);

        // Enlaces de redes sociales
        if (config.social) {
            setLink('facebook-link', 'facebook-label', config.social.facebook, config.social.facebookLabel);
            setLink('instagram-link', 'instagram-label', config.social.instagram, config.social.instagramLabel);

            const facebookLink = $('facebook-link');
            if (facebookLink && config.social.facebookLabel) {
                facebookLink.title = config.social.facebookLabel;
                facebookLink.setAttribute(
                    'aria-label',
                    `Facebook de Jóvenes de Emaús (${config.social.facebookLabel})`
                );
            }

            const instagramLink = $('instagram-link');
            if (instagramLink && config.social.instagramHandle) {
                instagramLink.title = config.social.instagramHandle;
                instagramLink.setAttribute(
                    'aria-label',
                    `Instagram de Jóvenes de Emaús (${config.social.instagramHandle})`
                );
            }
        }
    }

    function setText(id, value) {
        const el = $(id);
        if (el && typeof value === 'string' && value.length > 0) {
            el.textContent = value;
        }
    }

    function setLink(linkId, labelId, href, label) {
        const link = $(linkId);
        const labelEl = $(labelId);
        if (link && typeof href === 'string' && href.length > 0) link.href = href;
        if (labelEl && typeof label === 'string' && label.length > 0) labelEl.textContent = label;
    }

    function renderPillars() {
        const list = $('pillars-list');
        if (!list || !Array.isArray(config.pillars)) return;

        list.textContent = '';

        config.pillars.forEach((pillar) => {
            const li = document.createElement('li');
            li.className = 'pillar';

            const iconWrap = document.createElement('span');
            iconWrap.className = 'pillar-icon';

            const icon = document.createElement('i');
            icon.className = pillar.icon || 'fa-solid fa-star';
            icon.setAttribute('aria-hidden', 'true');

            const name = document.createElement('span');
            name.className = 'pillar-name';
            name.textContent = pillar.name || '';

            const tagline = document.createElement('span');
            tagline.className = 'pillar-tagline';
            tagline.textContent = pillar.tagline || '';

            iconWrap.appendChild(icon);
            li.append(iconWrap, name, tagline);
            list.appendChild(li);
        });
    }

    /* ---------------------------------------------------------------------
       Acordeón "¿Qué es Emaús?"
       --------------------------------------------------------------------- */
    function setupAccordion() {
        const toggle = $('emaus-toggle');
        if (!toggle) return;

        const accordion = toggle.closest('.emaus-accordion');
        const panel = $('emaus-panel');

        toggle.addEventListener('click', () => {
            const isOpen = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!isOpen));
            accordion?.classList.toggle('is-open', !isOpen);
            if (panel) panel.setAttribute('aria-hidden', String(isOpen));
        });
    }

    /* ---------------------------------------------------------------------
       QR dinámico + copiar enlace + descargar QR
       --------------------------------------------------------------------- */
    async function setupQR() {
        const qrContainer = $('qr-code');
        const qrLink = $('qr-link');
        const groupUrl = config.groupUrl;
        if (!qrContainer || !qrLink || !groupUrl) return;

        qrLink.href = groupUrl;

        const copyBtn = $('qr-copy');
        const copyLabel = $('qr-copy-label');
        const downloadBtn = $('qr-download');
        const feedback = $('copy-feedback');
        let feedbackTimer = null;

        function showFeedback(message) {
            if (!feedback) return;
            feedback.textContent = message;
            feedback.classList.add('show');
            clearTimeout(feedbackTimer);
            feedbackTimer = setTimeout(() => {
                feedback.classList.remove('show');
            }, 2600);
        }

        async function copyToClipboard(text) {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
                return;
            }
            // Fallback para contextos sin Clipboard API (p. ej. file://)
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.setAttribute('readonly', '');
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            const ok = document.execCommand('copy');
            textarea.remove();
            if (!ok) throw new Error('No se pudo copiar');
        }

        let qrInstance = null;
        let fallbackImage = null;

        if (typeof window.QRCodeStyling === 'function') {
            const qrOptions = {
                width: 1024,
                height: 1024,
                type: 'canvas',
                data: groupUrl,
                margin: 8,
                qrOptions: {
                    errorCorrectionLevel: 'H',
                },
                dotsOptions: {
                    type: 'extra-rounded',
                    gradient: {
                        type: 'linear',
                        rotation: 0.78,
                        colorStops: [
                            { offset: 0, color: '#8B1E1E' },
                            { offset: 1, color: '#171310' },
                        ],
                    },
                },
                cornersSquareOptions: {
                    type: 'extra-rounded',
                    color: '#8B1E1E',
                },
                cornersDotOptions: {
                    type: 'dot',
                    color: '#D4A24C',
                },
                backgroundOptions: {
                    color: '#F5EDE0',
                },
                image: createEmausQrIcon(),
                imageOptions: {
                    hideBackgroundDots: true,
                    imageSize: 0.34,
                    margin: 4,
                },
            };

            try {
                qrInstance = new window.QRCodeStyling(qrOptions);
                qrInstance.append(qrContainer);
            } catch (error) {
                qrInstance = null;
            }
        }

        // Fallback si el CDN de qr-code-styling no cargó o falló la instancia
        if (!qrInstance) {
            const apiBase = config.qr?.apiBase || 'https://api.qrserver.com/v1/create-qr-code/';
            const size = Math.max(config.qr?.size || 240, 1000);
            fallbackImage = document.createElement('img');
            fallbackImage.alt = 'Código QR oficial de Jóvenes de Emaús';
            fallbackImage.src = `${apiBase}?size=${size}x${size}&data=${encodeURIComponent(groupUrl)}`;
            qrContainer.appendChild(fallbackImage);
        }

        copyBtn?.addEventListener('click', async () => {
            try {
                await copyToClipboard(groupUrl);
                if (copyLabel) copyLabel.textContent = '¡Enlace copiado!';
                showFeedback('Enlace de invitación copiado al portapapeles.');
                setTimeout(() => {
                    if (copyLabel) copyLabel.textContent = 'Copiar enlace';
                }, 2200);
            } catch (error) {
                showFeedback('No se pudo copiar. Mantén presionado el QR para copiar el enlace.');
            }
        });

        downloadBtn?.addEventListener('click', async () => {
            downloadBtn.disabled = true;
            try {
                if (qrInstance) {
                    const fileName = config.qr?.fileName || 'qr-jovenes-de-emaus.png';
                    const name = fileName.replace(/\.[^.]+$/, '');
                    await qrInstance.download({ name, extension: 'png' });
                    showFeedback('QR descargado. ¡Compártelo!');
                } else if (fallbackImage) {
                    window.open(fallbackImage.src, '_blank', 'noopener,noreferrer');
                    showFeedback('Abre la imagen en la nueva pestaña y guárdala desde ahí.');
                }
            } catch (error) {
                showFeedback('No se pudo descargar el QR. Intenta de nuevo.');
            } finally {
                downloadBtn.disabled = false;
            }
        });
    }

    /* Ícono vectorial circular para el centro del QR:
       sol dorado, colina con cruz en vino y sendero con huellas. */
    function createEmausQrIcon() {
        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
                <defs>
                    <clipPath id="ema-clip">
                        <circle cx="120" cy="120" r="113.5"/>
                    </clipPath>
                    <radialGradient id="ema-sun" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stop-color="#F2C97D"/>
                        <stop offset="100%" stop-color="#D4A24C"/>
                    </radialGradient>
                </defs>

                <circle cx="120" cy="120" r="117" fill="#F5EDE0"/>

                <g clip-path="url(#ema-clip)">
                    <circle cx="152" cy="82" r="52" fill="#F2C97D" opacity="0.25"/>
                    <circle cx="152" cy="82" r="30" fill="url(#ema-sun)"/>

                    <path d="M-4 178 C42 146 84 142 122 162 C158 180 196 158 244 150 L244 244 L-4 244 Z"
                        fill="#8B1E1E"/>

                    <rect x="110" y="78" width="9" height="92" rx="2.5" fill="#8B1E1E"/>
                    <rect x="90" y="102" width="49" height="9" rx="2.5" fill="#8B1E1E"/>

                    <path d="M138 236 C168 210 92 198 126 172 C150 154 138 140 150 126"
                        fill="none" stroke="#D4A24C" stroke-width="6" stroke-linecap="round" opacity="0.85"/>

                    <g>
                        <ellipse cx="146" cy="216" rx="3" ry="4.8" transform="rotate(-38 146 216)" fill="#F2C97D"/>
                        <ellipse cx="154" cy="209" rx="3" ry="4.8" transform="rotate(-38 154 209)" fill="#B83227"/>

                        <ellipse cx="139" cy="201" rx="3" ry="4.8" transform="rotate(-14 139 201)" fill="#F2C97D"/>
                        <ellipse cx="147" cy="196" rx="3" ry="4.8" transform="rotate(-14 147 196)" fill="#B83227"/>

                        <ellipse cx="127" cy="186" rx="3" ry="4.8" transform="rotate(22 127 186)" fill="#F2C97D"/>
                        <ellipse cx="134" cy="180" rx="3" ry="4.8" transform="rotate(22 134 180)" fill="#B83227"/>

                        <ellipse cx="132" cy="169" rx="3" ry="4.8" transform="rotate(34 132 169)" fill="#F2C97D"/>
                        <ellipse cx="140" cy="162" rx="3" ry="4.8" transform="rotate(34 140 162)" fill="#B83227"/>

                        <ellipse cx="143" cy="152" rx="3" ry="4.8" transform="rotate(-16 143 152)" fill="#F2C97D"/>
                        <ellipse cx="150" cy="146" rx="3" ry="4.8" transform="rotate(-16 150 146)" fill="#B83227"/>

                        <ellipse cx="147" cy="134" rx="2.8" ry="4.4" transform="rotate(-6 147 134)" fill="#F2C97D"/>
                        <ellipse cx="152" cy="128" rx="2.8" ry="4.4" transform="rotate(-6 152 128)" fill="#B83227"/>
                    </g>
                </g>

                <circle cx="120" cy="120" r="115.5" fill="none" stroke="#D4A24C" stroke-width="3"/>
            </svg>
        `;

        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());
    }

    /* ---------------------------------------------------------------------
       Paralaje 3D (tilt) — solo escritorio con puntero fino, nunca en táctil
       --------------------------------------------------------------------- */
    function setupTilt(card) {
        if (!card) return;

        const isFinePointer = window.matchMedia('(pointer: fine)').matches;
        const isTouch = navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!isFinePointer || isTouch || prefersReduced) return;

        const parent = card.parentNode;
        const tiltWrapper = document.createElement('div');
        tiltWrapper.className = 'card-tilt-wrapper';
        parent.insertBefore(tiltWrapper, card);
        tiltWrapper.appendChild(card);

        const MAX_TILT = 7;
        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let rafId = null;

        function renderTilt() {
            currentX += (targetX - currentX) * 0.16;
            currentY += (targetY - currentY) * 0.16;

            tiltWrapper.style.transform =
                `perspective(1000px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;

            if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
                rafId = requestAnimationFrame(renderTilt);
            } else {
                rafId = null;
            }
        }

        function scheduleRender() {
            if (rafId === null) rafId = requestAnimationFrame(renderTilt);
        }

        tiltWrapper.addEventListener('mousemove', (event) => {
            const rect = tiltWrapper.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            targetY = x * MAX_TILT * 2;
            targetX = -y * MAX_TILT * 2;
            scheduleRender();
        });

        tiltWrapper.addEventListener('mouseleave', () => {
            targetX = 0;
            targetY = 0;
            scheduleRender();
        });
    }

    /* ---------------------------------------------------------------------
       Partículas: brasas y destellos del atardecer en canvas (60 FPS)
       - Sprites pre-renderizados (sin shadowBlur por frame)
       - dt independiente del framerate
       - Pausa cuando la pestaña no es visible
       - Menos partículas en móvil y desactivado con reduced-motion
       --------------------------------------------------------------------- */
    function startEmberParticles() {
        const canvas = $('ember-canvas');
        if (!canvas) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let particles = [];
        let running = false;
        let rafId = null;
        let lastTime = 0;
        let elapsed = 0;

        const emberSprites = [
            createGlowSprite('#F2C97D'),
            createGlowSprite('#D4A24C'),
            createGlowSprite('#B83227'),
            createGlowSprite('#E8D7BE'),
        ];
        const starSprites = [
            createStarSprite('#F2C97D'),
            createStarSprite('#F5EDE0'),
        ];

        function createGlowSprite(color) {
            const size = 64;
            const sprite = document.createElement('canvas');
            sprite.width = size;
            sprite.height = size;
            const sctx = sprite.getContext('2d');
            const c = size / 2;
            const gradient = sctx.createRadialGradient(c, c, 0, c, c, c);
            gradient.addColorStop(0, 'rgba(255, 248, 232, 0.95)');
            gradient.addColorStop(0.22, hexToRgba(color, 0.85));
            gradient.addColorStop(0.55, hexToRgba(color, 0.28));
            gradient.addColorStop(1, hexToRgba(color, 0));
            sctx.fillStyle = gradient;
            sctx.fillRect(0, 0, size, size);
            return sprite;
        }

        function createStarSprite(color) {
            const size = 64;
            const sprite = document.createElement('canvas');
            sprite.width = size;
            sprite.height = size;
            const sctx = sprite.getContext('2d');
            const c = size / 2;

            const glow = sctx.createRadialGradient(c, c, 0, c, c, c);
            glow.addColorStop(0, hexToRgba(color, 0.7));
            glow.addColorStop(0.45, hexToRgba(color, 0.18));
            glow.addColorStop(1, hexToRgba(color, 0));
            sctx.fillStyle = glow;
            sctx.fillRect(0, 0, size, size);

            sctx.fillStyle = 'rgba(255, 250, 236, 0.95)';
            sctx.beginPath();
            const outer = c * 0.72;
            const inner = c * 0.12;
            for (let i = 0; i < 8; i++) {
                const radius = i % 2 === 0 ? outer : inner;
                const angle = (Math.PI / 4) * i - Math.PI / 2;
                const px = c + Math.cos(angle) * radius;
                const py = c + Math.sin(angle) * radius;
                if (i === 0) sctx.moveTo(px, py);
                else sctx.lineTo(px, py);
            }
            sctx.closePath();
            sctx.fill();
            return sprite;
        }

        function hexToRgba(hex, alpha) {
            const value = hex.replace('#', '');
            const r = parseInt(value.substring(0, 2), 16);
            const g = parseInt(value.substring(2, 4), 16);
            const b = parseInt(value.substring(4, 6), 16);
            return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        }

        function createParticle(randomY = true) {
            const isStar = Math.random() < 0.28;
            const size = isStar
                ? 4 + Math.random() * 7
                : 1.4 + Math.random() * 3.4;

            return {
                isStar,
                sprite: isStar
                    ? starSprites[Math.floor(Math.random() * starSprites.length)]
                    : emberSprites[Math.floor(Math.random() * emberSprites.length)],
                baseX: Math.random() * width,
                x: 0,
                y: randomY ? Math.random() * height : height + 20 + Math.random() * 40,
                size,
                speedY: isStar ? 3 + Math.random() * 10 : 10 + Math.random() * 28,
                swayAmp: 6 + Math.random() * 18,
                swayFreq: 0.3 + Math.random() * 0.9,
                phase: Math.random() * Math.PI * 2,
                twinkleFreq: 0.8 + Math.random() * 1.8,
                baseAlpha: isStar ? 0.45 + Math.random() * 0.45 : 0.22 + Math.random() * 0.48,
            };
        }

        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const area = width * height;
            const targetCount = Math.max(18, Math.min(64, Math.round(area / 24000)));
            particles = Array.from({ length: targetCount }, () => createParticle(true));
        }

        function updateAndDraw(dt) {
            elapsed += dt;
            ctx.clearRect(0, 0, width, height);
            ctx.globalCompositeOperation = 'lighter';

            for (const p of particles) {
                p.y -= p.speedY * dt;

                if (p.y < -40) {
                    p.y = height + 20 + Math.random() * 40;
                    p.baseX = Math.random() * width;
                    p.phase = Math.random() * Math.PI * 2;
                }

                const x = p.baseX + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp;
                const twinkle = 0.62 + 0.38 * Math.sin(elapsed * p.twinkleFreq + p.phase);
                const alpha = p.baseAlpha * twinkle;

                ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
                ctx.drawImage(p.sprite, x - p.size, p.y - p.size, p.size * 2, p.size * 2);
            }

            ctx.globalAlpha = 1;
            ctx.globalCompositeOperation = 'source-over';
        }

        function frame(timestamp) {
            if (!running) return;

            if (!lastTime) lastTime = timestamp;
            const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
            lastTime = timestamp;

            updateAndDraw(dt);
            rafId = requestAnimationFrame(frame);
        }

        function start() {
            if (running) return;
            running = true;
            lastTime = 0;
            rafId = requestAnimationFrame(frame);
        }

        function stop() {
            running = false;
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        let resizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                resize();
            }, 150);
        });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stop();
            } else {
                start();
            }
        });

        resize();
        start();
    }
})();
