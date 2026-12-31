"use strict";

/* La seule ligne à changer si l'emploi du temps bouge. */
var EXAM = new Date("2027-05-05T14:00:00+02:00");

/* Les dates limites des TOEIC blancs. Les mêmes que dans plan.js. */
var BLANCS = [
  { n: 1, d: new Date("2026-10-24T23:59:00+02:00") },
  { n: 2, d: new Date("2026-11-24T23:59:00+01:00") },
  { n: 3, d: new Date("2026-12-23T23:59:00+01:00") },
  { n: 4, d: new Date("2027-01-24T23:59:00+01:00") },
  { n: 5, d: new Date("2027-02-24T23:59:00+01:00") }
];

var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin",
            "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

/* La ligne du bas : la prochaine échéance, pas un avertissement. */
function majBas() {
  var el = document.getElementById("bas");
  if (!el) { return; }
  var now = new Date();
  var suivant = null;
  for (var i = 0; i < BLANCS.length; i++) {
    if (BLANCS[i].d > now) { suivant = BLANCS[i]; break; }
  }
  if (!suivant) {
    el.innerHTML = "Les cinq TOEIC blancs sont derrière. Il ne reste que l\u0027épreuve.";
    return;
  }
  var jours = Math.ceil((suivant.d - now) / 86400000);
  var jour = suivant.d.getDate();
  var date = (jour === 1 ? "1er" : jour) + " " + MOIS[suivant.d.getMonth()];
  el.innerHTML = "Prochaine échéance, le TOEIC blanc n\u00ba" + suivant.n + " \u00e0 rendre le "
    + date + ". <b>" + jours + (jours > 1 ? " jours" : " jour") + "</b>.";
}


var MS = 1000, MIN = 60 * MS, H = 60 * MIN, J = 24 * H;

function deuxChiffres(n) { return n < 10 ? "0" + n : String(n); }

/* Mois et jours comptés sur le calendrier, pas en moyenne. */
function decoupe(now) {
  var mois = 0;
  var curseur = new Date(now.getTime());
  while (true) {
    var essai = new Date(curseur.getTime());
    essai.setMonth(essai.getMonth() + 1);
    if (essai > EXAM) break;
    curseur = essai;
    mois++;
  }
  var reste = EXAM - curseur;
  return {
    mois: mois,
    jours: Math.floor(reste / J),
    heures: Math.floor((reste % J) / H),
    minutes: Math.floor((reste % H) / MIN),
    secondes: Math.floor((reste % MIN) / MS)
  };
}

function dessine() {
  var now = new Date();
  var el = document.getElementById("clock");
  var sous = document.getElementById("sous");

  if (EXAM - now <= 0) {
    el.innerHTML = '<div class="seg last"><span class="num">0</span><span class="u">j</span></div>';
    sous.textContent = "L'épreuve a eu lieu.";
    return;
  }

  var t = decoupe(now);

  /* Les unités de tête disparaissent quand elles tombent à zéro. */
  var unites = [
    { v: t.mois, u: "mois", nom: "mois" },
    { v: t.jours, u: "j", nom: "jours" },
    { v: t.heures, u: "h", nom: "heures" },
    { v: t.minutes, u: "min", nom: "minutes" },
    { v: t.secondes, u: "s", nom: "secondes" }
  ];
  while (unites.length > 2 && unites[0].v === 0) unites.shift();

  var html = "";
  for (var i = 0; i < unites.length; i++) {
    var u = unites[i];
    var dernier = i === unites.length - 1;
    if (i > 0) html += '<span class="sep">:</span>';
    html += '<div class="seg' + (dernier ? " last" : "") + '">'
         + '<span class="num">' + (i === 0 ? u.v : deuxChiffres(u.v)) + "</span>"
         + '<span class="u">' + u.u + "</span>"
         + '<span class="lu">' + u.nom + "</span></div>";
  }
  el.innerHTML = html;

  var totalJours = Math.floor((EXAM - now) / J);
  sous.textContent = totalJours >= 1
    ? totalJours + (totalJours >= 2 ? " jours au total." : " jour au total.")
    : "C'est aujourd'hui.";
}

document.getElementById("date").textContent =
  EXAM.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
dessine();
majBas();
window.setInterval(dessine, 1000);
window.setInterval(majBas, 60000);
