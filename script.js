const formulaire = document.querySelector("#formulaire");
const liste = document.querySelector("#liste");
const taches = [];

function afficher() {
  liste.textContent = "";
  taches.forEach((tache, position) => {
    const li = document.createElement("li");

    const texte = document.createElement("span");
    texte.textContent = `${tache.titre} (pour le ${tache.echeance})`;
    texte.classList.toggle("faite", tache.faite);

    const caseFaite = document.createElement("input");
    caseFaite.type = "checkbox";
    caseFaite.checked = tache.faite;
    caseFaite.setAttribute("aria-label", `Terminée : ${tache.titre}`);
    caseFaite.addEventListener("change", () => {
      tache.faite = caseFaite.checked;
      texte.classList.toggle("faite", tache.faite);
    });

    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.setAttribute("aria-label", `Supprimer : ${tache.titre}`);
    boutonSupprimer.addEventListener("click", () => {
      taches.splice(position, 1);
      afficher();
    });

    li.append(caseFaite, texte, boutonSupprimer);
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

