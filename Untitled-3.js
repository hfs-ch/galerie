// Fonction appelée au survol de l'image
function upDate(previewPic) {
    console.log("Mouseover triggered");
    console.log("Image src:", previewPic.src);
    console.log("Image alt:", previewPic.alt);

    let imageDiv = document.getElementById("image");

    // Mettre à jour le texte
    imageDiv.innerHTML = previewPic.alt;

    // Mettre à jour l'image d'arrière-plan
    imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
}

// Fonction appelée au départ de la souris
function unDo() {
    let imageDiv = document.getElementById("image");

    // Réinitialiser le texte
    imageDiv.innerHTML = "Hover over an image below to display here";

    // Réinitialiser l'image d'arrière-plan
    imageDiv.style.backgroundImage = "url('')";
}
