/*
 * Calculs statistiques partagés par les fiches candidats et le comparateur.
 * Regroupés ici volontairement : la même formule dupliquée dans deux fichiers finit
 * toujours par diverger (c'est ce qui était arrivé à la légende du tableau candidats).
 */
(function () {
  // Taille d'échantillon usuelle des sondages politiques français. Si un institut publie
  // sur un échantillon plus large, la marge réelle est plus étroite et le site est donc
  // légèrement trop prudent, c'est le bon sens de l'erreur sur un sujet pareil.
  var TAILLE_ECHANTILLON = 1000;

  // Marge d'erreur à 95 %. Elle dépend du score : ±3,0 points autour de 35 %, mais
  // seulement ±1,1 autour de 3 %. Un même mouvement de 2 points est donc du bruit
  // pour un candidat à 35 % et un signal réel pour un candidat à 3 %.
  function margeErreur(p) {
    var f = p / 100;
    return 1.96 * Math.sqrt(f * (1 - f) / TAILLE_ECHANTILLON) * 100;
  }

  // Écart minimal entre deux relevés pour qu'ils soient distinguables : la marge de
  // chacun se combine, d'où le facteur √2.
  function seuilDistinguable(a, b) {
    return margeErreur((a + b) / 2) * Math.SQRT2;
  }

  // Vrai si l'évolution entre le premier et le dernier relevé dépasse le seuil.
  function evolutionSignificative(valeurs) {
    if (!valeurs || valeurs.length < 2) return false;
    var a = valeurs[0], b = valeurs[valeurs.length - 1];
    return Math.abs(b - a) >= seuilDistinguable(a, b);
  }

  function nb(v) { return String(v).replace('.', ','); }

  // Position horizontale proportionnelle au temps écoulé, et non au rang du relevé.
  // Nos intervalles sont irréguliers (16, 38 puis 13 jours) : les espacer également
  // déformerait la pente des courbes, donc la lecture de la dynamique.
  function axeTemps(series) {
    var ts = [];
    series.forEach(function (s) {
      s.forEach(function (p) { ts.push(Date.parse(p.date)); });
    });
    var min = Math.min.apply(null, ts), max = Math.max.apply(null, ts);
    return function (dateStr) {
      if (max === min) return 50;
      return (Date.parse(dateStr) - min) / (max - min) * 100;
    };
  }

  // Relevés de la série en cours. Quand la liste de candidats testée par les instituts
  // change, la série du site change de référence (data : ruptureSerie) : comparer un
  // relevé d'avant à un relevé d'après ferait passer un changement de liste pour un
  // mouvement d'opinion. Les évolutions ne se calculent donc que depuis la rupture.
  function rupture() { return (window.SITE_DATA && window.SITE_DATA.ruptureSerie) || null; }
  function serieCourante(c) {
    var h = (c && c.sondageHistorique) || [];
    var r = rupture();
    if (!r) return h;
    return h.filter(function (p) { return p.date >= r.date; });
  }

  // Évolutions de la série, chaque institut étant comparé à ses propres relevés : son
  // premier et son dernier. Relier deux instituts mesurerait l'écart entre leurs méthodes.
  function evolutions(h) {
    var par = {}, ordre = [];
    (h || []).forEach(function (p) {
      if (!par[p.source]) { par[p.source] = []; ordre.push(p.source); }
      par[p.source].push(p);
    });
    return ordre.filter(function (s) { return par[s].length >= 2; }).map(function (s) {
      var a = par[s][0], b = par[s][par[s].length - 1];
      var seuil = seuilDistinguable(a.valeur, b.valeur), ecart = b.valeur - a.valeur;
      return { source: s, de: a, a: b, ecart: ecart, seuil: seuil, etablie: ecart !== 0 && Math.abs(ecart) >= seuil };
    });
  }

  // Sens établi de l'évolution : 1 (hausse), -1 (baisse) ou 0. Il faut qu'au moins un
  // institut dépasse le seuil, et qu'aucun autre ne mesure un mouvement en sens inverse.
  function sensEtabli(h) {
    var e = evolutions(h);
    if (!e.some(function (x) { return x.etablie; })) return 0;
    var hausse = e.every(function (x) { return x.ecart >= 0; }), baisse = e.every(function (x) { return x.ecart <= 0; });
    return hausse ? 1 : baisse ? -1 : 0;
  }

  // « Institut +6,0 (12 → 18) »
  function texteEvolution(x) {
    return x.source + ' ' + (x.ecart > 0 ? '+' : '') + nb(x.ecart.toFixed(1)) + ' (' + nb(x.de.valeur) + ' à ' + nb(x.a.valeur) + ' %)';
  }

  // Dates à écrire sous un axe : quand les relevés se resserrent, on garde le dernier et
  // ceux qui en sont assez éloignés pour rester lisibles.
  function datesLisibles(points, pos) {
    var garde = [];
    for (var i = points.length - 1; i >= 0; i--) {
      var x = pos(points[i].date);
      if (!garde.length || garde[0].x - x >= 17) garde.unshift({ x: x, label: points[i].label });
    }
    return garde;
  }

  // Une couleur par candidat, et non par camp : avec des couleurs de camp, Philippe et
  // Attal étaient tous deux bleus, Lisnard et Retailleau tous deux violets. Huit teintes
  // seulement, attribuées une fois pour toutes (jamais selon le rang, qui change à chaque
  // sondage) et choisies pour séparer au mieux les candidats dont les scores se
  // chevauchent, y compris pour les daltoniens. Les autres candidats sont en gris
  // pointillé : au-delà de huit, des couleurs supplémentaires ne se distinguent plus.
  var COULEURS = {
    'marine-le-pen': '#d95926',
    'jean-luc-melenchon': '#199e70',
    'david-lisnard': '#3987e5',
    'raphael-glucksmann': '#d55181',
    'edouard-philippe': '#c98500',
    'gabriel-attal': '#9085e9',
    'bruno-retailleau': '#0ca30c',
    'eric-zemmour': '#e66767'
  };
  var GRIS = '#8d8d96';
  function couleurCandidat(slug) { return COULEURS[slug] || null; }

  window.SONDAGES = {
    couleurCandidat: couleurCandidat,
    gris: GRIS,
    rupture: rupture,
    evolutions: evolutions,
    sensEtabli: sensEtabli,
    texteEvolution: texteEvolution,
    datesLisibles: datesLisibles,
    serieCourante: serieCourante,
    margeErreur: margeErreur,
    seuilDistinguable: seuilDistinguable,
    evolutionSignificative: evolutionSignificative,
    axeTemps: axeTemps,
    nb: nb
  };
})();
