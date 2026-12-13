/*
 * menu.js — Menu de navigation partagé.
 *
 * Utilisation dans chaque page :
 *   1. Placer <div id="menu-placeholder"></div> à l'endroit voulu (en général
 *      juste après <body> ou au-dessus du titre).
 *   2. Inclure ce fichier : <script src="menu.js"></script>
 *   3. Lancer : <script>injectMenu("nom-de-cette-page.html");</script>
 *
 * Le menu est un menu déroulant ; la page courante y est présélectionnée.
 */

(function () {
  // Style du menu, injecté une seule fois pour toutes les pages
  const style = document.createElement("style");
  style.textContent = `
    .site-menu { margin: 0 0 20px; }
    .site-menu select {
      width: 100%;
      padding: 12px 14px;
      font-family: Inter, system-ui, -apple-system, sans-serif;
      font-size: 15px;
      color: #0f172a;
      background: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.06);
      cursor: pointer;
      appearance: none;
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8'><path d='M1 1l5 5 5-5' stroke='%2394a3b8' stroke-width='2' fill='none' stroke-linecap='round'/></svg>");
      background-repeat: no-repeat;
      background-position: right 14px center;
    }
    .site-menu select:hover { background-color: #f1f5f9; }
  `;
  document.head.appendChild(style);
})();

function injectMenu(currentPage) {
  const links = [
    { href: "index.html",       label: "Startseite" },
    { href: "worter-lernen.html", label: "Wörter lernen"},
    { href: "english-voc.html", label: "Vokabeltrainer" },
    { href: "mc-fragen.html",   label: "MC-Fragen" },
    { href: "lueckentext.html",   label: "Lückentext" },
      { href: "ecriture.html",   label: "Schreibtest" }
  ];

  const nav = document.createElement("nav");
  nav.className = "site-menu";
  nav.innerHTML =
    '<select aria-label="Navigation">' +
    links
      .map(
        (l) =>
          '<option value="' + l.href + '"' +
          (l.href === currentPage ? " selected" : "") +
          ">" + l.label + "</option>"
      )
      .join("") +
    "</select>";

  const container = document.getElementById("menu-placeholder");
  if (container) {
    container.appendChild(nav);
  } else {
    // Repli : inséré en haut du corps si aucun emplacement n'est prévu
    document.body.insertBefore(nav, document.body.firstChild);
  }

  nav.querySelector("select").addEventListener("change", function () {
    if (this.value) window.location.href = this.value;
  });
}
