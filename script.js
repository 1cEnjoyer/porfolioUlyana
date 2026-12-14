// 作品数据：替换成你自己的作品
const works = [
  {
    title: "Проект 1 — Название",
    category: "Учебная работа · 2025",
    image: "images/work1.jpg"
  },
  {
    title: "Проект 2 — Название",
    category: "UI-дизайн · 2025",
    image: "images/work2.jpg"
  },
  {
    title: "Проект 3 — Название",
    category: "Брендинг · 2024",
    image: "images/work3.jpg"
  }
  // 添加更多作品...
];

// 渲染作品网格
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

// 平滑滚动（导航点击）
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});