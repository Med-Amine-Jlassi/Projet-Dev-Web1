/* ===== index.js : page Accueil -> affiche 3 livres "À la une" ===== */

// Numéros des 3 livres à mettre en avant
const livresUne = [1, 2, 6];

// Ce texte va contenir les cartes HTML des 3 livres
let cartes = "";

for (const id of livresUne) {
  // livres[id - 1] : le livre numéro 1 est à la place 0 de la liste
  cartes += creerCarte(livres[id - 1], false);   // false = sans bouton "Voir la fiche"
}

// Mettre les cartes dans la page
trouver("livres-une").innerHTML = cartes;
