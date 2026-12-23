/* ==========================================================================
   Jóvenes de Emaús — Configuración central del sitio
   Edita este archivo para actualizar textos, enlaces, pilares y el QR
   sin necesidad de tocar index.html, style.css ni script.js.
   ========================================================================== */

window.EMAUS_CONFIG = {
    group: {
        name: 'Jóvenes de Emaús',
        identity: 'SOMOS EMAÚS',
        parish: 'Parroquia de Nuestra Señora de Guadalupe',
    },

    motto: {
        text: 'Nuestro corazón arde.',
        reference: 'Lc 24, 32',
    },

    intro: 'Grupo Juvenil oficial de la parroquia. Caminamos juntos al caer la tarde, con el corazón encendido y la esperanza puesta en Jesús.',

    pillars: [
        {
            name: 'Fe',
            tagline: 'Caminar con Él',
            icon: 'fa-solid fa-cross',
        },
        {
            name: 'Amistad',
            tagline: 'Caminar juntos',
            icon: 'fa-solid fa-handshake',
        },
        {
            name: 'Camino',
            tagline: 'Hacia Emaús',
            icon: 'fa-solid fa-route',
        },
    ],

    /* URL oficial del grupo: alimenta el QR dinámico y el botón "Copiar enlace".
       Si el grupo cambia de número o de enlace de invitación, actualiza solo esta línea. */
    groupUrl: 'https://wa.me/529711279463?text=Hola%2C%20me%20interesa%20unirme%20al%20grupo%20J%C3%B3venes%20de%20Ema%C3%BAs',

    social: {
        facebook: 'https://www.facebook.com/JovenesDeEmausNtraSraGuadalupe/',
        facebookLabel: '@JovenesDeEmausNtraSraGuadalupe',
        instagram: 'https://www.instagram.com/gj_jovenes_de_emaus/',
        instagramLabel: '@gj_jovenes_de_emaus',
        instagramHandle: '@gj_jovenes_de_emaus',
    },

    emaus: {
        title: '¿Qué es Emaús?',
        quote: '¿No estaba ardiendo nuestro corazón dentro de nosotros cuando nos hablaba en el camino?',
        reference: 'Lucas 24, 32',
        description: 'Emaús es el camino de los discípulos que, al caer la tarde, descubren a Jesús resucitado al partir el pan. En Jóvenes de Emaús vivimos esa experiencia: oración, amistad, servicio y convivencias que avivan la fe y nos impulsan a volver a Jerusalén para compartir la alegría del encuentro.',
    },

    qr: {
        apiBase: 'https://api.qrserver.com/v1/create-qr-code/',
        size: 240,
        fileName: 'qr-jovenes-de-emaus.png',
    },

    logo: {
        src: 'assets/logo-emaus.jpeg',
        alt: 'Logo Jóvenes de Emaús',
    },
};
