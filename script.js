const formulaire = document.querySelector("#formulaire");
const liste = document.querySelector("#liste");
const CLE = "planificateur.taches";

function tacheValide(t) {
  return (
    t !== null &&
    typeof t === "object" &&
    typeof t.titre === "string" &&
    typeof t.echeance === "string" &&
    typeof t.faite === "boolean"
  );
}

function charger() {
  try {
    const brut = localStorage.getItem(CLE);
    if (brut === null) {
      return [];
    }
    const donnees = JSON.parse(brut);
    return Array.isArray(donnees) ? donnees.filter(tacheValide) : [];
  } catch (erreur) {
    console.error(erreur);
    return [];
  }
}

const taches = charger();
taches.sort((a, b) => a.echeance.localeCompare(b.echeance));

function sauvegarder() {
  try {
    localStorage.setItem(CLE, JSON.stringify(taches));
  } catch (erreur) {
    console.error(erreur);
  }
}

function aujourdhui() {
  const d = new Date();
  const mois = String(d.getMonth() + 1).padStart(2, "0");
  const jour = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mois}-${jour}`;
}

function libelle(tache) {
  const enRetard = !tache.faite && tache.echeance < aujourdhui();
  return `${tache.titre} (pour le ${tache.echeance})${enRetard ? " : en retard" : ""}`;
}

function afficher() {
  liste.textContent = "";
  taches.forEach((tache, position) => {
    const li = document.createElement("li");

    const texte = document.createElement("span");
    texte.textContent = libelle(tache);
    texte.classList.toggle("faite", tache.faite);

    const caseFaite = document.createElement("input");
    caseFaite.type = "checkbox";
    caseFaite.checked = tache.faite;
    caseFaite.setAttribute("aria-label", `Terminée : ${tache.titre}`);
    caseFaite.addEventListener("change", () => {
      tache.faite = caseFaite.checked;
      sauvegarder();
      texte.textContent = libelle(tache);
      texte.classList.toggle("faite", tache.faite);
    });

    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.setAttribute("aria-label", `Supprimer : ${tache.titre}`);
    boutonSupprimer.addEventListener("click", () => {
      taches.splice(position, 1);
      sauvegarder();
      afficher();
      document.querySelector("#titre").focus();
    });

    li.append(caseFaite, texte, boutonSupprimer);
    liste.append(li);
  });
}

formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    const titre = document.querySelector("#titre").value;
    const echeance = document.querySelector("#echeance").value;
    taches.push({ titre, echeance, faite: false});
    taches.sort((a, b) => a.echeance.localeCompare(b.echeance));
    sauvegarder();
    formulaire.reset();
    afficher();
});

afficher();

