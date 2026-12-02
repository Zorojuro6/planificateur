const formulaire = document.querySelector("#formulaire");
const liste = document.querySelector("#liste");
const taches = [];

function afficher() {
    liste.textContent = "";
    taches.forEach((tache) => {
        const li = document.createElement("li");
        li.textContent = `${tache.titre} (pour le ${tache.echea})`;
        liste.append(li);
    });
}

formulaire.addEvenListener("submit", (evenement) => {
    evenement.preventDefault();
    const titre = document.querySelector("#titre").value;
    const echeance = document.querySelector("#echeance").value;
    taches.push({ titre, echeance, faite: false});
    formulaire.reset();
    afficher();
});