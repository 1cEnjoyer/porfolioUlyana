// Работы: замените названия, категории и пути к изображениям
const works = [
  {
    title: "Проект 01 — Айдентика",
    category: "Графический дизайн · 2025",
    image: "images/work1.jpg"
  },
  {
    title: "Проект 02 — Плакат",
    category: "Полиграфия · 2025",
    image: "images/work2.jpg"
  },
  {
    title: "Проект 03 — Журнал",
    category: "Вёрстка · 2024",
    image: "images/work3.jpg"
  },
  {
    title: "Проект 04 — Упаковка",
    category: "Полиграфия · 2024",
    image: "images/work4.jpg"
  }
];

const grid = document.getElementById("worksGrid");

if (grid) {
  grid.innerHTML = works
    .map(
      (w) => `
      <div class="work-card">
        <img src="${w.image}" alt="${w.title}" loading="lazy">
        <div class="work-info">
          <h3>${w.title}</h3>
          <p>${w.category}</p>
        </div>
      </div>
    `
    )
    .join("");
}

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});