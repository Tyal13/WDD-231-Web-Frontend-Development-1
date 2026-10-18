import spritePath from '../images/sprite.symbol.svg';

export function parkInfoTemplate(info) {
    return `<a href="#" class="hero-banner__title">${info.name}</a>
    <p class="hero-banner__subtitle">
        <span>${info.designation}</span>
        <span>${info.states}</span>
    </p>`;
}

export function parkIntroTemplate(info) {
    return `<h1>${info.fullName}</h1>
    <p>${info.description}</p>`;
}

export function mediaCardTemplate(info) {
    return `<div class="media-card">
        <a href="${info.link}">
            <img src="${info.image}" alt="${info.name}" class="media-card__img">
            <h3 class="media-card__title">${info.name}</h3>
        </a>
        <p>${info.description}</p>
    </div>`;
}

function getMailingAddress(addresses) {
    return addresses.find((address) => address.type === 'Mailing');
}

function getVoicePhone(numbers) {
    const voice = numbers.find((number) => number.type === 'Voice');
    return voice.phoneNumber;
}

export function footerTemplate(info) {
    const mailing = getMailingAddress(info.addresses);
    const voice = getVoicePhone(info.contacts.phoneNumbers);

    return `<section class="contact">
        <h3>Contact Info</h3>
        <h4>Mailing Address:</h4>
        <div>
            <p>${mailing.line1}</p>
            <p>${mailing.city}, ${mailing.stateCode} ${mailing.postalCode}</p>
        </div>
        <h4>Phone:</h4>
        <p>${voice}</p>
    </section>`;
}

export function alertTemplate(alert) {
    let alertType = '';
    switch (alert.category) {
        case 'Park Closure':
            alertType = 'closure';
            break;
        default:
            alertType = alert.category.toLowerCase();
    }
    return `<li class="alert">
        <svg class="icon" focusable="false" aria-hidden="true">
            <use xlink:href="${spritePath}#alert-${alertType}"></use>
        </svg>
        <div>
            <h3 class="alert-${alertType}">${alert.title}</h3>
            <p>${alert.description}</p>
        </div>
    </li>`;
}

function getTodaysHours(operatingHours) {
    if (operatingHours.length === 0) {
        return 'Hours not listed';
    }
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const now = new Date();
    const today = now.toLocaleDateString('en-CA');
    let schedule = operatingHours[0].standardHours;
    (operatingHours[0].exceptions || []).forEach((exception) => {
        if (today >= exception.startDate && today <= exception.endDate) {
            schedule = exception.exceptionHours;
        }
    });
    return schedule[days[now.getDay()]] || 'Hours not listed';
}

function toMinutes(time) {
    const parts = time.match(/(\d+):(\d+)(AM|PM)/i);
    let hours = Number(parts[1]) % 12;
    if (parts[3].toUpperCase() === 'PM') {
        hours += 12;
    }
    return hours * 60 + Number(parts[2]);
}

function isOpenNow(hours) {
    const times = hours.match(/(\d+:\d+[AP]M)\s*-\s*(\d+:\d+[AP]M)/i);
    if (!times) {
        return false;
    }
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    return minutes >= toMinutes(times[1]) && minutes < toMinutes(times[2]);
}

export function visitorCenterTemplate(center) {
    const hours = getTodaysHours(center.operatingHours);
    const open = isOpenNow(hours);
    return `<li class="visitor-center">
        <h3>${center.name}</h3>
        <p class="hours"><span class="${open ? 'open' : 'closed'}">${open ? 'Open now' : 'Closed now'}</span> Today: ${hours}</p>
        <p>${center.description}</p>
        <p>${center.directionsInfo}</p>
    </li>`;
}

export function activityTemplate(activity) {
    return `<li>${activity.name}</li>`;
}
