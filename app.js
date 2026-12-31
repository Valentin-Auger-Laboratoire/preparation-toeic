"use strict";

/* La date de l'épreuve. Une seule ligne à changer si l'emploi du temps bouge. */
var EXAM = new Date("2027-05-05T14:00:00+02:00");

/* Les dates limites des TOEIC blancs sur Global Exam, fin de journée. */
var BLANCS = [
  { n: 1, d: new Date("2026-10-24T23:59:00+02:00") },
  { n: 2, d: new Date("2026-11-24T23:59:00+01:00") },
  { n: 3, d: new Date("2026-12-23T23:59:00+01:00") },
  { n: 4, d: new Date("2027-01-24T23:59:00+01:00") },
  { n: 5, d: new Date("2027-02-24T23:59:00+01:00") }
];

/* Ce que je travaille, en tournant d'une semaine à l'autre. */
var CYCLE = [
  "Partie 5, les phrases à compléter. Grammaire et mots de liaison.",
  "Parties 3 et 4, les conversations et les exposés. Prise de notes à l'écoute.",
  "Partie 7, les textes longs. Lecture en diagonale et repérage.",
  "Partie 2, une question et trois réponses. Les mots interrogatifs.",
  "Partie 6, les textes à compléter. Les temps et les connecteurs.",
  "Parties 3 et 4 encore, au rythme réel, sans pause.",
  "Partie 7, les textes doubles et triples. Croiser deux documents.",
  "Partie 1 et vocabulaire du travail. Bureau, voyage, logistique."
];

var MS_JOUR = 86400000;

function parISO(d) { return d.toISOString().slice(0, 10); }

function lundiDe(d) {
  var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  var j = (x.getDay() + 6) % 7;
  x.setDate(x.getDate() - j);
  return x;
}

function jourTexte(d) {
  return d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function courtTexte(d) {
  var jour = d.getDate() === 1 ? "1er" : String(d.getDate());
  return jour + " " + d.toLocaleDateString("fr-FR", { month: "long" });
}

function accord(n, singulier, pluriel) {
  return n + " " + (Math.abs(n) >= 2 ? pluriel : singulier);
}

/* ---- le compte à rebours ---- */

function majCompte() {
  var now = new Date();
  var reste = EXAM - now;
  var elDays = document.getElementById("days");
  var elUnit = document.getElementById("unit");
  var elHuman = document.getElementById("human");
  var elClock = document.getElementById("clock");

  if (reste <= 0) {
    elDays.textContent = "0";
    elUnit.textContent = "jour";
    elHuman.textContent = "L'épreuve a eu lieu.";
    elClock.textContent = "";
    return;
  }

  var jours = Math.floor(reste / MS_JOUR);
  elDays.textContent = jours;
  elUnit.textContent = jours >= 2 ? "jours" : "jour";

  /* mois et jours, comptés sur le calendrier et non en moyenne */
  var curseur = new Date(now.getTime());
  var mois = 0;
  while (true) {
    var essai = new Date(curseur.getTime());
    essai.setMonth(essai.getMonth() + 1);
    if (essai > EXAM) break;
    curseur = essai;
    mois++;
  }
  var joursRestants = Math.floor((EXAM - curseur) / MS_JOUR);
  var bouts = [];
  if (mois > 0) bouts.push(accord(mois, "mois", "mois"));
  if (joursRestants > 0) bouts.push(accord(joursRestants, "jour", "jours"));
  var human = bouts.length ? bouts.join(" et ") : "moins d'un jour";
  elHuman.textContent = "Soit " + human + ".";

  var h = Math.floor((reste % MS_JOUR) / 3600000);
  var m = Math.floor((reste % 3600000) / 60000);
  var s = Math.floor((reste % 60000) / 1000);
  elClock.textContent = "Plus " + h + "\u00a0h " + String(m).padStart(2, "0") + "\u00a0min " + String(s).padStart(2, "0") + "\u00a0s.";
}

/* ---- les TOEIC blancs ---- */

function remplirBlancs() {
  var corps = document.getElementById("blancs-rows");
  var now = new Date();
  var premierAVenir = true;
  var html = "";

  for (var i = 0; i < BLANCS.length; i++) {
    var b = BLANCS[i];
    var passe = b.d < now;
    var jours = Math.ceil((b.d - now) / MS_JOUR);
    var classe = passe ? "done" : (premierAVenir ? "next" : "");
    var reste;
    if (passe) {
      reste = "passée";
    } else if (premierAVenir) {
      reste = '<span class="tag">' + accord(jours, "jour", "jours") + "</span>";
      premierAVenir = false;
    } else {
      reste = accord(jours, "jour", "jours");
    }
    html += '<tr class="' + classe + '"><td>Blanc ' + b.n + "</td><td>"
         + '<time datetime="' + parISO(b.d) + '">' + jourTexte(b.d) + "</time></td>"
         + '<td class="n">' + reste + "</td></tr>";
  }
  corps.innerHTML = html;
}

/* ---- le programme ---- */

var heures = 3;

function lireHeures() {
  try {
    var v = parseInt(window.localStorage.getItem("heures"), 10);
    if (v >= 1 && v <= 15) heures = v;
  } catch (e) { /* pas de stockage, on garde la valeur par défaut */ }
}

function ecrireHeures() {
  try { window.localStorage.setItem("heures", String(heures)); } catch (e) { /* tant pis */ }
}

function semaineDunBlanc(debut, fin) {
  for (var i = 0; i < BLANCS.length; i++) {
    if (BLANCS[i].d >= debut && BLANCS[i].d < fin) return BLANCS[i].n;
  }
  return 0;
}

function majProgramme() {
  document.getElementById("hv").textContent = accord(heures, "h", "h");

  var now = new Date();
  var debut = lundiDe(now);
  var corps = document.getElementById("plan-rows");

  if (EXAM <= now) {
    corps.innerHTML = '<tr><td colspan="3">L\u0027épreuve est passée.</td></tr>';
    document.getElementById("budget").textContent = "";
    return;
  }

  var lignes = [];
  var numero = 1;
  var nbBlancs = 0;
  var k = 0;

  while (debut < EXAM) {
    var fin = new Date(debut.getTime());
    fin.setDate(fin.getDate() + 7);

    var blanc = semaineDunBlanc(debut, fin);
    var derniere = fin > EXAM;

    var seances, texte;
    if (blanc) {
      seances = 1;
      texte = "TOEIC blanc " + blanc + " sur Global Exam, deux heures d'affilée, sans interruption.";
      nbBlancs++;
    } else if (derniere) {
      seances = 1;
      texte = "Relecture des erreurs notées, et rien de nouveau. Vérifier l'heure et la salle.";
    } else {
      seances = heures;
      texte = CYCLE[k % CYCLE.length];
      k++;
    }

    var etiquette = seances === 1
      ? "Séance " + numero
      : "Séances " + numero + " à " + (numero + seances - 1);
    numero += seances;

    lignes.push('<tr><td class="s">' + etiquette + "</td><td>Semaine du " + courtTexte(debut) + "</td><td>" + texte + "</td></tr>");
    debut = fin;
  }

  corps.innerHTML = lignes.join("");

  var total = numero - 1;
  var semaines = lignes.length;
  var phrase = "Il reste " + accord(semaines, "semaine", "semaines") + " avant l'épreuve, soit "
    + accord(total, "séance", "séances") + " d'une heure à ce rythme.";
  if (nbBlancs > 0) {
    phrase += nbBlancs === 1
      ? " Une semaine est prise par un TOEIC blanc de deux heures."
      : " " + ["", "Une", "Deux", "Trois", "Quatre", "Cinq"][nbBlancs] + " semaines sont prises par un TOEIC blanc de deux heures.";
  }
  document.getElementById("budget").textContent = phrase;
}

/* ---- mise en route ---- */

document.getElementById("when-date").textContent = jourTexte(EXAM);
majCompte();
window.setInterval(majCompte, 1000);
remplirBlancs();
lireHeures();
majProgramme();

document.getElementById("minus").addEventListener("click", function () {
  if (heures > 1) { heures--; ecrireHeures(); majProgramme(); }
});
document.getElementById("plus").addEventListener("click", function () {
  if (heures < 15) { heures++; ecrireHeures(); majProgramme(); }
});
