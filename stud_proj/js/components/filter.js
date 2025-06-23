import { getPagination } from "./pagination.js";
import { getTooltips } from "./tippy.js";

export async function filterCards(cards) {
  const filterItem = document.querySelectorAll(".catalog-form__item-col");
  const itemCounts = document.querySelectorAll(".custom-checkbox__count");
  let currentFilters = new Set();

  filterItem.forEach((item) => {
    const itemCount = item.querySelector(".custom-checkbox__count");
    item.addEventListener("click", (e) => {
      itemCounts.forEach((i) => {
        i.textContent = "";
      });
      const filterId = e.target.id;
      let newCards = [];
      if (currentFilters.has(filterId)) {
        currentFilters.delete(filterId);
        newCards = cards.filter((card) => {
          return Array.from(currentFilters).every((f) => card.type.includes(f));
        });
        if (currentFilters.size === 0) {
          newCards = [...cards];
        } 
        if (currentFilters.size === 5) {
          newCards = [...cards];
        }
      } else {
        currentFilters.add(filterId);
        newCards = cards.filter((card) => card.type.includes(filterId));
        itemCount.textContent = newCards.length;
      }

      getPagination(newCards);
      setTimeout(getTooltips, 50);
    });
  });

}
