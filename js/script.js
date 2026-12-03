
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.textContent = open ? '✕' : '☰';
    });
}

const current = location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === current) {
        a.classList.add('active');
    }
});

const year = document.getElementById('year');

if (year) {
    year.textContent = new Date().getFullYear();
}

// CONTACT FORM - SEND MESSAGE TO WHATSAPP
const form = document.getElementById('whatsappForm');

if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault();

        const data = new FormData(form);

        const message =
            `Hello Ntinda Auto Center!\n\n` +
            `My name is ${data.get('name')}.\n` +
            `My phone number is ${data.get('phone')}.\n` +
            `I am interested in: ${data.get('service')}.\n\n` +
            `Message: ${data.get('message')}`;

        const whatsappNumber = '256762623030';

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, '_blank');
    });
}
