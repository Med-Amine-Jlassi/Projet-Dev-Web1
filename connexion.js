/* ===== connexion.js : page Connexion -> vérifie l'email et le mot de passe, puis ouvre la session ===== */

trouver("form-connexion").onsubmit = function (evenement) {
  // Empêcher le navigateur de recharger la page à l'envoi du formulaire
  evenement.preventDefault();

  const champEmail = trouver("email");
  const champMotDePasse = trouver("mot-de-passe");


  /* ---------- 1. Vérifier les champs ---------- */

  // toutOk devient false dès qu'un champ est incorrect
  let toutOk = true;

  if (!verifierChamp(champEmail, emailValide(champEmail.value))) {
    toutOk = false;
  }
  if (!verifierChamp(champMotDePasse, champMotDePasse.value !== "")) {
    toutOk = false;
  }

  // Au moins une erreur : on s'arrête ici
  if (!toutOk) {
    return;
  }


  /* ---------- 2. Chercher le compte ---------- */

  // On compare avec l'email en minuscules, comme à l'inscription
  const emailSaisi = champEmail.value.trim().toLowerCase();

  let compteTrouve = null;

  for (const compte of lireListe("users")) {
    if (compte.email === emailSaisi && compte.password === champMotDePasse.value) {
      compteTrouve = compte;
    }
  }

  // Aucun compte ne correspond : message d'erreur
  if (compteTrouve === null) {
    afficherMessage("danger", "Email ou mot de passe incorrect.");
    return;
  }


  /* ---------- 3. Ouvrir la session ---------- */

  // sessionStorage garde l'utilisateur tant que l'onglet reste ouvert
  // (on ne garde pas le mot de passe)
  const utilisateurConnecte = { nom: compteTrouve.nom, email: compteTrouve.email };
  sessionStorage.setItem("user", JSON.stringify(utilisateurConnecte));

  location.href = "catalogue.html";
};
