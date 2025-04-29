import { renderPage } from "./createCards.js";
export async function getPagination(cards) {
    const items_per_pages=6;
    console.log("вызов есть");
    const amount_of_pages = cards.length/items_per_pages;
    const catalog = document.querySelector('.catalog__pagination');
    for (let i = 1; i< amount_of_pages+1; i++) {
        const liEl = document.createElement('li');
        liEl.innerHTML = `
        <li class="catalog__pagination-item">
            <button class="catalog__pagination-link">${i}</button>
        </li>`;
        catalog.appendChild(liEl);
    }
    renderPage(cards.slice(0, items_per_pages));
    const buttons = document.querySelectorAll('.catalog__pagination-link');
        buttons.forEach((but, i) => {
            but.addEventListener('click', (e) =>{
                const start = i * items_per_pages;
                const end = start + items_per_pages;
                renderPage(cards.slice(start, end));
            });
        });
}