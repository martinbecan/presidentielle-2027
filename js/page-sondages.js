(function () {
  var DATA = window.SITE_DATA;
  var S = window.SONDAGES;
  var root = document.getElementById('sondages-root');
  if (!DATA || !S || !root) return;

  function blocInfo(id) { return DATA.blocs.find(function (b) { return b.id === id; }); }
  function nb(v) { return S.nb(v); }
  var RUPT = S.rupture();
  function courante(c) { return S.serieCourante(c); }

  // Candidats disposant d'au moins deux relevés : en dessous, il n'y a pas de courbe,
  // seulement un point, et tracer une ligne entre un point et rien serait trompeur.
  var avecSerie = DATA.candidats
    .filter(function (c) { return c.sondageHistorique && c.sondageHistorique.length >= 2; })
    .sort(function (a, b) {
      var va = a.sondageHistorique[a.sondageHistorique.length - 1].valeur;
      var vb = b.sondageHistorique[b.sondageHistorique.length - 1].valeur;
      return vb - va;
    });

  var unSeulPoint = DATA.candidats.filter(function (c) {
    return c.sondageHistorique && c.sondageHistorique.length === 1;
  });

  if (!avecSerie.length) {
    root.innerHTML = '<p class="no-data">Aucune série de relevés disponible.</p>';
    return;
  }

  // ---------- Graphique commun ----------
  // Axe absolu partagé : c'est le seul moyen de comparer des niveaux. Le revers,
  // documenté sous le graphique, est que l'écart Le Pen / petits candidats écrase
  // visuellement les mouvements de ces derniers.
  function renderGraphique() {
    var W = 100, H = 52;
    var toutes = avecSerie.map(function (c) { return c.sondageHistorique; });
    var vals = [].concat.apply([], toutes).map(function (p) { return p.valeur; });
    var hi = Math.ceil(Math.max.apply(null, vals) / 5) * 5;
    var lo = 0;

    var posX = S.axeTemps(toutes);
    function y(v) { return (H * (1 - (v - lo) / (hi - lo))).toFixed(2); }

    var svg = '<svg class="sondages-graphe" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img" ' +
      'aria-label="Évolution des intentions de vote de ' + avecSerie.length + ' candidats depuis juin 2026' +
      (RUPT ? ', avec un changement de référence le ' + RUPT.label : '') + '">';

    for (var g = 0; g <= hi; g += 5) {
      svg += '<line x1="0" y1="' + y(g) + '" x2="' + W + '" y2="' + y(g) + '" class="courbe-grille" vector-effect="non-scaling-stroke"/>';
    }
    // Deux tronçons distincts de part et d'autre du changement de référence : les
    // relier tracerait une pente qui mesure un changement de liste, pas d'opinion.
    avecSerie.forEach(function (c) {
      var h = c.sondageHistorique;
      var troncons = RUPT
        ? [h.filter(function (p) { return p.date < RUPT.date; }), h.filter(function (p) { return p.date >= RUPT.date; })]
        : [h];
      troncons.forEach(function (t) {
        if (t.length < 2) return;
        var pts = t.map(function (p) { return posX(p.date).toFixed(2) + ',' + y(p.valeur); }).join(' ');
        svg += '<polyline points="' + pts + '" fill="none" stroke="' + blocInfo(c.bloc).couleur +
          '" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>';
      });
    });
    var xRupt = RUPT ? posX(RUPT.date) : null;
    if (RUPT && xRupt >= 0 && xRupt <= 100) {
      svg += '<line x1="' + xRupt.toFixed(2) + '" y1="0" x2="' + xRupt.toFixed(2) + '" y2="' + H +
        '" class="courbe-rupture" vector-effect="non-scaling-stroke"/>';
    }
    svg += '</svg>';

    var yAxis = '<div class="courbe-yaxis">';
    for (var k = hi; k >= 0; k -= 5) yAxis += '<span>' + k + '</span>';
    yAxis += '</div>';

    // Toutes les dates rencontrées : le premier candidat ne porte pas forcément tous les relevés.
    var vuesG = {};
    avecSerie.forEach(function (c) { c.sondageHistorique.forEach(function (p) { vuesG[p.date] = p.label; }); });
    var dates = Object.keys(vuesG).sort().map(function (d) { return { date: d, label: vuesG[d] }; });
    // Libellés espacés d'au moins ECART_MIN % de la largeur : au-delà, des relevés
    // rapprochés (13, 17, 19 et 26 nov.) s'écrivaient les uns sur les autres. La
    // dernière date est toujours gardée ; chaque relevé reste lisible dans le tableau.
    var ECART_MIN = 8;
    var lisibles = [];
    dates.forEach(function (d) {
      var x = posX(d.date);
      if (!lisibles.length || x - posX(lisibles[lisibles.length - 1].date) >= ECART_MIN) lisibles.push(d);
    });
    var derniere = dates[dates.length - 1];
    if (lisibles[lisibles.length - 1] !== derniere) {
      while (lisibles.length && posX(derniere.date) - posX(lisibles[lisibles.length - 1].date) < ECART_MIN) lisibles.pop();
      lisibles.push(derniere);
    }
    var xAxis = '<div class="courbe-xaxis courbe-xaxis-date">' + lisibles.map(function (p) {
      return '<span style="left:' + posX(p.date).toFixed(2) + '%;">' + p.label + '</span>';
    }).join('') + '</div>';
    var noteRupture = RUPT ? '<p class="sondages-rupture-note"><strong>Trait vertical</strong> : ' + RUPT.texte + '</p>' : '';

    var legende = '<div class="courbe-legende">' + avecSerie.map(function (c) {
      var b = blocInfo(c.bloc);
      var hc = courante(c);
      var valeur = c.statut === 'retire' ? '<span class="sondages-vide">candidature retirée</span>'
        : hc.length ? '<strong>' + nb(hc[hc.length - 1].valeur) + ' %</strong>'
        : '<span class="sondages-vide">non testé' + (RUPT ? ' depuis le ' + RUPT.label : '') + '</span>';
      return '<a class="courbe-legende-item" href="candidats/' + c.slug + '.html">' +
        '<span class="courbe-legende-puce" style="background:' + b.couleur + ';"></span>' +
        c.nom + ' ' + valeur + '</a>';
    }).join('') + '</div>';

    // L'axe vertical doit être un enfant direct de la grille : enveloppé dans un
    // conteneur, il n'est plus étiré à la hauteur de la ligne et son
    // justify-content: space-between n'a plus rien à répartir, les graduations se
    // tassaient alors dans le haut du graphique.
    return '<div class="courbe-grid">' + yAxis +
      '<div class="courbe-plot">' + svg + '</div>' +
      '<div></div><div>' + xAxis + '</div></div>' + legende + noteRupture;
  }

  // ---------- Tableau des relevés ----------
  function renderTableau() {
    // Les dates de relevé ne sont pas identiques pour tous : on construit la liste
    // de toutes les dates rencontrées, puis on laisse vide ce qui n'a pas été mesuré.
    var dates = [];
    avecSerie.forEach(function (c) {
      c.sondageHistorique.forEach(function (p) {
        if (!dates.some(function (d) { return d.date === p.date; })) dates.push({ date: p.date, label: p.label });
      });
    });
    dates.sort(function (a, b) { return a.date < b.date ? -1 : 1; });

    var html = '<div class="table-wrap"><table class="sondages-table"><thead><tr><th>Candidat</th>';
    var premiereApres = RUPT ? dates.filter(function (d) { return d.date >= RUPT.date; })[0] : null;
    dates.forEach(function (d) {
      var rupt = premiereApres && d.date === premiereApres.date;
      html += '<th' + (rupt ? ' class="sondages-col-rupture" title="Nouvelle référence depuis le ' + RUPT.label + '"' : '') + '>' + d.label + '</th>';
    });
    html += '<th>Évolution</th><th>Établie&nbsp;?</th></tr></thead><tbody>';

    avecSerie.forEach(function (c) {
      var h = c.sondageHistorique;
      // L'évolution ne se mesure que dans la série en cours.
      var hc = courante(c);
      var mesurable = hc.length >= 2;
      var premier = mesurable ? hc[0].valeur : 0, dernier = mesurable ? hc[hc.length - 1].valeur : 0;
      var ecart = dernier - premier;
      var seuil = S.seuilDistinguable(premier, dernier);
      var memeInstitut = S.comparable(hc);
      var etablie = mesurable && memeInstitut && Math.abs(ecart) >= seuil;
      var b = blocInfo(c.bloc);

      html += '<tr><td><a class="candidat-link" href="candidats/' + c.slug + '.html">' +
        '<span class="sondages-pastille" style="background:' + b.couleur + ';"></span>' + c.nom + '</a></td>';
      dates.forEach(function (d) {
        var p = h.filter(function (x) { return x.date === d.date; })[0];
        var rupt = premiereApres && d.date === premiereApres.date;
        html += '<td' + (rupt ? ' class="sondages-col-rupture"' : '') + '>' + (p ? nb(p.valeur) + '&nbsp;%' : '<span class="sondages-vide" title="Non mesuré à cette date">n.d.</span>') + '</td>';
      });
      if (!mesurable) {
        html += '<td class="sondages-ecart"><span class="sondages-vide" title="Moins de deux relevés dans la série en cours">n.d.</span></td>' +
          '<td><span class="sondages-vide">n.d.</span></td></tr>';
        return;
      }
      html += '<td class="sondages-ecart">' + (ecart > 0 ? '+' : '') + nb(ecart.toFixed(1)) + '</td>';
      if (!memeInstitut) {
        html += '<td><span class="sondages-vide" title="Premier et dernier relevés de deux instituts différents : l\'écart peut tenir à leurs méthodes">instituts différents</span></td></tr>';
        return;
      }
      html += '<td>' + (etablie
        ? '<span class="sondages-oui">oui</span>'
        : '<span class="sondages-non" title="Écart inférieur au seuil de ' + nb(seuil.toFixed(1)) + ' points">non</span>') + '</td></tr>';
    });

    html += '</tbody></table></div>';
    return html;
  }

  function renderSynthese() {
    var mesurables = avecSerie.filter(function (c) { return courante(c).length >= 2; });
    var comparables = mesurables.filter(function (c) { return S.comparable(courante(c)); });
    var etablies = comparables.filter(function (c) {
      return S.evolutionSignificative(courante(c).map(function (p) { return p.valeur; }));
    });
    var depuis = RUPT ? 'depuis le changement de référence du ' + RUPT.label : 'depuis juin';

    var html = '<div class="sondages-synthese">';
    if (etablies.length) {
      html += '<p><strong>' + etablies.length + ' évolution' + (etablies.length > 1 ? 's' : '') +
        ' statistiquement établie' + (etablies.length > 1 ? 's' : '') + '</strong> ' + depuis + ', sur ' + mesurables.length +
        ' séries suivies : ' + etablies.map(function (c) {
          var h = courante(c);
          var d = h[h.length - 1].valeur - h[0].valeur;
          // En français le pluriel commence à 2 : on écrit « 1,5 point », pas « 1,5 points ».
          return c.nom + ' (' + (d > 0 ? '+' : '') + nb(d.toFixed(1)) + ' pt' + (Math.abs(d) >= 2 ? 's' : '') + ')';
        }).join(', ') + '.</p>';
    } else if (!comparables.length && mesurables.length) {
      html += '<p><strong>Aucune évolution ne peut encore être établie ' + depuis + (/\.$/.test(depuis) ? '' : '.') + '</strong> ' +
        'Les relevés de la série en cours viennent d\'instituts différents. Or deux instituts n\'interrogent pas de la même façon, ' +
        'et un même candidat peut être mesuré plus haut chez l\'un que chez l\'autre sans que l\'opinion ait bougé : c\'est l\'effet de maison. ' +
        'Une évolution ne sera affichée qu\'entre deux relevés d\'un même institut.</p>';
    } else {
      html += '<p><strong>Aucune évolution n\'est statistiquement établie à ce jour.</strong> ' +
        'Tous les mouvements observés ' + depuis + ' restent sous le seuil au-delà duquel deux relevés sont distinguables.</p>';
    }
    html += '<p>Le reste des variations visibles sur le graphique est compatible avec le simple bruit de mesure. ' +
      'Ce n\'est pas une façon de minimiser : c\'est ce que les chiffres permettent de dire.</p>';
    html += '</div>';
    return html;
  }

  var out = '';
  out += renderGraphique();
  out += '<section class="sondages-bloc"><h2>Ce que l\'on peut conclure</h2>' + renderSynthese() + '</section>';
  out += '<section class="sondages-bloc"><h2>Tous les relevés</h2>';
  out += '<p class="sondages-note">Un tiret signale une date à laquelle le candidat n\'a pas été testé. ' +
    'La colonne « Établie ? » compare l\'écart entre le premier et le dernier relevé' + (RUPT ? ' de la série en cours (depuis le ' + RUPT.label + ', colonne marquée d\'un trait)' : '') + ' au seuil au-delà duquel ' +
    'deux mesures sont distinguables, compte tenu de la marge d\'erreur à chaque niveau.</p>';
  out += renderTableau() + '</section>';

  if (unSeulPoint.length) {
    out += '<section class="sondages-bloc"><h2>Un seul relevé à ce jour</h2>' +
      '<p class="sondages-note">Ces candidats viennent d\'entrer dans les sondages suivis par le site. ' +
      'Un point unique ne décrit pas une trajectoire : leur courbe apparaîtra au deuxième relevé.</p><ul class="sondages-nouveaux">' +
      unSeulPoint.map(function (c) {
        var p = c.sondageHistorique[0];
        return '<li><span class="sondages-pastille" style="background:' + blocInfo(c.bloc).couleur + ';"></span>' +
          c.nom + ', <strong>' + nb(p.valeur) + ' %</strong> au ' + p.label + '</li>';
      }).join('') + '</ul></section>';
  }

  out += '<p class="sondages-source">' + DATA.sourcesSondages + '</p>';

  root.innerHTML = out;
})();
