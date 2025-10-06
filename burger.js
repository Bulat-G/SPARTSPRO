// Заглушка для кнопок
const stubFunction = () => alert("В разработке");

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("button")) {
    stubFunction();
  }
});

// Бургер меню
const header = document.querySelector(".header");
const burger = document.querySelector(".burger");
const menu = document.querySelector(".header__menu");
const links = document.querySelectorAll(".header__link");

burger.addEventListener("click", () => {
  const isExpanded = burger.classList.toggle('active');
  menu.classList.toggle("active");
  header.classList.toggle("active");

  burger.setAttribute('aria-expanded', isExpanded);
  burger.setAttribute('aria-label', isExpanded ? 'Закрыть меню' : 'Открыть меню');

  document.body.style.overflow = menu.classList.contains("active")
    ? "hidden"
    : "";
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    menu.classList.remove("active");
    header.classList.remove("active");
    document.body.style.overflow = "";
  });
});
