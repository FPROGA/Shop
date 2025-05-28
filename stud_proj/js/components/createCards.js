export async function renderPage(cards) {
  const catalog = document.querySelector(".catalog__list");
  catalog.innerHTML = "";
  if (!cards || cards.length === 0) {
    catalog.innerHTML = `<p class="empty-message">Товаров не найдено</p>`;
    return;
  }
  cards.forEach((card) => {
    const liEl = document.createElement("li");
    liEl.classList.add("product-card");
    liEl.dataset.moscow = card.availability.moscow;
    liEl.dataset.orenburg = card.availability.orenburg;
    liEl.dataset.saintpetersburg = card.availability.saintPetersburg;
    liEl.innerHTML = `
        <div class="product-card__visual">
           <img class="product-card__img" src= "${card.image}" height="436" width="290" alt="Изображение товара">
            <div class="product-card__more">
                    <a href="#" class="product-card__link btn btn--icon">
                      <span class="btn__text">В корзину</span>
                      <svg width="24" height="24" aria-hidden="true">
                        <use xlink:href="images/sprite.svg#icon-basket"></use>
                      </svg>
                    </a>
                    <a href="#" class="product-card__link btn btn--secondary">
                      <span class="btn__text">Подробнее</span>
                    </a>
                  </div>
                </div>
                <div class="product-card__info">
                  <h2 class="product-card__title">${card.name}</h2>
                  <span class="product-card__old">
                  <span class="product-card__old-number">${card.price.old}</span>
                  <span class="product-card__old-add">₽</span>
                </span>
                  <span class="product-card__price">
                  <span class="product-card__price-number">${card.price.new}</span>
                  <span class="product-card__price-add">₽</span>
                </span>
                  <div class="product-card__tooltip tooltip">
                    <button class="tooltip__btn" aria-label="Показать подсказку">
                      <svg class="tooltip__icon" width="5" height="10" aria-hidden="true">
                        <use xlink:href="images/sprite.svg#icon-i"></use>
                      </svg>
                    </button>
                 </div>
        
        `;
    catalog.append(liEl);
  });
}
