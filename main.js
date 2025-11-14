let title = document.getElementById("title");
let imageTitle = document.getElementById("imageTitle");

function changerImage() {
    imageTitle.src = "hand.jpg";
}

function changerText() {
    title.innerHTML = "Nouveau texte";
}

let boutonCouleur = document.getElementById("changerCouleur");
let bloc = document.querySelector(".bloc");

boutonCouleur.addEventListener("click", function(){
    bloc.classList.toggle("dark");
});



let image = document.getElementById("imgToggle");
let toggleImageButton = document.getElementById("toggleImageButton");

toggleImageButton.addEventListener("click", function () {

    if (image.style.display === "none") {
        image.style.display = "block";
        toggleImageButton.textContent = "Cacher l'image";
    } else {
        image.style.display = "none";
        toggleImageButton.textContent = "Afficher l'image";
    }

});


let tabButtons = document.querySelectorAll(".tab-btn");
let tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {
    button.addEventListener("click", function () {

        // retirer active de tous les boutons
        tabButtons.forEach(btn => btn.classList.remove("active"));

        // ajouter active au bouton cliqué
        this.classList.add("active");

        // cacher tous les contenus
        tabContents.forEach(content => content.classList.remove("active"));

        // récupérer la cible
        let tabTarget = this.getAttribute("data-tab");

        // montrer le contenu correspondant
        document.getElementById(tabTarget).classList.add("active");
    });
});
