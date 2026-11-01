import '../css/style.css';
import '../css/conditions.css';
import { getParkData, getParkAlerts, getVisitorCenterData } from './parkService.mjs';
import { alertTemplate, visitorCenterTemplate, activityTemplate } from './templates.mjs';
import setHeaderFooter from './setHeaderFooter.mjs';
import enableNavigation from './navigation.mjs';

function setAlerts(alerts) {
    const alertsContainer = document.querySelector('.alerts > ul');
    alertsContainer.innerHTML = '';
    const html = alerts.map(alertTemplate);
    alertsContainer.insertAdjacentHTML('beforeend', html.join(''));
}

function setVisitorCenters(centers) {
    const centersContainer = document.querySelector('.visitor ul');
    centersContainer.innerHTML = '';
    const html = centers.map(visitorCenterTemplate);
    centersContainer.insertAdjacentHTML('beforeend', html.join(''));
}

function setActivities(activities) {
    const activitiesContainer = document.querySelector('.activities ul');
    activitiesContainer.innerHTML = '';
    const html = activities.map(activityTemplate);
    activitiesContainer.insertAdjacentHTML('beforeend', html.join(''));
}

async function init() {
    const parkData = await getParkData();
    const alerts = await getParkAlerts(parkData.parkCode);
    const centers = await getVisitorCenterData(parkData.parkCode);
    setHeaderFooter(parkData);
    setAlerts(alerts);
    setVisitorCenters(centers);
    setActivities(parkData.activities);
}

enableNavigation();
init();
