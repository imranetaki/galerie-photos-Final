// Fonction appelée lors du survol OU focus d'une image
function upDate(previewPic) {
  console.log("Événement déclenché ✅", previewPic.alt);

  const imageDiv = document.getElementById("image");

  // Affiche le texte alternatif dans la div principale
  imageDiv.textContent = previewPic.alt;

  // Change l'image d'arrière-plan
  imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
}

// Fonction appelée lors du retrait de la souris OU perte de focus
function unDo() {
  console.log("Retour à l'état initial 🔁");

  const imageDiv = document.getElementById("image");

  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Hover over an image below to display here";
}

// Fonction exécutée au chargement de la page
function addTabFocus() {
  console.log("Page chargée : ajout de tabindex 🔢");

  const images = document.querySelectorAll(".preview");

  // Ajout automatique d'un tabindex à chaque image
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", i + 1);
    console.log(`tabindex ajouté à l'image ${i + 1}`);
  }
}
