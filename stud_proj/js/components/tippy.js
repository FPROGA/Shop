export function getTooltips(){
    const tooltipButtons = document.querySelectorAll('.tooltip__btn');
    tooltipButtons.forEach(but => {
        const card = but.closest('.product-card');
        tippy(but, {
            arrow: true,
            placement: 'bottom',
            animation: 'fade',
            content: `<div class="tooltip__content">
            <span class="tooltip__text">Наличие товара по городам:</span>
            <ul class="tooltip__list">
              <li class="tooltip__item">
                <span class="tooltip__text">Москва: <span class="tooltip__count">${card.dataset.moscow}</span></span>
              </li>
              <li class="tooltip__item">
                <span class="tooltip__text">Оренбург: <span class="tooltip__count">${card.dataset.orenburg}</span></span>
              </li>
              <li class="tooltip__item">
                <span class="tooltip__text">Санкт-Петербург: <span class="tooltip__count">${card.dataset.saintpetersburg}</span></span>
              </li>
            </ul>
            </div>`,
            allowHTML: true,
            theme: 'light', 
        });
        console.log(`${card.dataset.moscow}`);
        
    });
}
