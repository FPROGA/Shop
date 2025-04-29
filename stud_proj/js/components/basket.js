const basketList = document.querySelector('.basket__list'); 
const countElement = document.querySelector('.header__user-count');
export function basket() {
    const basketIcon = document.querySelector('.header__user-btn');
    const basket = document.querySelector('.header__basket');
    const emptyBlock = document.querySelector('.basket__empty-block');

    basketIcon.addEventListener('click', (e) => {
        basket.classList.toggle('basket--active');
    });
    const addBasketBtns = document.querySelectorAll('.product-card__link.btn.btn--icon');
    addBasketBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); 
            emptyBlock.remove();
            let currentCount = parseInt(countElement.textContent, 10) || 0;
            currentCount += 1;
            countElement.textContent = currentCount; 
            console.log(e.target);
            addAndDeleteCardToBasket(e.target);

        });
    });
}
function addAndDeleteCardToBasket(button){
    const card = button.closest('.product-card');
    const liEl = document.createElement('li');
    liEl.classList.add('basket__item');
    const image = card.querySelector('.product-card__img').src;
    const name = card.querySelector('.product-card__title').textContent;
    const price = card.querySelector('.product-card__price-number').textContent;
    liEl.innerHTML = `
    <div class="basket__img">
                  <img src= "${image}"  alt="Фотография товара" height="60" width="60">
                </div>
                <span class="basket__name">>${name}</span>
                <span class="basket__price">${price}</span>
                <button class="basket__item-close" type="button">
                  <svg class="main-menu__icon" width="24" height="24" aria-hidden="true">
                    <use xlink:href="images/sprite.svg#icon-close"></use>
                  </svg>
                </button>
    
    `;
    basketList.appendChild(liEl);
    const closeBtn = liEl.querySelector('.basket__item-close');
    
    closeBtn.addEventListener('click', (e) => {
        liEl.remove();
        let currentCount = parseInt(countElement.textContent, 10) || 0;
        if (currentCount > 0) {
            currentCount -= 1;
            countElement.textContent = currentCount;
        }

        if (basketList.children.length === 0) {
            const emptyBlock = document.createElement('div');
            emptyBlock.classList.add('basket__empty-block');
            emptyBlock.textContent = 'Корзина пуста';
            basketList.appendChild(emptyBlock);
        }
    });
}
