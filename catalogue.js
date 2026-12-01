/* ===== catalogue.js : page Catalogue -> recherche, filtre par catégorie, fiche du livre ===== */


/* ---------- 1. Remplir la liste des catégories ---------- */

// Faire la liste des catégories, sans répéter la même deux fois
const categories = [];

for (const livre of livres) {
  if (!categories.includes(livre.cat)) {
    categories.push(livre.cat);
  }
}

// Classer les catégories par ordre alphabétique
categories.sort();

// Ajouter chaque catégorie comme choix dans la liste déroulante
for (const categorie of categories) {
  trouver("categorie").add(new Option(categorie, categorie));
}


/* ---------- 2. Afficher les livres (avec recherche et filtre) ---------- */

function afficherLivres() {
  // Texte tapé par l'utilisateur (sans espaces autour, en minuscules)
  const recherche = trouver("recherche").value.trim().toLowerCase();

  // Catégorie choisie ("" veut dire : toutes les catégories)
  const categorieChoisie = trouver("categorie").value;

  let cartes = "";

  for (const livre of livres) {
    // On regroupe le titre et l'auteur pour chercher dans les deux
    const texteLivre = (livre.titre + " " + livre.auteur).toLowerCase();

    const rechercheOk = texteLivre.includes(recherche);
    const categorieOk = categorieChoisie === "" || livre.cat === categorieChoisie;

    // On garde le livre seulement si les deux conditions sont vraies
    if (rechercheOk && categorieOk) {
      cartes += creerCarte(livre, true);   // true = avec bouton "Voir la fiche"
    }
  }

  // Aucun livre trouvé : on affiche un message
  if (cartes === "") {
    cartes = '<div class="col-12"><div class="alert alert-warning">Aucun résultat.</div></div>';
  }

  trouver("liste-livres").innerHTML = cartes;
}

// Relancer l'affichage à chaque lettre tapée et à chaque changement de catégorie
trouver("recherche").oninput = afficherLivres;
trouver("categorie").onchange = afficherLivres;

// Afficher tous les livres dès l'ouverture de la page
afficherLivres();


/* ---------- 3. Ouvrir la fiche d'un livre ---------- */

// Les boutons "Voir la fiche" sont créés par JavaScript.
// On écoute donc les clics sur toute la liste, puis on regarde quel bouton a été cliqué.
trouver("liste-livres").onclick = function (evenement) {
  // Chaque bouton "Voir la fiche" contient le numéro du livre dans data-id
  const id = evenement.target.getAttribute("data-id");

  // Pas de data-id : le clic n'était pas sur un bouton "Voir la fiche"
  if (id === null) {
    return;
  }

  // Retrouver le livre (le livre numéro 1 est à la place 0)
  const livre = livres[id - 1];

  // Remplir la fenêtre avec les informations du livre
  trouver("fenetre-titre").textContent = livre.titre;
  trouver("fenetre-contenu").innerHTML = `
    <div class="row g-3">
      <div class="col-md-6">
        <img class="img-fluid rounded" src="${urlImage(livre)}" alt="">
      </div>
      <div class="col-md-6">
        <p><b>Auteur :</b> ${livre.auteur}</p>
        <p><b>Catégorie :</b> ${livre.cat}</p>
        <p><b>Année :</b> ${livre.annee}</p>
        <p>${livre.desc}</p>
        <a class="btn btn-dark" href="reservation.html?id=${livre.id}">Réserver</a>
      </div>
    </div>`;

  // Ouvrir la fenêtre (modal Bootstrap)
  new bootstrap.Modal(trouver("fenetre")).show();
};
