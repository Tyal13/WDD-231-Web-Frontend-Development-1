// Global menu: the button opens and closes the nav, and keeps aria-expanded in step.
export default function enableNavigation() {
    const menuButton = document.querySelector('#global-nav-toggle');
    const nav = document.querySelector('.global-nav');

    menuButton.addEventListener('click', (ev) => {
        let target = ev.target;
        if (target.tagName !== 'BUTTON') {
            target = target.closest('button');
        }
        nav.classList.toggle('show');
        target.setAttribute('aria-expanded', nav.classList.contains('show'));
        console.log('toggle');
    });
}
