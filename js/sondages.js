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

  // Le premier et le dernier relevé viennent-ils du même institut ? Sinon l'écart
  // peut tenir aux méthodes des instituts (effet de maison) et non à l'opinion :
  // on ne déclare alors aucune évolution, quel que soit son ampleur.
  function comparable(h) {
    return !!(h && h.length >= 2 && h[0].source === h[h.length - 1].source);
  }

  window.SONDAGES = {
    rupture: rupture,
    comparable: comparable,
    serieCourante: serieCourante,
    margeErreur: margeErreur,
    seuilDistinguable: seuilDistinguable,
    evolutionSignificative: evolutionSignificative,
    axeTemps: axeTemps,
    nb: nb
  };
})();
