const lightBox = document.querySelector("#lightbox");
const photos = document.querySelectorAll("[data-lightbox]");
let courante = 0;

const afficher = (numero) => {
  courante = (numero + photos.length) % photos.length;
  const lien = photos[courante];
  const legende = lightBox.querySelector("figcaption");
  lightBox.querySelector(".lightbox__photo img").src = lien.href;
  lightBox.querySelector(".lightbox__photo img").alt = lien.querySelector("img").alt;
  legende.textContent = lien.dataset.legende || "";
  legende.hidden = !lien.dataset.legende;
};

photos.forEach((lien, numero) =>
  lien.addEventListener("click", (evt) => {
    evt.preventDefault();
    afficher(numero);
    lightBox.showModal();
  })
);

lightBox.querySelector(".lightbox__precedent").addEventListener("click", () => afficher(courante - 1));
lightBox.querySelector(".lightbox__suivant").addEventListener("click", () => afficher(courante + 1));
lightBox.querySelector(".lightbox__fermer").addEventListener("click", () => lightBox.close());