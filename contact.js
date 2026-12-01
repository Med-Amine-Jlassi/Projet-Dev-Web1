/* ===== contact.js : page Contact -> vérifie le formulaire et enregistre le message ===== */

trouver("form-contact").onsubmit = function (evenement) {
  // Empêcher le navigateur de recharger la page à l'envoi du formulaire
  evenement.preventDefault();

  const champNom = trouver("nom");
  const champEmail = trouver("email");
  const champSujet = trouver("sujet");
  const champMessage = trouver("message");


  /* ---------- 1. Vérifier les champs ---------- */

  // toutOk devient false dès qu'un champ est incorrect
  let toutOk = true;

  // Nom : au moins 3 caractères
  if (!verifierChamp(champNom, champNom.value.trim().length >= 3)) {
    toutOk = false;
  }

  // Email : forme correcte
  if (!verifierChamp(champEmail, emailValide(champEmail.value))) {
    toutOk = false;
  }

  // Sujet : au moins 5 caractères
  if (!verifierChamp(champSujet, champSujet.value.trim().length >= 5)) {
    toutOk = false;
  }

  // Message : au moins 20 caractères
  if (!verifierChamp(champMessage, champMessage.value.trim().length >= 20)) {
    toutOk = false;
  }

  // Au moins une erreur : on s'arrête ici
  if (!toutOk) {
    return;
  }


  /* ---------- 2. Enregistrer le message ---------- */

  ajouterElement("messages", {
    nom: champNom.value.trim(),
    email: champEmail.value.trim(),
    sujet: champSujet.value.trim(),
    message: champMessage.value.trim(),
    date: new Date().toLocaleString("fr-FR")   // date et heure d'envoi
  });


  /* ---------- 3. Confirmer à l'utilisateur ---------- */

  viderFormulaire(trouver("form-contact"));
  afficherMessage("success", "Votre message a été envoyé. Merci !");
};
