// Menu mobile : ouverture avec le burger, fermeture avec la flèche ou un lien
const hbg = document.querySelector(".hbg"),
  menu = document.querySelector(".menu"),
  back = document.querySelector(".back");

function toggleMenu(open) {
  menu.classList.toggle("show", open);
  hbg.setAttribute("aria-expanded", open ? "true" : "false");
}

hbg.addEventListener("click", () => toggleMenu(!menu.classList.contains("show")));
back.addEventListener("click", () => toggleMenu(false));
menu.querySelectorAll("a").forEach((lien) => {
  lien.addEventListener("click", () => toggleMenu(false));
});
