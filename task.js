const API_URL = 'http://localhost:3333/slow-get-courses';
const CACHE_KEY = 'currency-courses-cache';

const loader = document.getElementById('loader');
const items = document.getElementById('items');

function hideLoader() {
    loader.classList.remove('loader_active');
}

function showLoader() {
    loader.classList.add('loader_active');
}

function renderCourses(valute) {

    items.innerHTML = '';

    Object.values(valute).forEach((currency) => {
        const item = document.createElement('div');
        item.className = 'item';

        item.innerHTML = `
            <div class="item__code">${currency.CharCode}</div>
            <div class="item__value">${currency.Value}</div>
            <div class="item__currency">руб.</div>
        `;

        items.appendChild(item);
    });
}


async function loadCourses() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const data = await response.json();

        const valute = data.response.Valute;

        renderCourses(valute);

        localStorage.setItem(CACHE_KEY, JSON.stringify(valute));
    } catch (error) {
        console.error('Ошибка загрузки курса валют:', error);
    } finally {

        hideLoader();
    }
}

const cached = localStorage.getItem(CACHE_KEY);
if (cached) {
    try {
        renderCourses(JSON.parse(cached));
        hideLoader();
    } catch (e) {
        localStorage.removeItem(CACHE_KEY);
        showLoader();
        loadCourses();
    }
} else {
    showLoader();
    loadCourses();
}

if (cached) {
    loadCourses();
}