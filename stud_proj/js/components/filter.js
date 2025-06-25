import { getPagination } from "./pagination.js";
import { getTooltips } from "./tippy.js";

export async function filterCards(cards) {
  const filterItem = document.querySelectorAll(".catalog-form__item-col");

  function filterByType(products) {
    const checkedTypes = Array.from(
      document.querySelectorAll(".custom-checkbox__field:checked")
    ).map((checkbox) => checkbox.value);

    if (checkedTypes.length === 0) return products;

    return products.filter((product) =>
    product.type.some((type) => checkedTypes.includes(type))
  );
  }

  
  filterItem.forEach((item) => {
    item.addEventListener("click", (e) => {
      const newCards = filterByType(cards)

      getPagination(newCards);
    })
  })
  

  

}
