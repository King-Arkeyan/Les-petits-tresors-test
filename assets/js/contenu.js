// Contenu du site modifiable avec Decap CMS (/admin).
// Les textes sont enregistrés dans assets/data/content.json.
// Le HTML garde une version de secours : si le fichier ne charge pas, la page reste complète.

const PICTOS = {
  coeur: "./assets/img/pictos-heart.png",
  rachat: "./assets/img/pictos-refresh.png",
  feuille: "./assets/img/pictos-leaf.png",
};

// Lit une valeur comme "accueil.titre" dans l'objet de contenu
function lire(contenu, chemin) {
  return chemin.split(".").reduce((obj, cle) => (obj ? obj[cle] : undefined), contenu);
}

// Crée un élément avec une classe et un texte
function el(balise, classe, texte) {
  const e = document.createElement(balise);
  if (classe) e.className = classe;
  if (texte !== undefined) e.textContent = texte;
  return e;
}

function image(src, alt) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt || "";
  img.loading = "lazy";
  return img;
}

// "06 73 84 61 05" -> "+33673846105"
function numeroTel(numero) {
  const chiffres = numero.replace(/\D/g, "");
  return chiffres.startsWith("0") ? "+33" + chiffres.slice(1) : "+" + chiffres;
}

// Remplace le contenu d'une liste, en gardant les éléments décoratifs (étoiles)
function remplirListe(conteneur, elements) {
  conteneur.querySelectorAll(":scope > :not(svg)").forEach((e) => e.remove());
  elements.forEach((e) => conteneur.appendChild(e));
}

const LISTES = {
  "boutique.points": (points) =>
    points.map((p) => {
      const li = el("li");
      li.appendChild(image(PICTOS[p.picto] || PICTOS.coeur, ""));
      const span = el("span");
      span.appendChild(el("b", "", p.gras));
      const suite = (p.texte || "").trim();
      span.append(/^[,.;:]/.test(suite) ? suite : " " + suite);
      li.appendChild(span);
      return li;
    }),

  "marques.logos": (logos) => {
    const creer = (m, copie) => {
      const li = el("li");
      if (copie) li.setAttribute("aria-hidden", "true");
      li.appendChild(image(m.logo, copie ? "" : m.nom));
      return li;
    };
    // La liste est doublée pour que le défilement tourne sans coupure
    return [...logos.map((m) => creer(m, false)), ...logos.map((m) => creer(m, true))];
  },

  articles: (articles) =>
    articles.map((a) => {
      const div = el("div");
      div.appendChild(image(a.image, a.alt));
      div.appendChild(el("p", "nom", a.nom));
      div.appendChild(el("p", "age", a.age));
      return div;
    }),

  "infos.horaires": (horaires) =>
    horaires.map((h) => {
      const div = el("div", /ferm/i.test(h.heures) ? "ferme" : "");
      div.appendChild(el("dt", "", h.jour));
      div.appendChild(el("dd", "", h.heures));
      return div;
    }),
};

function afficher(c) {
  // Textes simples
  document.querySelectorAll("[data-cms]").forEach((e) => {
    const v = lire(c, e.dataset.cms);
    if (typeof v === "string" && v.trim()) e.textContent = v;
  });

  // Images et leur texte alternatif
  document.querySelectorAll("[data-cms-img]").forEach((img) => {
    const src = lire(c, img.dataset.cmsImg);
    if (src) img.src = src;
    const alt = lire(c, img.dataset.cmsAlt);
    if (typeof alt === "string") img.alt = alt;
  });

  // Texte en plusieurs paragraphes (séparés par une ligne vide)
  document.querySelectorAll("[data-cms-paragraphes]").forEach((bloc) => {
    const texte = lire(c, bloc.dataset.cmsParagraphes);
    if (!texte) return;
    bloc.replaceChildren(...texte.split(/\n\s*\n/).map((p) => el("p", "", p.trim())));
  });

  // Listes
  document.querySelectorAll("[data-cms-liste]").forEach((conteneur) => {
    const chemin = conteneur.dataset.cmsListe;
    const valeurs = lire(c, chemin);
    const creer = LISTES[chemin] || LISTES[chemin.split(".").pop()];
    if (Array.isArray(valeurs) && valeurs.length && creer) remplirListe(conteneur, creer(valeurs));
  });

  // Liens de contact
  const infos = c.infos || {};
  if (infos.telephone) {
    document.querySelectorAll("[data-cms-tel]").forEach((a) => {
      a.href = "tel:" + numeroTel(infos.telephone);
      a.textContent = infos.telephone;
    });
  }
  if (infos.email) {
    document.querySelectorAll("[data-cms-mail]").forEach((a) => {
      a.href = "mailto:" + infos.email;
      a.textContent = infos.email;
    });
    document.querySelectorAll("[data-cms-mail-btn]").forEach((a) => (a.href = "mailto:" + infos.email));
  }
  if (infos.instagram) {
    document.querySelectorAll("[data-cms-instagram]").forEach((a) => {
      a.href = infos.instagram;
      a.textContent = "Instagram · " + (infos.instagram_nom || "");
    });
  }
  if (infos.adresse) {
    const recherche = encodeURIComponent(infos.adresse + " " + (infos.ville || "").split("·")[0].trim());
    document.querySelectorAll("[data-cms-itineraire]").forEach((a) => (a.href = "https://maps.google.com/?q=" + recherche));
  }
}

fetch("./assets/data/content.json", { cache: "no-cache" })
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then(afficher)
  .catch(() => {
    // Pas de fichier de contenu (ou ouverture en local sans serveur) : on garde le HTML
  });
