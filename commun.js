/* ===== commun.js : chargé sur TOUTES les pages ===== */
/* Contenu : fonctions utiles, liste des livres, menu (navbar) et pied de page */


/* ==================== 1. FONCTIONS UTILES ==================== */

// Raccourci : trouver un élément de la page grâce à son id
function trouver(id) {
  return document.getElementById(id);
}

// Lire une liste enregistrée dans localStorage
// (localStorage garde seulement du texte, donc on convertit le texte JSON en liste)
function lireListe(cle) {
  const texte = localStorage.getItem(cle);

  // Rien d'enregistré : on renvoie une liste vide
  if (texte === null) {
    return [];
  }
  return JSON.parse(texte);
}

// Ajouter un élément à une liste enregistrée dans localStorage
function ajouterElement(cle, element) {
  const liste = lireListe(cle);
  liste.push(element);

  // On reconvertit la liste en texte JSON pour l'enregistrer
  localStorage.setItem(cle, JSON.stringify(liste));
}

// Utilisateur connecté (gardé dans sessionStorage) : null si personne n'est connecté
const utilisateur = JSON.parse(sessionStorage.getItem("user"));

// Vérifier qu'un email a une forme correcte (exemple : ali@gmail.com)
function emailValide(texte) {
  texte = texte.trim();
  const positionArobase = texte.indexOf("@");    // place du premier @
  const positionPoint = texte.lastIndexOf(".");  // place du dernier point

  // Il faut du texte avant le @, un point après le @ et au moins 2 lettres après le point
  const arobaseOk = positionArobase > 0;
  const pointOk = positionPoint > positionArobase + 1 && positionPoint < texte.length - 2;
  const sansEspace = !texte.includes(" ");

  return arobaseOk && pointOk && sansEspace;
}

// Colorer un champ en vert (valide) ou en rouge (erreur) avec les classes Bootstrap
// Cette fonction renvoie aussi true ou false pour qu'on puisse l'utiliser dans un "if"
function verifierChamp(champ, estValide) {
  if (estValide) {
    champ.classList.add("is-valid");
    champ.classList.remove("is-invalid");
  } else {
    champ.classList.add("is-invalid");
    champ.classList.remove("is-valid");
  }
  return estValide;
}

// Vider un formulaire et enlever les couleurs vert/rouge des champs
function viderFormulaire(formulaire) {
  formulaire.reset();

  for (const champ of formulaire.elements) {
    champ.classList.remove("is-valid", "is-invalid");
  }
}

// Afficher un message coloré en haut du formulaire
// type : "success" (vert), "danger" (rouge), "warning" (orange)...
function afficherMessage(type, texte) {
  trouver("zone-message").innerHTML = '<div class="alert alert-' + type + '">' + texte + "</div>";
}


/* ==================== 2. LES LIVRES ==================== */

const livres = [
  { id: 1,  titre: "Les Misérables",              auteur: "Victor Hugo",              cat: "Roman",        annee: 1862, desc: "Fresque sociale autour du destin de Jean Valjean." },
  { id: 2,  titre: "Le Petit Prince",             auteur: "Antoine de Saint-Exupéry", cat: "Roman",        annee: 1943, desc: "Conte poétique sur l'amitié et le sens de la vie." },
  { id: 3,  titre: "L'Étranger",                  auteur: "Albert Camus",             cat: "Roman",        annee: 1942, desc: "Roman de l'absurde autour de Meursault." },
  { id: 4,  titre: "Une brève histoire du temps", auteur: "Stephen Hawking",          cat: "Science",      annee: 1988, desc: "Introduction accessible à la cosmologie." },
  { id: 5,  titre: "Sapiens",                     auteur: "Yuval Noah Harari",        cat: "Histoire",     annee: 2011, desc: "Une histoire de l'humanité." },
  { id: 6,  titre: "Clean Code",                  auteur: "Robert C. Martin",         cat: "Informatique", annee: 2008, desc: "Les bonnes pratiques pour écrire un code propre." },
  { id: 7,  titre: "JavaScript : The Good Parts", auteur: "Douglas Crockford",        cat: "Informatique", annee: 2008, desc: "Les parties les plus fiables de JavaScript." },
  { id: 8,  titre: "Muqaddima",                   auteur: "Ibn Khaldoun",             cat: "Histoire",     annee: 1377, desc: "Oeuvre fondatrice de la sociologie, par un penseur tunisien." },
  { id: 9,  titre: "Cosmos",                      auteur: "Carl Sagan",               cat: "Science",      annee: 1980, desc: "Un voyage à travers l'univers et l'histoire de la science." },
  { id: 10, titre: "Les Fleurs du mal",           auteur: "Charles Baudelaire",       cat: "Poésie",       annee: 1857, desc: "Recueil majeur de la poésie moderne." },
  { id: 11, titre: "Le Comte de Monte-Cristo",    auteur: "Alexandre Dumas",          cat: "Roman",        annee: 1844, desc: "Histoire de vengeance et de justice." },
  { id: 12, titre: "Introduction aux algorithmes", auteur: "Thomas H. Cormen",        cat: "Informatique", annee: 1990, desc: "La référence sur les algorithmes." }
];

// Attention : les listes commencent à 0, donc le livre numéro 3 est livres[2]
// Pour un livre d'id donné, on écrit donc : livres[id - 1]


// Adresse d'une image pour un livre (image au hasard, mais toujours la même pour un livre)
function urlImage(livre) {
  return "https://picsum.photos/seed/ob" + livre.id + "/400/300";
}

// Fabriquer le HTML d'une carte Bootstrap pour un livre
// avecBouton = true  -> on ajoute le bouton "Voir la fiche" (page Catalogue)
// avecBouton = false -> seulement le bouton "Réserver" (page Accueil)
function creerCarte(livre, avecBouton) {
  let boutonFiche = "";

  if (avecBouton) {
    boutonFiche = '<button class="btn btn-outline-dark" data-id="' + livre.id + '">Voir la fiche</button>';
  }

  return `
    <div class="col">
      <div class="card h-100">
        <img src="${urlImage(livre)}" alt="${livre.titre}">
        <div class="card-body d-flex flex-column">
          <h3 class="h5">${livre.titre}</h3>
          <p class="text-secondary small">${livre.auteur} - ${livre.cat} (${livre.annee})</p>
          <div class="d-grid gap-2 mt-auto">
            ${boutonFiche}
            <a class="btn btn-dark" href="reservation.html?id=${livre.id}">Réserver</a>
          </div>
        </div>
      </div>
    </div>`;
}


/* ==================== 3. MENU (NAVBAR) ==================== */

// Les pages du menu : nom du fichier (sans .html) et texte affiché
const pagesMenu = [
  { fichier: "index",       titre: "Accueil" },
  { fichier: "catalogue",   titre: "Catalogue" },
  { fichier: "reservation", titre: "Emprunt" },
  { fichier: "contact",     titre: "Contact" }
];

// Nom de la page ouverte (exemple : "catalogue.html")
const pageCourante = location.pathname.split("/").pop() || "index.html";

// Ces deux textes vont contenir les liens du menu et les liens du pied de page
let liensMenu = "";
let liensPied = "";

// Fabriquer un lien pour chaque page
for (const page of pagesMenu) {
  // La page ouverte reçoit la classe "active" (texte en gras)
  let classeActive = "";
  if (pageCourante === page.fichier + ".html") {
    classeActive = " active";
  }

  liensMenu += '<li class="nav-item"><a class="nav-link' + classeActive + '" href="' + page.fichier + '.html">' + page.titre + "</a></li>";
  liensPied += '<li><a class="text-secondary text-decoration-none" href="' + page.fichier + '.html">' + page.titre + "</a></li>";
}

// Ajouter à la fin du menu les liens liés au compte
if (utilisateur !== null) {
  // Connecté : on affiche son nom et le lien "Déconnexion"
  liensMenu += '<li class="nav-item"><span class="nav-link">👤 ' + utilisateur.nom + "</span></li>";
  liensMenu += '<li class="nav-item"><a class="nav-link" href="#" id="bouton-deconnexion">Déconnexion</a></li>';
} else {
  // Pas connecté : on affiche "Connexion" et "Inscription"
  liensMenu += '<li class="nav-item"><a class="nav-link" href="connexion.html">Connexion</a></li>';
  liensMenu += '<li class="nav-item"><a class="nav-link" href="inscription.html">Inscription</a></li>';
}

// Écrire le menu dans la page
trouver("zone-menu").innerHTML = `
  <nav class="navbar navbar-expand-md sticky-top bg-white border-bottom">
    <div class="container">
      <a class="navbar-brand fw-bold" href="index.html">📚 OpenBook</a>

      <!-- Bouton qui ouvre/ferme le menu sur téléphone -->
      <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu-liens" aria-label="Ouvrir le menu">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="menu-liens">
        <ul class="navbar-nav ms-auto">${liensMenu}</ul>
      </div>
    </div>
  </nav>`;

// Clic sur "Déconnexion" : on efface l'utilisateur puis on retourne à l'accueil
// (ce lien n'existe que si quelqu'un est connecté, d'où le "if")
if (trouver("bouton-deconnexion")) {
  trouver("bouton-deconnexion").onclick = function (evenement) {
    evenement.preventDefault();   // empêche le lien "#" de remonter la page
    sessionStorage.removeItem("user");
    location.href = "index.html";
  };
}


/* ==================== 4. PIED DE PAGE (FOOTER) ==================== */

trouver("zone-pied").innerHTML = `
  <footer class="text-secondary small py-5 mt-4">
    <div class="container">
      <div class="row g-4">

        <!-- Colonne 1 : présentation et adresse -->
        <div class="col-md-4">
          <b class="text-dark">📚 OpenBook</b>
          <p>Bibliothèque en ligne : empruntez et réservez vos livres.</p>
          Avenue Habib Bourguiba, Béja<br>
          contact@openbook.tn<br>
          +216 78 333 333
        </div>

        <!-- Colonne 2 : liens vers les pages -->
        <div class="col-md-4">
          <b class="text-dark">Navigation</b>
          <ul class="list-unstyled mt-2">${liensPied}</ul>
        </div>

        <!-- Colonne 3 : noms des créateurs -->
        <div class="col-md-4">
          <b class="text-dark">Créateurs du site</b>
          <ul class="list-unstyled mt-2">
            <li>Mohamed Amine Jlassi (Lead)</li>
            <li>Dhaker Selmi</li>
          </ul>
        </div>

      </div>

      <p class="text-center border-top pt-3 mt-4 mb-0">&copy; 2026 OpenBook - ISET Béja</p>
    </div>
  </footer>`;