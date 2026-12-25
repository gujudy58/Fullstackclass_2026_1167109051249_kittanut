const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// โหลดธีมที่เคยบันทึกไว้
const savedTheme = localStorage.getItem("cv-theme");

if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
}

// เปลี่ยนไอคอน
function updateThemeButton() {

    const isDark =
        root.getAttribute("data-theme") === "dark";

    themeToggle.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "เปิดโหมดสว่าง" : "เปิดโหมดมืด"
    );
}

updateThemeButton();

// เมื่อกดปุ่มเปลี่ยนธีม
themeToggle.addEventListener("click", () => {

    const isDark =
        root.getAttribute("data-theme") === "dark";

    if (isDark) {

        root.removeAttribute("data-theme");

        localStorage.setItem("cv-theme", "light");

    } else {

        root.setAttribute("data-theme", "dark");

        localStorage.setItem("cv-theme", "dark");
    }

    updateThemeButton();
});
