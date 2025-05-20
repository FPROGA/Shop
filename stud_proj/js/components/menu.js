export async function displayMenu() {
  const catalogBtn = document.querySelector(".header__catalog-btn");
  const menu = document.querySelector(".main-menu");
  const closeBtn = document.querySelector(".main-menu__close");
  catalogBtn.addEventListener("click", (e) => {
    menu.classList.add("main-menu--active");
  });
  closeBtn.addEventListener("click", (e) => {
    menu.classList.remove("main-menu--active");
  });
}
