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

  function renderGraphique() {
    var cands = tous.filter(function (c) { return serieVue(c).length; }).sort(function (a, b) {
      var ha = serieVue(a), hb = serieVue(b);
      return hb[hb.length - 1].valeur - ha[ha.length - 1].valeur;
    });
    if (!cands.length) return '<p class="no-data">Aucun relevé dans cette période.</p>';

    var vus = {};
    cands.forEach(function (c) { serieVue(c).forEach(function (p) { vus[p.date] = { date: p.date, label: p.label, source: p.source }; }); });
    var dates = Object.keys(vus).sort().map(function (d) { return vus[d]; });
    var t0 = Date.parse(dates[0].date), t1 = Date.parse(dates[dates.length - 1].date);
    // Marge latérale : un point posé sur le bord serait coupé en deux.
    var PAD = 4;
    function posX(d) { return t1 === t0 ? 50 : PAD + (Date.parse(d) - t0) / (t1 - t0) * (100 - 2 * PAD); }
    var vals = [].concat.apply([], cands.map(function (c) { return serieVue(c).map(function (p) { return p.valeur; }); }));
    var hi = Math.max(5, Math.ceil(Math.max.apply(null, vals) / 5) * 5);
    function posY(v) { return (1 - v / hi) * 100; }

    var svg = '<svg class="sondages-graphe" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">';
    for (var g = 0; g <= hi; g += 5) {
      svg += '<line x1="0" y1="' + posY(g).toFixed(2) + '" x2="100" y2="' + posY(g).toFixed(2) + '" class="courbe-grille" vector-effect="non-scaling-stroke"/>';
    }
    var nbLignes = 0;
    cands.forEach(function (c) {
      var col = couleur(c);
      var parInstitut = {};
      serieVue(c).forEach(function (p) {
        // Même institut ET même côté du changement de référence.
        var cle = p.source + (RUPT && p.date >= RUPT.date ? '|apres' : '|avant');
        (parInstitut[cle] = parInstitut[cle] || []).push(p);
      });
      Object.keys(parInstitut).forEach(function (k) {
        var pts = parInstitut[k];
        if (pts.length < 2) return;
        nbLignes++;
        svg += '<polyline class="sg-ligne' + (col ? '' : ' sg-autre') + '" data-slug="' + c.slug + '" points="' +
          pts.map(function (p) { return posX(p.date).toFixed(2) + ',' + posY(p.valeur).toFixed(2); }).join(' ') +
          '" stroke="' + (col || S.gris) + '" vector-effect="non-scaling-stroke"/>';
      });
    });
    if (vue === 'tout' && RUPT) {
      var xr = posX(RUPT.date);
      if (xr > 0 && xr < 100) svg += '<line x1="' + xr.toFixed(2) + '" y1="0" x2="' + xr.toFixed(2) + '" y2="100" class="courbe-rupture" vector-effect="non-scaling-stroke"/>';
    }
    svg += '</svg>';

    // Points en HTML : dans un SVG étiré sans respect des proportions, un cercle deviendrait une ellipse.
    var points = '';
    cands.slice().reverse().forEach(function (c) {
      var col = couleur(c);
      serieVue(c).forEach(function (p) {
        var info = c.nom + ' : ' + nb(p.valeur) + ' %, ' + p.source + ', ' + p.label;
        points += '<span class="sg-point' + (col ? '' : ' sg-autre') + '" tabindex="0" role="img" data-slug="' + c.slug +
          '" data-info="' + echap(info) + '" aria-label="' + echap(info) + '" style="left:' + posX(p.date).toFixed(2) + '%;top:' +
          posY(p.valeur).toFixed(2) + '%;' + (col ? 'background:' + col + ';' : '') + '"></span>';
      });
    });

    var yAxis = '<div class="courbe-yaxis">';
    for (var k = hi; k >= 0; k -= 5) yAxis += '<span>' + k + '</span>';
    yAxis += '</div>';

    // Dates espacées d'au moins 8 % de la largeur, la dernière toujours gardée :
    // des relevés rapprochés s'écrivaient les uns sur les autres. Chaque point garde
    // sa date dans son infobulle, et le tableau les donne toutes.
    var ECART_MIN = 8, lisibles = [];
    dates.forEach(function (d) {
      if (!lisibles.length || posX(d.date) - posX(lisibles[lisibles.length - 1].date) >= ECART_MIN) lisibles.push(d);
    });
    var der = dates[dates.length - 1];
    if (lisibles[lisibles.length - 1] !== der) {
      while (lisibles.length && posX(der.date) - posX(lisibles[lisibles.length - 1].date) < ECART_MIN) lisibles.pop();
      lisibles.push(der);
    }
    var xAxis = '<div class="sg-xaxis">' + lisibles.map(function (d) {
      return '<span style="left:' + posX(d.date).toFixed(2) + '%;">' + d.label + '</span>';
    }).join('') + '</div>';

    // Étiquettes directes pour les candidats en couleur, à la hauteur de leur dernier
    // relevé de la période ; leur position exacte est ajustée après affichage.
    var etiquettes = '<div class="sg-etiquettes">' + cands.filter(couleur).map(function (c) {
      var h = serieVue(c), v = h[h.length - 1].valeur;
      return '<span class="sg-etiquette" data-slug="' + c.slug + '" data-y="' + posY(v).toFixed(2) + '">' +
        '<i style="background:' + couleur(c) + ';"></i>' + nomCourt(c) + '</span>';
    }).join('') + '</div>';

    var legende = '<div class="courbe-legende">' + cands.map(function (c) {
      var col = couleur(c);
      var hc = courante(c);
      var valeur = c.statut === 'retire' ? '<span class="sondages-vide">candidature retirée</span>'
        : hc.length ? '<strong>' + nb(hc[hc.length - 1].valeur) + ' %</strong>'
        : '<span class="sondages-vide">non testé' + (RUPT ? ' depuis le ' + RUPT.label : '') + '</span>';
      return '<a class="courbe-legende-item" data-slug="' + c.slug + '" href="candidats/' + c.slug + '.html">' +
        '<span class="courbe-legende-puce' + (col ? '' : ' sg-autre') + '"' + (col ? ' style="background:' + col + ';"' : '') + '></span>' +
        c.nom + ' ' + valeur + '</a>';
    }).join('') + '</div>';

    var notes = '<p class="sondages-note sg-note">Chaque point est un sondage ; survolez-le pour voir l\'institut. ' +
      'Une ligne ne relie que deux vagues successives d\'un même institut : relier deux instituts différents mesurerait l\'écart entre leurs méthodes, pas un mouvement de l\'opinion. ' +
      (nbLignes === 0 ? '<strong>Aucune ligne pour l\'instant</strong> : dans cette période, aucun institut n\'a encore publié deux vagues comparables. ' : '') +
      'Les candidats en gris pointillé sont repérables en survolant leur nom dans la légende.</p>';
    if (vue === 'tout' && RUPT) notes += '<p class="sondages-rupture-note"><strong>Trait vertical</strong> : ' + RUPT.texte + '</p>';

    var periode = vue === 'courante' ? 'depuis le ' + RUPT.label : 'depuis juillet 2026';
    return '<div class="sg-grid" role="img" aria-label="Intentions de vote ' + periode + ', un point par sondage, détail dans le tableau ci-dessous">' +
      yAxis + '<div class="courbe-plot sg-plot">' + svg + points + '<div class="sg-infobulle" hidden></div></div>' + etiquettes +
      '<div></div>' + xAxis + '<div></div></div>' + legende + notes;
  }

  function renderBascule() {
    if (!RUPT) return '';
    function bouton(id, texte) {
      return '<button type="button" class="sg-bouton" data-vue="' + id + '" aria-pressed="' + (vue === id) + '">' + texte + '</button>';
    }
    return '<div class="sg-bascule" role="group" aria-label="Période affichée">' +
      bouton('courante', 'Depuis le ' + RUPT.label + ' (référence actuelle)') + bouton('tout', 'Tout l\'historique') + '</div>';
  }

  // Étiquettes : chacune à la hauteur de son dernier point, écartées d'au moins
  // une ligne de texte quand plusieurs candidats sont à des scores voisins.
  function placerEtiquettes(zone) {
    var box = zone.querySelector('.sg-etiquettes');
    if (!box || !box.offsetHeight) return;
    var H = box.offsetHeight, GAP = 15;
    var els = [].slice.call(box.querySelectorAll('.sg-etiquette')).map(function (el) {
      return { el: el, y: parseFloat(el.getAttribute('data-y')) / 100 * H };
    }).sort(function (a, b) { return a.y - b.y; });
    for (var it = 0; it < 50; it++) {
      var bouge = false;
      for (var i = 1; i < els.length; i++) {
        var d = els[i].y - els[i - 1].y;
        if (d < GAP) { var m = (GAP - d) / 2; els[i - 1].y -= m; els[i].y += m; bouge = true; }
      }
      els.forEach(function (e) { e.y = Math.min(H - GAP / 2, Math.max(GAP / 2, e.y)); });
      if (!bouge) break;
    }
    els.forEach(function (e) { e.el.style.top = e.y.toFixed(1) + 'px'; });
  }

  function brancherGraphique(zone) {
    placerEtiquettes(zone);
    var bulle = zone.querySelector('.sg-infobulle');
    function surligner(slug) {
      zone.classList.toggle('sg-focus', !!slug);
      [].forEach.call(zone.querySelectorAll('[data-slug]'), function (el) {
        el.classList.toggle('sg-actif', el.getAttribute('data-slug') === slug);
      });
    }
    function montrer(pt) {
      var x = parseFloat(pt.style.left), y = parseFloat(pt.style.top);
      bulle.textContent = pt.getAttribute('data-info');
      bulle.style.left = x + '%';
      bulle.style.top = y + '%';
      bulle.className = 'sg-infobulle' + (x > 70 ? ' sg-gauche' : x < 30 ? ' sg-droite' : '') + (y < 25 ? ' sg-dessous' : '');
      bulle.hidden = false;
      surligner(pt.getAttribute('data-slug'));
    }
    function cacher() { bulle.hidden = true; surligner(null); }
    [].forEach.call(zone.querySelectorAll('.sg-point'), function (pt) {
      pt.addEventListener('mouseenter', function () { montrer(pt); });
      pt.addEventListener('focus', function () { montrer(pt); });
      pt.addEventListener('mouseleave', cacher);
      pt.addEventListener('blur', cacher);
    });
    [].forEach.call(zone.querySelectorAll('.courbe-legende-item, .sg-etiquette'), function (el) {
      el.addEventListener('mouseenter', function () { surligner(el.getAttribute('data-slug')); });
      el.addEventListener('focus', function () { surligner(el.getAttribute('data-slug')); });
      el.addEventListener('mouseleave', function () { surligner(null); });
      el.addEventListener('blur', function () { surligner(null); });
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
        if (!dates.some(function (d) { return d.date === p.date; })) dates.push({ date: p.date, label: p.label, source: p.source });
      });
    });
    dates.sort(function (a, b) { return a.date < b.date ? -1 : 1; });

    var html = '<div class="table-wrap"><table class="sondages-table"><thead><tr><th>Candidat</th>';
    var premiereApres = RUPT ? dates.filter(function (d) { return d.date >= RUPT.date; })[0] : null;
    dates.forEach(function (d) {
      var rupt = premiereApres && d.date === premiereApres.date;
      html += '<th' + (rupt ? ' class="sondages-col-rupture" title="Nouvelle référence depuis le ' + RUPT.label + '"' : '') + '>' + d.label + '<span class="sondages-institut">' + d.source + '</span></th>';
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
        '<span class="sondages-pastille' + (couleur(c) ? '' : ' sg-autre') + '"' + (couleur(c) ? ' style="background:' + couleur(c) + ';"' : '') + '></span>' + c.nom + '</a></td>';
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
    var depuis = RUPT ? 'depuis le changement de référence du ' + RUPT.label : 'depuis juillet';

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
  out += '<div id="sg-zone">' + renderBascule() + renderGraphique() + '</div>';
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
        return '<li><span class="sondages-pastille' + (couleur(c) ? '' : ' sg-autre') + '"' + (couleur(c) ? ' style="background:' + couleur(c) + ';"' : '') + '></span>' +
          c.nom + ', <strong>' + nb(p.valeur) + ' %</strong> au ' + p.label + '</li>';
      }).join('') + '</ul></section>';
  }

  out += '<p class="sondages-source">' + DATA.sourcesSondages + '</p>';

  root.innerHTML = out;
  var zone = document.getElementById('sg-zone');
  brancherGraphique(zone);
  window.addEventListener('resize', function () { placerEtiquettes(zone); });
})();
