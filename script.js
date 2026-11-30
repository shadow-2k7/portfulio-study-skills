// Petit menu adapté aux écrans mobiles.
const boutonMenu = document.querySelector(".bouton-menu");
const navigation = document.querySelector(".navigation");

if (boutonMenu && navigation) {
  boutonMenu.addEventListener("click", function () {
    navigation.classList.toggle("ouverte");
    const menuOuvert = navigation.classList.contains("ouverte");
    boutonMenu.setAttribute("aria-expanded", menuOuvert);
  });
}

// Met en évidence la page actuellement visitée dans la navigation.
const liensNavigation = document.querySelectorAll(".navigation a");
const pageActuelle = window.location.pathname.split("/").pop() || "index.html";

liensNavigation.forEach(function (lien) {
  if (lien.getAttribute("href") === pageActuelle) {
    lien.classList.add("actif");
  }
});
