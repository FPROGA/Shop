export async function sliderCards(cards) {
    const newCards = cards.filter(card => card.goodsOfDay === true);
    const products_list = document.querySelector('.day-products__list.swiper-wrapper');
    products_list.innerHTML = '';
    
    newCards.forEach(card => {
        const liEl = document.createElement('li');
        liEl.classList.add('day-products__item', 'swiper-slide');
        liEl.innerHTML = `
        <div class="product-card product-card--small">
            <div class="product-card__visual">
               <img class="product-card__img" src="${card.image}" height="436" width="290" alt="Изображение товара">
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
            </div>
        `;
        products_list.append(liEl);
    });

    const swiper = new Swiper('.day-products__slider.swiper', {
        direction: 'horizontal',
        slidesPerView: 'auto',
        spaceBetween: 20,
        freeMode: true,
        centeredSlides: false,
        navigation: {
            nextEl: '.day-products__navigation-btn--next',
            prevEl: '.day-products__navigation-btn--prev',
        },
        breakpoints: { 
          768: {
              slidesPerView: 2,
          },
          1024: {
              slidesPerView: 3,
          }
        }
        
    });
    
}