import {renderPage } from "./createCards.js";

export async function sortCards(cards){
const selectElement = document.querySelector('.catalog__sort-select');
selectElement.addEventListener('change', (e) => {
    const selectedValue = e.target.value;
    console.log(selectedValue);
    
    if (selectedValue === "price-min") {
        cards.sort((a, b) => a.price.new - b.price.new); 
    } else if (selectedValue === "price-max") {
        cards.sort((a, b) => b.price.new - a.price.new); 
    } else if (selectedValue === "rating-max") {
        cards.sort((a, b) => b.rating - a.rating);
    }
     renderPage(cards);
});

}