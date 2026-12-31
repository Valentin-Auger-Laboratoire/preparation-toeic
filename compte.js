"use strict";

/* La seule ligne à changer si l'emploi du temps bouge. */
var EXAM = new Date("2027-05-05T14:00:00+02:00");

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
window.setInterval(dessine, 1000);
