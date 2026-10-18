const baseUrl = 'https://developer.nps.gov/api/v1/';

async function getJson(endpoint) {
    const apiKey = '77xRvwqULWfOv0yjDpt8wcIiqq5ev7tbYXwtH793';
    const url = baseUrl + endpoint;
    const options = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'X-Api-Key': apiKey
        }
    };
    const response = await fetch(url, options);
    const data = await response.json();
    console.log(data);
    return data;
}

function listTemplate(item) {
    return `<li><a href="${item.url}">${item.fullName}</a> ${item.states}</li>`;
}

async function renderClimbingList() {
    const endpoint = 'activities/parks?q=climbing';
    const listElement = document.querySelector('#outputList');
    const data = await getJson(endpoint);
    const parks = data.data[0].parks;
    const listHtml = parks.map(listTemplate).join('');
    listElement.innerHTML = listHtml;
}

renderClimbingList();

