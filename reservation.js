/* ===== reservation.js : page Emprunt -> formulaire, enregistrement et liste des réservations ===== */


/* ---------- 1. Préparer le formulaire ---------- */

// Date d'aujourd'hui au format AAAA-MM-JJ
// (toISOString() donne "AAAA-MM-JJTHH:mm...", slice(0, 10) garde seulement la date)
const aujourdhui = new Date().toISOString().slice(0, 10);

// Remplir la liste déroulante avec tous les livres
for (const livre of livres) {
  trouver("livre").add(new Option(livre.titre + " - " + livre.auteur, livre.id));
}

// Si on arrive par un bouton "Réserver", l'adresse contient ?id=3
// Dans ce cas, on choisit automatiquement ce livre
const idLivreUrl = new URLSearchParams(location.search).get("id");
if (idLivreUrl !== null) {
  trouver("livre").value = idLivreUrl;
}

// Interdire les dates passées dans le calendrier
trouver("date").min = aujourdhui;

// Si l'utilisateur est connecté, on remplit déjà son nom et son email
if (utilisateur !== null) {
  trouver("nom").value = utilisateur.nom;
  trouver("email").value = utilisateur.email;
}


/* ---------- 2. Afficher les réservations ---------- */

// Montrer toutes les réservations, la plus récente en premier
function afficherReservations() {
  const reservations = lireListe("reservations");
  let cartes = "";

  // On parcourt la liste à l'envers (de la fin vers le début) pour avoir la plus récente d'abord
  for (let i = reservations.length - 1; i >= 0; i--) {
    const reservation = reservations[i];

    cartes += `
      <div class="card card-body mb-2">
        <b>${reservation.livre}</b>
        <span class="text-secondary small">${reservation.nom} - ${reservation.date} - ${reservation.duree}</span>
      </div>`;
  }

  // Aucune réservation : on affiche un message
  if (cartes === "") {
    cartes = '<p class="text-secondary">Aucune réservation pour le moment.</p>';
  }

  trouver("liste-reservations").innerHTML = cartes;
}

// Afficher les réservations dès l'ouverture de la page
afficherReservations();


/* ---------- 3. Envoyer le formulaire ---------- */

trouver("form-reservation").onsubmit = function (evenement) {
  // Empêcher le navigateur de recharger la page à l'envoi du formulaire
  evenement.preventDefault();

  const champLivre = trouver("livre");
  const champNom = trouver("nom");
  const champEmail = trouver("email");
  const champDate = trouver("date");
  const champDuree = trouver("duree");

  // toutOk devient false dès qu'un champ est incorrect
  let toutOk = true;

  // Livre : un livre doit être choisi
  if (!verifierChamp(champLivre, champLivre.value !== "")) {
    toutOk = false;
  }

  // Nom : au moins 3 caractères
  if (!verifierChamp(champNom, champNom.value.trim().length >= 3)) {
    toutOk = false;
  }

  // Email : forme correcte
  if (!verifierChamp(champEmail, emailValide(champEmail.value))) {
    toutOk = false;
  }

  // Date : choisie et pas dans le passé
  const dateOk = champDate.value !== "" && champDate.value >= aujourdhui;
  if (!verifierChamp(champDate, dateOk)) {
    toutOk = false;
  }

  // Durée : une durée doit être choisie
  if (!verifierChamp(champDuree, champDuree.value !== "")) {
    toutOk = false;
  }

  // Au moins une erreur : on s'arrête ici
  if (!toutOk) {
    return;
  }

  // Enregistrer la réservation
  // (livres[numéro - 1] : le livre numéro 1 est à la place 0 de la liste)
  ajouterElement("reservations", {
    livre: livres[champLivre.value - 1].titre,
    nom: champNom.value.trim(),
    email: champEmail.value.trim().toLowerCase(),
    date: champDate.value,
    duree: champDuree.value
  });

  // Nettoyer le formulaire, confirmer, puis mettre la liste à jour
  viderFormulaire(trouver("form-reservation"));
  afficherMessage("success", "Emprunt réservé !");
  afficherReservations();
};
