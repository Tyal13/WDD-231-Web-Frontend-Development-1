function mainMenuHandler(ev) {
    const nav = document.querySelector('.global-nav');
    const button = ev.currentTarget;
    nav.classList.toggle('show');
    button.setAttribute('aria-expanded', nav.classList.contains('show'));
}

function subMenuHandler(ev) {
    const toggle = ev.currentTarget;
    const submenu = toggle.closest('li').querySelector('.global-nav__submenu');
    if (!submenu) return;
    submenu.classList.toggle('show');
    toggle.querySelector('.icon').classList.toggle('rotate');
}

export default function enableNavigation() {
    const menuButton = document.querySelector('#global-nav-toggle');
    const subMenuToggles = document.querySelectorAll('.global-nav__split-button__toggle');

    menuButton.addEventListener('click', mainMenuHandler);
    subMenuToggles.forEach((toggle) => toggle.addEventListener('click', subMenuHandler));
}
