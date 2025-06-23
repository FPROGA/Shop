import { getPagination } from "./pagination.js";
import { getTooltips } from "./tippy.js";

export async function sortCards(cards) {
  const selectElement = document.querySelector(".catalog__sort-select");
  selectElement.addEventListener("change", (e) => {
    const selectedValue = e.target.value;
    console.log(selectedValue);
    const sortedCards = [...cards];

    if (selectedValue === "price-min") {
      sortedCards.sort((a, b) => a.price.new - b.price.new);
      cards.sort((a, b) => a.price.new - b.price.new);
    } else if (selectedValue === "price-max") {
      sortedCards.sort((a, b) => b.price.new - a.price.new);
    } else if (selectedValue === "rating-max") {
      sortedCards.sort((a, b) => b.rating - a.rating);
    }
    getPagination(sortedCards);
    getTooltips();
  });
}
