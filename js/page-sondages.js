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
  // Un point par sondage. Une ligne ne relie que les vagues successives d'un même
  // institut, dans une même série : relier deux instituts différents tracerait l'écart
  // entre leurs méthodes (effet de maison), pas un mouvement de l'opinion. L'axe vertical
  // part de zéro pour tout le monde, seule façon de comparer des niveaux.
  var tous = DATA.candidats.filter(function (c) { return c.sondageHistorique && c.sondageHistorique.length; });
  var vue = RUPT ? 'courante' : 'tout';

  function serieVue(c) { return vue === 'courante' ? courante(c) : c.sondageHistorique; }
  function couleur(c) { return S.couleurCandidat(c.slug); }
  function nomCourt(c) { return c.nom.split(' ').slice(1).join(' ') || c.nom; }
  function echap(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

  // Une case par candidat (« petits multiples ») plutôt qu'un seul graphique : à quatorze
  // candidats sur une même échelle de 0 à 40, neuf tenaient sous les 10 % et leurs lignes
  // (une par institut, de la même couleur) s'emmêlaient. Toutes les cases ont la même
  // hauteur en points (FENETRE) : un écart de 2 points a la même taille partout, seul le
  // niveau de départ change, et il est écrit à gauche de chaque case.
  var FENETRE = 12;

  function renderGraphique() {
    function milieu(c) {
      var v = (courante(c).length ? courante(c) : serieVue(c)).map(function (p) { return p.valeur; });
      return (Math.min.apply(null, v) + Math.max.apply(null, v)) / 2;
    }
    var cands = tous.filter(function (c) { return serieVue(c).length; }).sort(function (a, b) {
      return milieu(b) - milieu(a);
    });
    if (!cands.length) return '<p class="no-data">Aucun relevé dans cette période.</p>';

    var vus = {};
    cands.forEach(function (c) { serieVue(c).forEach(function (p) { vus[p.date] = p.label; }); });
    var dates = Object.keys(vus).sort();
    var t0 = Date.parse(dates[0]), t1 = Date.parse(dates[dates.length - 1]);
    var PAD = 7;
    function posX(d) { return t1 === t0 ? 50 : PAD + (Date.parse(d) - t0) / (t1 - t0) * (100 - 2 * PAD); }
    var xr = vue === 'tout' && RUPT ? posX(RUPT.date) : null;
    var nbLignes = 0;

    var cases = cands.map(function (c) {
      var h = serieVue(c);
      var col = couleur(c) || S.gris;
      var vals = h.map(function (p) { return p.valeur; });
      var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
      var lo = Math.max(0, Math.round((mn + mx) / 2 - FENETRE / 2));
      var hi = lo + FENETRE;
      // Garde-fou : un candidat dont les relevés s'écartent de plus que la fenêtre garde
      // tous ses points, au prix d'une échelle différente (signalée par la graduation).
      if (mx > hi - 1) { hi = Math.ceil(mx) + 1; lo = Math.max(0, Math.min(lo, Math.floor(mn) - 1)); }
      function py(v) { return (1 - (v - lo) / (hi - lo)) * 100; }

      var svg = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">';
      var grad = '';
      for (var g = Math.ceil(lo / 5) * 5; g <= hi; g += 5) {
        svg += '<line x1="0" y1="' + py(g).toFixed(2) + '" x2="100" y2="' + py(g).toFixed(2) + '" class="courbe-grille" vector-effect="non-scaling-stroke"/>';
        grad += '<span style="top:' + py(g).toFixed(2) + '%;">' + g + '</span>';
      }
      if (xr !== null && xr > 0 && xr < 100) {
        svg += '<line x1="' + xr.toFixed(2) + '" y1="0" x2="' + xr.toFixed(2) + '" y2="100" class="courbe-rupture" vector-effect="non-scaling-stroke"/>';
      }
      var parInstitut = {};
      h.forEach(function (p) {
        var cle = p.source + (RUPT && p.date >= RUPT.date ? '|apres' : '|avant');
        (parInstitut[cle] = parInstitut[cle] || []).push(p);
      });
      Object.keys(parInstitut).forEach(function (k) {
        var pts = parInstitut[k];
        if (pts.length < 2) return;
        nbLignes++;
        svg += '<polyline class="sg-ligne" points="' + pts.map(function (p) {
          return posX(p.date).toFixed(2) + ',' + py(p.valeur).toFixed(2);
        }).join(' ') + '" stroke="' + col + '" vector-effect="non-scaling-stroke"/>';
      });
      svg += '</svg>';

      var points = h.map(function (p) {
        var info = c.nom + ' : ' + nb(p.valeur) + ' %, ' + p.source + ', ' + p.label;
        return '<span class="sg-point" tabindex="0" role="img" data-info="' + echap(info) + '" aria-label="' + echap(info) +
          '" style="left:' + posX(p.date).toFixed(2) + '%;top:' + py(p.valeur).toFixed(2) + '%;background:' + col + ';"></span>';
      }).join('');

      // En tête de case : la fourchette des instituts de la série actuelle, pas le seul
      // dernier relevé, qui ne vaut que pour son institut.
      var hc = courante(c);
      var vc = hc.map(function (p) { return p.valeur; });
      var cmn = Math.min.apply(null, vc), cmx = Math.max.apply(null, vc);
      var valeur = c.statut === 'retire' ? '<span class="sondages-vide">retiré</span>'
        : !hc.length ? '<span class="sondages-vide">non testé</span>'
        : cmn === cmx ? nb(cmn) + '&nbsp;%'
        : nb(cmn) + ' à ' + nb(cmx) + '&nbsp;%';

      return '<div class="sg-case">' +
        '<div class="sg-case-tete"><a href="candidats/' + c.slug + '.html" title="' + echap(c.nom) + '" aria-label="' + echap(c.nom) + '"><span class="sg-puce" style="background:' + col + ';"></span>' + nomCourt(c) + '</a>' +
        '<span class="sg-case-val">' + valeur + '</span></div>' +
        '<div class="sg-case-graphe"><div class="sg-case-y">' + grad + '</div>' +
        '<div class="sg-case-plot">' + svg + points + '</div></div>' +
        '<div class="sg-case-x"><span>' + vus[dates[0]] + '</span>' + (dates.length > 1 ? '<span>' + vus[dates[dates.length - 1]] + '</span>' : '') + '</div>' +
        '</div>';
    });

    var notes = '<p class="sondages-note sg-note">Une case par candidat, classés selon leurs scores depuis le ' + (RUPT ? RUPT.label : 'début') + ' ; le chiffre en tête de case va du plus bas au plus haut des instituts. Chaque point est un sondage : ' +
      'survolez-le pour voir l\'institut. Une ligne ne relie que deux vagues d\'un même institut, car relier deux instituts différents ' +
      'mesurerait l\'écart entre leurs méthodes, pas un mouvement de l\'opinion. ' +
      (nbLignes === 0 ? '<strong>Pas encore de ligne</strong> : dans cette période, aucun institut n\'a publié deux vagues comparables. ' : '') +
      'Toutes les cases ont la même hauteur, ' + FENETRE + ' points : un écart a donc la même taille partout, seul le niveau change, ' +
      'indiqué à gauche de chaque case.</p>';
    if (vue === 'tout' && RUPT) notes += '<p class="sondages-rupture-note"><strong>Trait vertical</strong> : ' + RUPT.texte + '</p>';

    var periode = vue === 'courante' ? 'depuis le ' + RUPT.label : 'depuis juillet 2026';
    return '<div class="sg-multiples" role="group" aria-label="Intentions de vote ' + periode + ', une case par candidat, détail dans le tableau ci-dessous">' +
      cases.join('') + '</div><div class="sg-infobulle" hidden></div>' + notes;
  }

  function renderBascule() {
    if (!RUPT) return '';
    function bouton(id, texte) {
      return '<button type="button" class="sg-bouton" data-vue="' + id + '" aria-pressed="' + (vue === id) + '">' + texte + '</button>';
    }
    return '<div class="sg-bascule" role="group" aria-label="Période affichée">' +
      bouton('courante', 'Depuis le ' + RUPT.label + ' (référence actuelle)') + bouton('tout', 'Tout l\'historique') + '</div>';
  }

  function brancherGraphique(zone) {
    var bulle = zone.querySelector('.sg-infobulle');
    function montrer(pt) {
      var z = zone.getBoundingClientRect(), r = pt.getBoundingClientRect();
      bulle.textContent = pt.getAttribute('data-info');
      bulle.hidden = false;
      var x = r.left + r.width / 2 - z.left, y = r.top - z.top;
      var w = bulle.offsetWidth;
      bulle.style.left = Math.max(0, Math.min(z.width - w, x - w / 2)) + 'px';
      bulle.style.top = (y - bulle.offsetHeight - 8) + 'px';
    }
    function cacher() { bulle.hidden = true; }
    [].forEach.call(zone.querySelectorAll('.sg-point'), function (pt) {
      pt.addEventListener('mouseenter', function () { montrer(pt); });
      pt.addEventListener('focus', function () { montrer(pt); });
      pt.addEventListener('mouseleave', cacher);
      pt.addEventListener('blur', cacher);
    });
    [].forEach.call(zone.querySelectorAll('.sg-bouton'), function (b) {
      b.addEventListener('click', function () {
        if (vue === b.getAttribute('data-vue')) return;
        vue = b.getAttribute('data-vue');
        zone.innerHTML = renderBascule() + renderGraphique();
        brancherGraphique(zone);
      });
    });
  }

  // ---------- Tableau des relevés ----------
  function renderTableau() {
    // Les dates de relevé ne sont pas identiques pour tous : on construit la liste
    // de toutes les dates rencontrées, puis on laisse vide ce qui n'a pas été mesuré.
    var dates = [];
    avecSerie.forEach(function (c) {
      c.sondageHistorique.forEach(function (p) {
        if (!dates.some(function (d) { return d.date === p.date && d.source === p.source; })) dates.push({ date: p.date, label: p.label, source: p.source });
      });
    });
    dates.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.source < b.source ? -1 : 1; });

    var html = '<div class="table-wrap"><table class="sondages-table"><thead><tr><th>Candidat</th>';
    var premiereApres = RUPT ? dates.filter(function (d) { return d.date >= RUPT.date; })[0] : null;
    dates.forEach(function (d) {
      var rupt = d === premiereApres;
      html += '<th' + (rupt ? ' class="sondages-col-rupture" title="Nouvelle référence depuis le ' + RUPT.label + '"' : '') + '>' + d.label + '<span class="sondages-institut">' + d.source + '</span></th>';
    });
    html += '<th>Évolution</th><th>Établie&nbsp;?</th></tr></thead><tbody>';

    avecSerie.forEach(function (c) {
      var h = c.sondageHistorique;
      // L'évolution ne se mesure que dans la série en cours.
      var hc = courante(c);
      var mesurable = hc.length >= 2;
      var evos = S.evolutions(hc), sens = S.sensEtabli(hc);

      html += '<tr><td><a class="candidat-link" href="candidats/' + c.slug + '.html">' +
        '<span class="sondages-pastille' + (couleur(c) ? '' : ' sg-autre') + '"' + (couleur(c) ? ' style="background:' + couleur(c) + ';"' : '') + '></span>' + c.nom + '</a></td>';
      dates.forEach(function (d) {
        var p = h.filter(function (x) { return x.date === d.date && x.source === d.source; })[0];
        var rupt = d === premiereApres;
        html += '<td' + (rupt ? ' class="sondages-col-rupture"' : '') + '>' + (p ? nb(p.valeur) + '&nbsp;%' : '<span class="sondages-vide" title="Non mesuré à cette date">n.d.</span>') + '</td>';
      });
      if (!mesurable) {
        html += '<td class="sondages-ecart"><span class="sondages-vide" title="Moins de deux relevés dans la série en cours">n.d.</span></td>' +
          '<td><span class="sondages-vide">n.d.</span></td></tr>';
        return;
      }
      if (!evos.length) {
        html += '<td class="sondages-ecart"><span class="sondages-vide">n.d.</span></td>' +
          '<td><span class="sondages-vide" title="Aucun institut n\'a testé ce candidat deux fois dans la série en cours">instituts différents</span></td></tr>';
        return;
      }
      html += '<td class="sondages-ecart">' + evos.map(function (x) {
        return '<span style="white-space:nowrap" title="' + echap(S.texteEvolution(x) + ', seuil de ' + nb(x.seuil.toFixed(1)) + ' points') + '">' +
          x.source.split(' ')[0] + ' ' + (x.ecart > 0 ? '+' : '') + nb(x.ecart.toFixed(1)) + '</span>';
      }).join('<br>') + '</td>';
      html += '<td>' + (sens
        ? '<span class="sondages-oui">' + (sens > 0 ? 'hausse' : 'baisse') + '</span>'
        : '<span class="sondages-non" title="Écarts sous le seuil, ou instituts qui se contredisent">non</span>') + '</td></tr>';
    });

    html += '</tbody></table></div>';
    return html;
  }

  function renderSynthese() {
    var mesurables = avecSerie.filter(function (c) { return courante(c).length >= 2; });
    var comparables = mesurables.filter(function (c) { return S.evolutions(courante(c)).length; });
    var etablies = comparables.filter(function (c) { return c.statut !== 'retire' && S.sensEtabli(courante(c)); });
    var depuis = RUPT ? 'depuis le changement de référence du ' + RUPT.label : 'depuis juillet';

    var html = '<div class="sondages-synthese">';
    if (etablies.length) {
      html += '<p><strong>' + etablies.length + ' évolution' + (etablies.length > 1 ? 's' : '') +
        ' statistiquement établie' + (etablies.length > 1 ? 's' : '') + '</strong> ' + depuis + ', sur ' + mesurables.length +
        ' séries suivies : ' + etablies.map(function (c) {
          var h = courante(c);
          return '<strong>' + c.nom + '</strong> en ' + (S.sensEtabli(h) > 0 ? 'hausse' : 'baisse') + ' (' +
            S.evolutions(h).filter(function (x) { return x.etablie; }).map(S.texteEvolution).join(', ') + ')';
        }).join(' ; ') + '. Chaque institut est comparé à ses propres relevés.</p>';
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
  out += '<div id="sg-zone">' + renderBascule() + renderGraphique() + '</div>';
  out += '<section class="sondages-bloc"><h2>Ce que l\'on peut conclure</h2>' + renderSynthese() + '</section>';
  out += '<section class="sondages-bloc"><h2>Tous les relevés</h2>';
  out += '<p class="sondages-note">Un tiret signale une date à laquelle le candidat n\'a pas été testé. ' +
    'La colonne « Établie ? » compare le premier et le dernier relevé de chaque institut' + (RUPT ? ' de la série en cours (depuis le ' + RUPT.label + ', colonne marquée d\'un trait)' : '') + ', puis rapporte l\'écart au seuil au-delà duquel ' +
    'deux mesures sont distinguables, compte tenu de la marge d\'erreur à chaque niveau. Une évolution est dite établie si au moins un institut dépasse ce seuil et si aucun autre ne mesure un mouvement inverse.</p>';
  out += renderTableau() + '</section>';

  if (unSeulPoint.length) {
    out += '<section class="sondages-bloc"><h2>Un seul relevé à ce jour</h2>' +
      '<p class="sondages-note">Ces candidats viennent d\'entrer dans les sondages suivis par le site. ' +
      'Un point unique ne décrit pas une trajectoire : leur courbe apparaîtra au deuxième relevé.</p><ul class="sondages-nouveaux">' +
      unSeulPoint.map(function (c) {
        var p = c.sondageHistorique[0];
        return '<li><span class="sondages-pastille' + (couleur(c) ? '' : ' sg-autre') + '"' + (couleur(c) ? ' style="background:' + couleur(c) + ';"' : '') + '></span>' +
          c.nom + ', <strong>' + nb(p.valeur) + ' %</strong> au ' + p.label + '</li>';
      }).join('') + '</ul></section>';
  }

  out += '<p class="sondages-source">' + DATA.sourcesSondages + '</p>';

  root.innerHTML = out;
  var zone = document.getElementById('sg-zone');
  brancherGraphique(zone);
})();
