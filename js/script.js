const lightBox = document.querySelector("#lightbox");

const lightBoxImg = document.querySelector("#lightbox img");

lightBox?.addEventListener("click", () => lightBox.close());

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;
  lightBoxImg.src = evt.target.dataset.fullImg;
  lightBoxImg.alt = evt.target.alt;
  lightBox.showModal();
});

const filtres = document.querySelector("#filtres");

filtres?.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const pub = document.querySelector("#public").value;
  const niveau = document.querySelector("#niveau").value;
  let n = 0;

  document.querySelectorAll("[data-public]").forEach((li) => {
    const garde =
      (pub === "tous" || li.matches('[data-public~="' + pub + '"]')) &&
      (niveau === "tous" || li.matches('[data-niveau="' + niveau + '"]'));
    li.hidden = !garde;
    if (garde) n++;
  });

  document.querySelector(".compteur").textContent =
    n === 6 ? "6 cours cette saison" : n + " cours sur 6 pour ces filtres";
});
