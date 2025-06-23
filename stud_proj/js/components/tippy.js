export function getTooltips() {
  document.querySelectorAll("[data-tippy-root]").forEach((el) => el.remove());
  const cardElements = document.querySelectorAll(".product-card");

  const cards = Array.from(cardElements).map((cardElement) => ({
    element: cardElement,
    availability: {
      moscow: cardElement.dataset.moscow,
      orenburg: cardElement.dataset.orenburg,
      saintPetersburg: cardElement.dataset.saintPetersburg,
    },
  }));
  cards.forEach((card) => {
    const tooltipButton = card.element.querySelector(".tooltip__btn");

    if (!tooltipButton) {
      console.error("Кнопка тултипа не найдена в карточке:", card);
      return;
    }

    if (!card.availability) {
      console.warn("Нет данных о наличии для карточки:", card);
      return;
    }

    if (tooltipButton._tippy) {
      tooltipButton._tippy.destroy();
    }

    tippy(tooltipButton, {
      arrow: true,
      placement: "bottom",
      animation: "fade",
      content: `
        <div class="tooltip__content">
          <span class="tooltip__text">Наличие товара по городам:</span>
          <ul class="tooltip__list">
            <li class="tooltip__item">
              <span class="tooltip__text">Москва: <span class="tooltip__count">${
                card.availability.moscow === undefined
                  ? 0
                  : card.availability.moscow
              }</span></span>
            </li>
            <li class="tooltip__item">
              <span class="tooltip__text">Оренбург: <span class="tooltip__count">${
                card.availability.orenburg === undefined
                  ? 0
                  : card.availability.orenburg
              } </span></span>
            </li>
            <li class="tooltip__item">
              <span class="tooltip__text">Санкт-Петербург: <span class="tooltip__count">${
                card.availability.saintPetersburg === undefined
                  ? 0
                  : card.availability.saintPetersburg
              }</span></span>
            </li>
          </ul>
        </div>`,
      allowHTML: true,
      theme: "light",
      onShow(instance) {
        console.log("Тултип показан для карточки:", card);
      },
    });
  });
}
