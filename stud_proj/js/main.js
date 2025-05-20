
import { filterCards } from "./components/filter.js";
import { getCards } from "./components/card.js";
import {sortCards } from "./components/priceSort.js";
import {basket} from "./components/basket.js";
import {displayMenu} from "./components/menu.js";
import { setupFormValidation } from "./components/validation.js";
import { getAccordion } from "./components/accordion.js";
import { getTooltips } from "./components/tippy.js";
import { sliderCards } from "./components/slider.js";
import { getPagination } from "./components/pagination.js";
import { chooseLocation } from "./components/location.js";


window.addEventListener('DOMContentLoaded', async () => {
   displayMenu();
  setupFormValidation();
  getAccordion();
  getTooltips();
  basket();

  const cards = await getCards();

  chooseLocation(cards);
  getPagination(cards);
  filterCards(cards);
  sortCards(cards);
  sliderCards(cards);
});

