import { renderPage } from "./createCards.js";

export function getPagination(cards) {
  
  const items_per_page = 6;
  const catalogPagination = document.querySelector(".catalog__pagination");
  catalogPagination.innerHTML = "";

  const totalPages = Math.ceil(cards.length / items_per_page);
  
  for (let i = 1; i <= totalPages; i++) {
    const liEl = document.createElement("li");
    liEl.classList.add("catalog__pagination-item");
    liEl.innerHTML = `
      <button class="catalog__pagination-link" data-page="${i}">
        ${i}
      </button>
    `;
    catalogPagination.appendChild(liEl);
  }

  renderPage(cards.slice(0, items_per_page));

  catalogPagination.addEventListener("click", (e) => {
    if (e.target.classList.contains("catalog__pagination-link")) {
      const pageNum = parseInt(e.target.dataset.page);
      const start = (pageNum - 1) * items_per_page;
      const end = start + items_per_page;
      renderPage(cards.slice(start, end));

      document.querySelectorAll(".catalog__pagination-link").forEach(btn => {
        btn.classList.toggle("active", parseInt(btn.dataset.page) === pageNum);
      });
    }
  });
}