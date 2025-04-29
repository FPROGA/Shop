import {getCards} from "./card.js"
import { renderPage } from "./createCards.js";

export async function filterCards(cards){
    const filterItem = document.querySelectorAll('.catalog-form__item-col');
    const itemCount = document.querySelector('.custom-checkbox__count');
    let currentFilters = new Set();

    filterItem.forEach(item => {
        item.addEventListener('click', (e) => {
            const filterId = e.target.id;
            if (currentFilters.has(filterId)) {
                currentFilters.delete(filterId);
                const newCards = cards.filter(card => {
                    return Array.from(currentFilters).every(f => card.type.includes(f));
                });
            } else {
                currentFilters.add(filterId);
                const newCards = cards.filter(card => card.type.includes(filterId));
                itemCount.textContent = newCards.length;
            }
            itemCount.textContent = newCards.length;
            renderPage(newCards);

        });
    });
}
