const header = document.querySelector('.site-header');
const menuToggle = document.getElementById('mobile-menu');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-list a');

const closeMobileMenu = () => {
    menuToggle.classList.remove('active');
    navList.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
};

const updateHeaderOnScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
};

menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.classList.toggle('active');
    navList.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
});

window.addEventListener('scroll', updateHeaderOnScroll);
updateHeaderOnScroll();