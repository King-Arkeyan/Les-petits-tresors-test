// Affiche le contenu modifiable (assets/data/content.json) dans la page.
// Le HTML contient déjà le texte par défaut : si le fichier JSON est introuvable,
// la page reste telle quelle.
(function () {
  "use strict";

  var DATA_URL = "./assets/data/content.json";

  // Lit une valeur par chemin : get(data, "infos.telephone")
  function get(obj, path) {
    return path.split(".").reduce(function (o, key) {
      return o == null ? undefined : o[key];
    }, obj);
  }

  // Écrit du texte (jamais de HTML) ; data-multiline transforme les retours à la ligne en <br>
  function setText(el, value) {
    if (value == null) return;
    var text = String(value);
    if (el.hasAttribute("data-multiline")) {
      el.replaceChildren();
      text.split(/\r?\n/).forEach(function (line, i) {
        if (i > 0) el.appendChild(document.createElement("br"));
        el.appendChild(document.createTextNode(line));
      });
    } else {
      el.textContent = text;
    }
  }

  // Remplit un élément de liste avec un objet {champ: valeur} ou une simple chaîne
  function fillItem(el, item) {
    if (typeof item === "string") {
      setText(el, item);
      return;
    }
    el.querySelectorAll("[data-field]").forEach(function (target) {
      setText(target, item[target.getAttribute("data-field")]);
    });
  }

  // Duplique le premier enfant du conteneur autant de fois qu'il y a d'éléments dans la liste
  function renderList(container, items) {
    if (!Array.isArray(items)) return;
    var model = container.firstElementChild;
    if (!model) return;
    model = model.cloneNode(true);
    container.replaceChildren.apply(
      container,
      items.map(function (item) {
        var el = model.cloneNode(true);
        fillItem(el, item);
        return el;
      })
    );
  }

  // Lien (Facebook, Instagram...) : uniquement si l'adresse commence par http(s)
  function setLink(a, value) {
    if (typeof value === "string" && /^https?:\/\//i.test(value.trim())) {
      a.setAttribute("href", value.trim());
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    } else {
      a.removeAttribute("href");
    }
  }

  fetch(DATA_URL, { cache: "no-cache" })
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (data) {
      document.querySelectorAll("[data-text]").forEach(function (el) {
        setText(el, get(data, el.getAttribute("data-text")));
      });
      document.querySelectorAll("[data-list]").forEach(function (el) {
        renderList(el, get(data, el.getAttribute("data-list")));
      });
      document.querySelectorAll("[data-link]").forEach(function (el) {
        setLink(el, get(data, el.getAttribute("data-link")));
      });
    })
    .catch(function (err) {
      console.warn("Contenu dynamique non chargé, texte par défaut conservé :", err);
    });
})();
