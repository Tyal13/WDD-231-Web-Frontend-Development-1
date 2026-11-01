import {
    getCapabilityProfile,
    shouldUseLiteMode
} from './capability-profile.js';

const profile = getCapabilityProfile();
const liteMode = shouldUseLiteMode(profile);


if (profile.prefersReducedMotion) {
    document.documentElement.classList.add('reduced-motion');
}

const msg = document.querySelector('h1');
document.querySelector('#profile').textContent = JSON.stringify(profile, null, 2);

if (liteMode) {
    document.documentElement.classList.add('lite');
    console.log('Using lite mode:', profile);
    msg.textContent = 'Lite mode.';
} else {
    import('./enhancements.js')
        .then(() => {
            console.log('Enhancements loaded.');
            msg.textContent = 'Enhancements loaded.';
        })
        .catch((error) => {
            console.warn('Enhancements failed to load:', error);
        });
}
