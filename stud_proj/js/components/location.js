import { getPagination } from "./pagination.js";
import { getTooltips } from "./tippy.js";

export function chooseLocation(cards) {
  const locationCity = document.querySelector(".location__city");
  const locationCityName = document.querySelector(".location__city-name");
  const sublinks = document.querySelectorAll(".location__sublink");

  sublinks.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      let cityKey = "";
      console.log(e.currentTarget.textContent);
      if (e.currentTarget.textContent === "Оренбург") {
        locationCityName.textContent = "Оренбург";
        cityKey = "orenburg";
      } else if (e.currentTarget.textContent === "Москва") {
        locationCityName.textContent = "Москва";
        cityKey = "moscow";
      } else if (e.currentTarget.textContent === "Санкт-Петербург") {
        locationCityName.textContent = "Санкт-Петербург";
        cityKey = "saintPetersburg";
      }

      locationCity.classList.remove("location__city--active");
      const newCards = cards.filter((card) => card.availability[cityKey] > 0);

      getPagination(newCards);
      setTimeout(getTooltips, 50);
    });
  });

  locationCity.addEventListener("click", (e) => {
    e.stopPropagation();
    locationCity.classList.toggle("location__city--active");
  });

}
