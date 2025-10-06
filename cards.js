// Данные товаров
const productsData = [
  {
    title: "Стальной канат для лифта GRS 9X21F(9Х17)-IWRC 1570",
    option: 50,
    image: "images/grs-9x21f.jpg",
  },
  {
    title: "Плоский тяговый ремень для лифта GRS AAA717X1 (12 кордов)",
    option: 0,
    image: "images/grs-aaa717x1.jpg",
  },
  {
    title: "Стальной канат для лифта GRS 8X19S-NFC 1570",
    option: 50,
    image: "images/grs-8x19s.jpg",
  },
  {
    title: "Стальной канат для лифта GRS 9X21F(9Х17)-IWRC 1570",
    option: 50,
    image: "images/grs-9x21f.jpg",
  },
  {
    title: "Стальной канат для лифта GRS 8X19W-CWC 1570",
    option: 50,
    image: "images/grs-8x19w.jpg",
  },
  {
    title: "Купить плоский тяговый ремень для лифта GRS AAA717AJ1(8 кордов)",
    option: 50,
    image: "images/grs-aaa717aj1.jpg",
  },
  {
    title: "Стальной канат для лифта GRS 9X21F(9Х17)-IWRC 1570",
    option: 50,
    image: "images/grs-9x21f.jpg",
  },
  {
    title: "Плоский тяговый ремень для лифта GRS AAA717X1 (12 кордов)",
    option: 0,
    image: "images/grs-aaa717x1.jpg",
  },
  {
    title: "Стальной канат для лифта GRS 8X19S-NFC 1570",
    option: 50,
    image: "images/grs-8x19s.jpg",
  },
  {
    title: "Стальной канат для лифта GRS 9X21F(9Х17)-IWRC 1570",
    option: 50,
    image: "images/grs-9x21f.jpg",
  },
  {
    title: "Стальной канат для лифта GRS 8X19W-CWC 1570",
    option: 50,
    image: "images/grs-8x19w.jpg",
  },
  {
    title: "Купить плоский тяговый ремень для лифта GRS AAA717AJ1(8 кордов)",
    option: 50,
    image: "images/grs-aaa717aj1.jpg",
  },
];

// Функция создания карточки товара
function createProductCard(product) {
  const template = document.getElementById("card-template");
  const card = template.content.cloneNode(50);

  const image = card.querySelector(".card__image");
  const title = card.querySelector(".card__title");
  const option = card.querySelector(".card__option-text");
  const checkMark = card.querySelector(".card-check-mark");

  title.textContent = product.title;
  image.src = product.image;
  image.alt = product.title;

  if (product.option) {
    option.textContent = `В наличии ${product.option} м.`;
    checkMark.style.color = "var(--green)";
  } else {
    option.textContent = "Под заказ";
    checkMark.style.color = "var(--orange)";
  }

  return card;
}

// Функция отрисовки всех товаров
function renderProducts() {
  const container = document.querySelector(".products__list");
  const limitCards = window.innerWidth > 576 ? 6 : 4;

  container.innerHTML = "";

  productsData.slice(0, limitCards).forEach((product) => {
    const card = createProductCard(product);
    container.appendChild(card);
  });
}

// Инициализация при загрузке страницы
document.addEventListener("DOMContentLoaded", renderProducts);

// Дебаунс для оптимизации
let resizeTimeout;

function handleResize() {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(renderProducts, 100);
}

// Следим за изменением размера окна
window.addEventListener("resize", handleResize);
