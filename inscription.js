/* ===== inscription.js : page Inscription -> vérifie le formulaire et enregistre le compte ===== */

trouver("form-inscription").onsubmit = function (evenement) {
  // Empêcher le navigateur de recharger la page à l'envoi du formulaire
  evenement.preventDefault();

  const champNom = trouver("nom");
  const champEmail = trouver("email");
  const champMotDePasse = trouver("mot-de-passe");
  const champConfirmation = trouver("confirmation");

  // Email en minuscules et sans espaces (pour éviter les doublons comme "Ali@x.com" et "ali@x.com")
  const email = champEmail.value.trim().toLowerCase();


  /* ---------- 1. Cet email est-il déjà utilisé ? ---------- */

  let dejaUtilise = false;

  for (const compte of lireListe("users")) {
    if (compte.email === email) {
      dejaUtilise = true;
    }
  }

  // Choisir le bon message d'erreur pour le champ email
  if (dejaUtilise) {
    trouver("erreur-email").textContent = "Cet email est déjà utilisé.";
  } else {
    trouver("erreur-email").textContent = "Adresse email invalide.";
  }


  /* ---------- 2. Vérifier les champs ---------- */

  // toutOk devient false dès qu'un champ est incorrect
  let toutOk = true;

  // Nom : au moins 3 caractères
  if (!verifierChamp(champNom, champNom.value.trim().length >= 3)) {
    toutOk = false;
  }

  // Email : bien écrit et pas encore utilisé
  if (!verifierChamp(champEmail, emailValide(email) && !dejaUtilise)) {
    toutOk = false;
  }

  // Mot de passe : au moins 6 caractères
  if (!verifierChamp(champMotDePasse, champMotDePasse.value.length >= 6)) {
    toutOk = false;
  }

  // Confirmation : non vide et identique au mot de passe
  const confirmationOk = champConfirmation.value !== "" && champConfirmation.value === champMotDePasse.value;
  if (!verifierChamp(champConfirmation, confirmationOk)) {
    toutOk = false;
  }

  // Au moins une erreur : on s'arrête ici
  if (!toutOk) {
    return;
  }


  /* ---------- 3. Enregistrer le compte ---------- */

  // Attention : le mot de passe est enregistré en clair.
  // C'est acceptable seulement ici, car c'est une simulation sans serveur.
  ajouterElement("users", {
    nom: champNom.value.trim(),
    email: email,
    password: champMotDePasse.value
  });

  afficherMessage("success", "Compte créé ! Redirection vers la connexion...");

  // Aller à la page de connexion après 1,5 seconde (1500 millisecondes)
  setTimeout(function () {
    location.href = "connexion.html";
  }, 1500);
};
