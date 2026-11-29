(function () {
  var DATA = window.SITE_DATA;
  var slug = window.CANDIDATE_SLUG;
  if (!DATA || !slug) return;

  var c = DATA.candidats.find(function (x) { return x.slug === slug; });
  var root = document.getElementById('fiche-root');
  if (!c || !root) {
    if (root) root.innerHTML = '<p class="no-data">Candidat introuvable dans data/candidats.js.</p>';
    return;
  }

  document.title = c.nom + ', Présidentielle 2027';

  function blocInfo(id) { return DATA.blocs.find(function (b) { return b.id === id; }); }
  function initials(nom) {
    return nom.split(' ').filter(function (w) { return /^[A-ZÀ-Ý]/.test(w); }).map(function (w) { return w[0]; }).slice(0, 2).join('');
  }
  function stanceLabel(s) {
    if (s === 'pour') return 'Plutôt favorable';
    if (s === 'contre') return 'Plutôt opposé(e)';
    return 'Position nuancée';
  }
  function renderSources(sources) {
    if (!sources || !sources.length) {
      return '<span class="source-badge source-unconfirmed">Source à confirmer</span>';
    }
    var links = sources.map(function (s) {
      return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" class="source-verify-link">Vérifier cette source' + (sources.length > 1 ? ' (' + s.nom + ')' : '') + '</a>';
    }).join(' · ');
    if (sources.length >= 2) links += ' <span class="source-crossref">' + sources.length + ' sources indépendantes</span>';
    return links;
  }
  function tendanceLabel(t) {
    if (t === 'hausse') return { arrow: '↗', cls: 'tendance-hausse', label: 'En hausse' };
    if (t === 'baisse') return { arrow: '↘', cls: 'tendance-baisse', label: 'En baisse' };
    return { arrow: '→', cls: 'tendance-stable', label: 'Stable' };
  }
  // Calculs statistiques mutualisés avec le comparateur, voir js/sondages.js
  var margeErreur = window.SONDAGES.margeErreur;

  // Promesses de parrainages. Volontairement distinct des sondages : ce ne sont ni des
  // parrainages déposés ni des chiffres comparables entre eux. Lisnard et Le Pen annoncent
  // leur propre score, celui de Mélenchon vient d'une enquête de presse, la mention de
  // l'origine n'est donc pas un détail, c'est ce qui permet de lire le chiffre.
  // Le champ est un tableau dès le premier relevé, pour que l'évolution s'affiche d'elle-même
  // quand un deuxième point arrivera, sans avoir à retoucher la structure.
  var SEUIL_PARRAINAGES = 500;
  function renderParrainages(c) {
    var h = c.parrainagesPromesses;
    if (!h || !h.length) return '';
    var dernier = h[h.length - 1];
    var pct = Math.min(100, dernier.valeur / SEUIL_PARRAINAGES * 100);
    var atteint = dernier.valeur >= SEUIL_PARRAINAGES;

    var html = '<div class="parrainages-bandeau">';
    html += '<div class="parrainages-entete">';
    html += '<span class="parrainages-chiffre">' + dernier.libelle + '</span>';
    html += '<span class="parrainages-sur">promesses de parrainages sur ' + SEUIL_PARRAINAGES + ' requis</span>';
    html += '</div>';

    html += '<div class="parrainages-jauge' + (atteint ? ' parrainages-jauge-atteint' : '') + '">';
    html += '<div class="parrainages-barre" style="width:' + pct.toFixed(1) + '%;"></div>';
    html += '</div>';

    // Évolution : rien à afficher tant qu'il n'y a qu'un seul relevé. Un point unique
    // ne décrit pas une trajectoire, et l'écrire laisserait croire le contraire.
    if (h.length >= 2) {
      var d = dernier.valeur - h[0].valeur;
      var sens = d > 0 ? '+' : '';
      html += '<p class="parrainages-evolution">' + sens + d + ' depuis le ' + h[0].label +
        ' (' + h.length + ' relevés).</p>';
    }

    var origine = dernier.origine === 'presse'
      ? 'Chiffre rapporté par la presse'
      : 'Chiffre annoncé par le candidat ou son parti';
    html += '<p class="parrainages-avertissement"><strong>Une promesse n\'est pas un parrainage.</strong> ' +
      'La collecte officielle du Conseil constitutionnel n\'ouvre qu\'en janvier 2027 et se clôt le 12 mars ; ' +
      'd\'ici là une promesse peut être retirée. Les chiffres des différents candidats ne sont pas comptés ' +
      'de la même façon et ne sont donc pas comparables entre eux.</p>';
    html += '<p class="parrainages-source">' + origine + ', ' + dernier.source + ', le ' + dernier.label + '. ' +
      '<a href="' + dernier.url + '" target="_blank" rel="noopener noreferrer" class="source-verify-link">Vérifier cette source</a></p>';
    html += '</div>';
    return html;
  }

  // Courbe d'évolution des intentions de vote, construite à partir des relevés successifs
  // du site (un point par mise à jour des sondages). La bande grise matérialise la marge
  // d'erreur : tant que la courbe reste dedans, la variation n'est pas interprétable.
  function renderCourbeSondages(c) {
    // Seule la série en cours est tracée : un relevé antérieur au changement de
    // référence portait sur une autre liste de candidats.
    var h = window.SONDAGES.serieCourante(c);
    var rupt = window.SONDAGES.rupture();
    var noteRupture = (rupt && c.sondageHistorique && c.sondageHistorique.length > h.length)
      ? ' Seuls les relevés depuis le ' + rupt.label + ' sont tracés : avant, les instituts testaient une autre liste de candidats. L\'historique complet est sur la <a href="../sondages.html">page Sondages</a>.'
      : '';
    if (!h || h.length < 2) return noteRupture && h.length === 1
      ? '<p class="sondage-courbe-note">Un seul relevé depuis le changement de référence du ' + rupt.label + ' : la courbe apparaîtra au suivant. L\'historique complet est sur la <a href="../sondages.html">page Sondages</a>.</p>'
      : '';

    // Les libellés sont volontairement en HTML, hors du SVG : un <text> SVG se met à
    // l'échelle avec le dessin et tombait à 5 px sur mobile, illisible. En HTML ils
    // gardent leur taille réelle quelle que soit la largeur d'écran.
    var W = 100, H = 46;
    var vals = h.map(function (p) { return p.valeur; });
    var marges = vals.map(margeErreur);
    var lo = Math.min.apply(null, vals.map(function (v, i) { return v - marges[i]; }));
    var hi = Math.max.apply(null, vals.map(function (v, i) { return v + marges[i]; }));
    var pad = Math.max((hi - lo) * 0.15, 0.8);
    lo = Math.max(0, lo - pad); hi = hi + pad;

    var posX = window.SONDAGES.axeTemps([h]);
    function x(i) { return posX(h[i].date).toFixed(2); }
    function y(v) { return (H * (1 - (v - lo) / (hi - lo))).toFixed(2); }

    var haut = h.map(function (p, i) { return x(i) + ',' + y(p.valeur + marges[i]); });
    var bas = h.map(function (p, i) { return x(i) + ',' + y(p.valeur - marges[i]); }).reverse();
    var ligne = h.map(function (p, i) { return x(i) + ',' + y(p.valeur); }).join(' ');

    var svg = '<svg class="sondage-courbe" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img" ' +
      'aria-label="Évolution des intentions de vote : ' +
      h.map(function (p) { return p.label + ' ' + String(p.valeur).replace('.', ',') + ' %'; }).join(', ') + '">';

    [lo, (lo + hi) / 2, hi].forEach(function (v) {
      svg += '<line x1="0" y1="' + y(v) + '" x2="' + W + '" y2="' + y(v) + '" class="courbe-grille" vector-effect="non-scaling-stroke"/>';
    });

    svg += '<polygon class="courbe-marge" points="' + haut.concat(bas).join(' ') + '"/>';
    svg += '<polyline class="courbe-ligne" points="' + ligne + '" vector-effect="non-scaling-stroke"/>';
    svg += '</svg>';

    // Les points sont posés en HTML par-dessus le SVG, pour garder un rayon constant :
    // un cercle SVG serait étiré par preserveAspectRatio="none".
    var points = h.map(function (p, i) {
      return '<span class="courbe-point" style="left:' + x(i) + '%; top:' + (y(p.valeur) / H * 100).toFixed(2) + '%;" ' +
        'title="' + p.label + ' : ' + String(p.valeur).replace('.', ',') + ' % (± ' +
        marges[i].toFixed(1).replace('.', ',') + '), ' + p.source + '"></span>';
    }).join('');

    var yAxis = '<div class="courbe-yaxis">' +
      [hi, (lo + hi) / 2, lo].map(function (v) { return '<span>' + v.toFixed(0) + '</span>'; }).join('') + '</div>';
    var xAxis = '<div class="courbe-xaxis courbe-xaxis-date">' + h.map(function (p, i) {
      return '<span style="left:' + x(i) + '%;">' + p.label + '</span>';
    }).join('') + '</div>';

    // Verdict statistique : l'écart entre le premier et le dernier relevé dépasse-t-il
    // le seuil au-delà duquel deux mesures sont distinguables (marge × √2) ?
    var d = vals[vals.length - 1] - vals[0];
    var seuil = window.SONDAGES.seuilDistinguable(vals[0], vals[vals.length - 1]);
    var ecart = (d > 0 ? '+' : '') + d.toFixed(1).replace('.', ',');
    var s = seuil.toFixed(1).replace('.', ',');
    var lecture = !window.SONDAGES.comparable(h)
      ? '<strong class="courbe-verdict-non">' + ecart + ' pts</strong> entre le premier et le dernier relevé, qui viennent de deux instituts différents : l\'écart peut tenir à leurs méthodes plutôt qu\'à l\'opinion, rien ne permet de conclure.'
      : Math.abs(d) >= seuil
      ? '<strong class="courbe-verdict-oui">' + ecart + ' pts</strong> sur la période, au-delà du seuil de ' + s + ' : évolution réelle.'
      : '<strong class="courbe-verdict-non">' + ecart + ' pts</strong> sur la période, sous le seuil de ' + s + ' : rien ne permet de conclure.';

    return '<div class="sondage-courbe-wrap">' +
      '<div class="courbe-grid">' + yAxis + '<div class="courbe-plot">' + svg + points + '</div><div></div>' + xAxis + '</div>' +
      '<p class="sondage-courbe-note"><strong>Zone grisée</strong> : marge d\'erreur (± ' +
      marges[marges.length - 1].toFixed(1).replace('.', ',') + ' pts), deux relevés qui s\'y chevauchent ' +
      'ne sont pas distinguables. ' + lecture + noteRupture + '</p></div>';
  }

  function bilanIcon(r) {
    if (r === 'tenu') return { icon: '✅', label: 'Tenu' };
    if (r === 'partiellement') return { icon: '⚠️', label: 'Partiellement tenu' };
    if (r === 'non_tenu') return { icon: '❌', label: 'Non tenu' };
    if (r === 'retourne') return { icon: '🔄', label: 'Retourné' };
    return { icon: '❔', label: r || 'Non précisé' };
  }
  function verdictClass(v) {
    v = (v || '').toLowerCase();
    if (v.indexOf('faux') !== -1) return 'stance-contre';
    if (v.indexOf('trompeur') !== -1) return 'stance-contre';
    if (v.indexOf('partiellement') !== -1) return 'stance-nuance';
    if (v.indexOf('vrai') !== -1) return 'stance-pour';
    return 'stance-nuance';
  }
  function verdictLabel(v) {
    return (v || '').replace(/_/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); });
  }
  // Sujets 2027 dont 4 recoupent les "grands clivages" déjà en base (positions{}), on retombe
  // sur cette donnée quand la recherche dédiée aux 10 sujets n'a rien apporté de neuf.
  var SUJETS;
  var SUJET_FALLBACK_KEYS = ['retraites', 'immigration', 'europe', 'dette'];
  function resolveSujet(candidat, key) {
    var s10 = candidat.positions_10_sujets && candidat.positions_10_sujets[key];
    var dejaDoc = s10 && (!s10.synthese || /^Non re-recherch/i.test(s10.synthese) || !s10.direction);
    if (dejaDoc && SUJET_FALLBACK_KEYS.indexOf(key) !== -1 && candidat.positions && candidat.positions[key]) {
      return { synthese: candidat.positions[key].detail, direction: stanceLabel(candidat.positions[key].stance), stanceCls: 'stance-' + candidat.positions[key].stance };
    }
    if (s10 && s10.synthese && !/^Non re-recherch/i.test(s10.synthese)) {
      return { synthese: s10.synthese, direction: s10.direction, stanceCls: null };
    }
    return null;
  }

  var bloc = blocInfo(c.bloc);

  var html = '';

  // Header
  html += '<div class="fiche-header">';
  html += '<div class="avatar" style="background:' + bloc.couleur + '33; color:' + (bloc.couleurTexte || bloc.couleur) + ';">' + initials(c.nom) + '</div>';
  html += '<div class="fiche-identite">';
  html += '<h1>' + c.nom + (c.note ? ' <span class="note-icon" title="' + (c.noteDetail || '') + '">' + c.note + '</span>' : '') + '</h1>';
  html += '<div class="fiche-meta">';
  html += '<strong>' + c.parti + '</strong>' + (c.age ? ' · ' + c.age : '') + '<br>';
  if (c.fonction_actuelle) html += c.fonction_actuelle;
  html += '</div>';
  html += '<span class="bloc-pill" style="background:' + bloc.couleur + '33; color:' + (bloc.couleurTexte || bloc.couleur) + '; border:1px solid ' + bloc.couleur + '55;">' + bloc.label + '</span>';
  if (c.statut === 'retire') html += '<br><span class="statut-pill statut-retire">🚫 Candidature retirée' + (c.statutDetail ? ', ' + c.statutDetail : '') + '</span>';
  html += '</div>';
  html += '<div class="sondage-box"><div><div class="chiffre">' + c.sondage.label + '</div><div class="libelle">Intentions de vote¹</div></div></div>';
  html += '</div>';

  html += renderParrainages(c);

  html += '<a class="back-link" href="../comparateur.html?c=' + c.slug + '">🔀 Comparer avec un autre candidat</a>';

  if (c.noteDetail) {
    html += '<div class="alert-box"><strong>' + c.note + '</strong> ' + c.noteDetail + '</div>';
  }

  // Parcours
  if (c.parcours) {
    html += '<section class="fiche-section"><h2>Parcours express</h2>';
    if (c.parcours.formation) html += '<p class="fiche-meta" style="margin-bottom:0.8rem;"><strong>Formation :</strong> ' + c.parcours.formation + '</p>';
    if (c.parcours.mandats && c.parcours.mandats.length) {
      html += '<ul class="parcours-list">' + c.parcours.mandats.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>';
    }
    if (c.parcours.faits_marquants && c.parcours.faits_marquants.length) {
      html += '<h3 style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.06em; color:#f59e0b; margin:0.9rem 0 0.5rem;">Faits marquants</h3>';
      html += '<ul class="faits-list">' + c.parcours.faits_marquants.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>';
    }
    if (c.changements_ligne && c.changements_ligne.length) {
      html += '<h3 style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.06em; color:#f59e0b; margin:0.9rem 0 0.5rem;">Changements de ligne</h3>';
      html += '<ul class="changement-list">' + c.changements_ligne.map(function (ch) {
        return '<li><span class="changement-tag">↪️ Changement</span> <span class="changement-date">' + ch.date + '</span>' +
          '<div class="changement-transition"><strong>' + ch.de + '</strong> → <strong>' + ch.vers + '</strong></div>' +
          '<div class="changement-contexte">' + ch.contexte + '</div></li>';
      }).join('') + '</ul>';
    }
    html += '</section>';
  }

  // Candidatures passées
  html += '<section class="fiche-section"><h2>Candidatures passées</h2>';
  if (c.historique && c.historique.length) {
    html += '<table class="historique-table"><tbody>' + c.historique.map(function (h) {
      return '<tr><td>' + h.annee + '</td><td>' + h.resultat + '</td></tr>';
    }).join('') + '</tbody></table>';
  } else {
    html += '<p class="no-data">Première candidature à l\'élection présidentielle.</p>';
  }
  html += '</section>';

  // Programme
  if (c.programme) {
    var themes = [
      ['economie', 'Économie'], ['social', 'Social'], ['ecologie', 'Écologie'],
      ['securite', 'Sécurité'], ['institutions', 'Institutions'], ['europe', 'Europe / International']
    ];
    html += '<section class="fiche-section"><h2>Programme / Idées phares</h2><div class="programme-grid">';
    themes.forEach(function (t) {
      var items = c.programme[t[0]];
      if (!items || !items.length) return;
      html += '<div class="programme-theme"><h3>' + t[1] + '</h3><ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>';
    });
    html += '</div></section>';
  }

  // Promesses vs bilan (uniquement pour les ex-titulaires de fonctions exécutives)
  html += '<section class="fiche-section"><h2>Promesses passées vs bilan</h2>';
  if (c.promesses_bilan && c.promesses_bilan.length) {
    html += '<table class="bilan-table"><tbody>';
    html += c.promesses_bilan.map(function (p) {
      var b = bilanIcon(p.resultat);
      return '<tr><td class="bilan-icon" title="' + b.label + '">' + b.icon + '</td>' +
        '<td><div class="bilan-promesse">' + p.promesse + '</div><div class="bilan-detail">' + p.detail + '</div></td></tr>';
    }).join('');
    html += '</tbody></table>';
  } else {
    html += '<p class="no-data">N\'a jamais exercé de fonction exécutive nationale, pas de bilan de gouvernance à établir.</p>';
  }
  html += '</section>';

  // Engagements de campagne : déclarations datées et sourcées prises PENDANT cette campagne.
  // Volontairement distinct de positions_10_sujets, qui dit ce que le candidat défend
  // aujourd'hui : ici on empile l'historique, pour pouvoir confronter plus tard.
  // Un engagement porte une `divergence` quand il s'écarte d'un engagement antérieur du
  // même candidat sur le même thème, le bandeau affiche alors les deux, datés et sourcés,
  // pour que le lecteur vérifie le constat au lieu de le croire sur parole.
  var STATUTS_ENGAGEMENT = {
    pris: { label: 'Engagement pris', cls: 'eng-pris' },
    reaffirme: { label: 'Réaffirmé', cls: 'eng-pris' },
    nuance: { label: 'Nuancé depuis', cls: 'eng-nuance' },
    abandonne: { label: 'Abandonné', cls: 'eng-abandonne' },
    tenu: { label: 'Tenu', cls: 'eng-tenu' },
    partiel: { label: 'Partiellement tenu', cls: 'eng-nuance' },
    non_tenu: { label: 'Non tenu', cls: 'eng-abandonne' }
  };
  var NATURES_DIVERGENCE = {
    nuance: 'Nuance',
    revirement: 'Revirement',
    precision: 'Précision'
  };

  function renderEngagements(c) {
    var liste = c.engagements;
    if ((!liste || !liste.length) && !c.engagements_note) return '';

    var html = '<section class="fiche-section"><h2>Engagements de campagne</h2>';
    html += '<p class="engagements-intro">Déclarations datées et sourcées prises depuis le début de la campagne. ' +
      'Elles s\'ajoutent au fil des mises à jour : ce suivi ne vaut que par l\'accumulation, et permettra de ' +
      'confronter ce qui est dit aujourd\'hui à ce qui le sera demain.</p>';

    if (!liste || !liste.length) {
      html += '<p class="no-data">' + c.engagements_note + '</p></section>';
      return html;
    }

    // Regroupement par thème, dans l'ordre des 15 sujets ; « autre » en dernier.
    var parTheme = {};
    liste.forEach(function (e) {
      (parTheme[e.theme] = parTheme[e.theme] || []).push(e);
    });
    var ordre = SUJETS.map(function (x) { return x[0]; }).concat(['autre']);
    var libelle = {};
    SUJETS.forEach(function (x) { libelle[x[0]] = x[1]; });
    libelle.autre = 'Autres engagements marquants';

    ordre.forEach(function (theme) {
      var evs = parTheme[theme];
      if (!evs) return;
      evs.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      html += '<div class="engagement-theme"><h3>' + libelle[theme] + '</h3>';
      evs.forEach(function (e) {
        var st = STATUTS_ENGAGEMENT[e.statut] || STATUTS_ENGAGEMENT.pris;
        html += '<div class="engagement">';
        html += '<div class="engagement-entete"><span class="engagement-date">' + e.label + '</span>';
        html += '<span class="engagement-statut ' + st.cls + '">' + st.label + '</span></div>';
        html += '<p class="engagement-resume">' + e.resume + '</p>';
        if (e.chiffrage) html += '<p class="engagement-chiffrage">Chiffrage annoncé : ' + e.chiffrage + '</p>';
        if (e.divergence) {
          var anterieur = evs.filter(function (x) { return x.date === e.divergence.parRapportA; })[0];
          html += '<div class="engagement-divergence">';
          html += '<span class="engagement-divergence-tag">↪ ' + (NATURES_DIVERGENCE[e.divergence.nature] || 'Écart') + '</span> ';
          html += e.divergence.constat;
          if (anterieur) html += ' <span class="engagement-divergence-ref">(à comparer avec le ' + anterieur.label + ', ci-dessus)</span>';
          html += '</div>';
        }
        html += '<p class="engagement-source">' + e.contexte + ', ' +
          '<a href="' + e.source.url + '" target="_blank" rel="noopener noreferrer" class="source-verify-link">' + e.source.nom + '</a></p>';
        html += '</div>';
      });
      html += '</div>';
    });

    html += '</section>';
    return html;
  }

  // Positions sur les sujets qui comptent (10 thématiques V2 + nouveaux thèmes V5, ajoutés
  // au fil des recherches, un thème sans donnée pour un candidat est simplement omis)
  SUJETS = [
    ['pouvoir_achat', 'Pouvoir d\'achat / salaires'], ['retraites', 'Retraites'], ['securite', 'Sécurité / justice'],
    ['immigration', 'Immigration'], ['sante', 'Santé / hôpital'], ['ecologie', 'Écologie / énergie'],
    ['education', 'Éducation'], ['europe', 'Europe / international'], ['dette', 'Dette / fiscalité'],
    ['institutions', 'Institutions / démocratie'], ['laicite', 'Laïcité / religion dans l\'espace public'],
    ['agriculture', 'Agriculture / ruralité'], ['numerique', 'Numérique / intelligence artificielle'],
    ['logement', 'Logement'], ['defense', 'Défense / politique militaire']
  ];
  html += '<section class="fiche-section"><h2>Positions sur les sujets qui comptent</h2>';

  // État de publication du programme, et nombre de positions réellement sourcées.
  // Sans cela, une fiche très fournie face à une fiche vide se lit comme une
  // préférence éditoriale, alors qu'elle ne fait que refléter qui publie.
  var pos = c.positions_10_sujets || {};
  var nbTotal = 0, nbSrc = 0;
  SUJETS.forEach(function (s) { if (pos[s[0]]) { nbTotal++; if (pos[s[0]].source) nbSrc++; } });
  var pp = c.programme_publie;
  var LIB = { complet: 'Programme complet publié', partiel: 'Orientations partielles publiées', aucun: 'Aucun programme publié à ce jour' };
  html += '<div class="programme-etat programme-etat-' + (pp ? pp.niveau : 'inconnu') + '">';
  html += '<div class="programme-etat-tete">';
  html += '<span class="programme-etat-badge">' + (pp ? LIB[pp.niveau] : 'État du programme non encore vérifié') + '</span>';
  if (nbTotal) {
    html += '<span class="programme-etat-compte">' + (nbSrc === 0
      ? 'Aucune position sourcée sur ' + nbTotal
      : nbSrc + ' position' + (nbSrc > 1 ? 's' : '') + ' sourcée' + (nbSrc > 1 ? 's' : '') + ' sur ' + nbTotal) + '</span>';
  }
  html += '</div>';
  if (pp && pp.detail) html += '<p class="programme-etat-detail">' + pp.detail + '</p>';
  html += '<p class="programme-etat-note">Le niveau de détail d\'une fiche dépend de ce que le candidat a publié, pas de l\'intérêt que nous lui portons. Tant qu\'un programme n\'est pas publié, les positions reposent sur des déclarations datées, moins complètes par nature.</p>';
  if (pp && pp.url) {
    html += '<a href="' + pp.url + '" target="_blank" rel="noopener noreferrer" class="source-verify-link">Consulter le programme</a> ';
  }
  if (c.sources && c.sources.length) {
    html += '<a href="#fiche-sources" class="source-verify-link">Vérifier les sources de cette fiche</a>';
  }
  html += '</div>';

  html += '<div class="positions-grid">';
  SUJETS.forEach(function (s) {
    var r = resolveSujet(c, s[0]);
    if (!r) return;
    html += '<div class="position-card"><div class="label">' + s[1] + '</div>';
    if (r.direction === 'non documenté') {
      html += '<div class="stance stance-nodata">Pas d\'information à ce stade</div></div>';
      return;
    }
    if (r.direction) {
      html += '<div class="stance ' + (r.stanceCls || 'stance-nuance') + '">' + r.direction + '</div>';
    }
    html += '<div class="detail">' + r.synthese + '</div>';
    // Une source attachée à la position elle-même, plutôt qu'à la fiche entière :
    // le lecteur n'a plus à deviner lequel des liens de bas de page dit quoi.
    var src = c.positions_10_sujets && c.positions_10_sujets[s[0]] && c.positions_10_sujets[s[0]].source;
    if (src) {
      html += '<div class="position-source"><a href="' + src.url + '" target="_blank" rel="noopener noreferrer" class="source-verify-link">' + src.nom + '</a></div>';
    }
    html += '</div>';
  });
  html += '</div></section>';

  // Vérification des affirmations (fact-checking)
  html += '<section class="fiche-section"><h2>Vérification des affirmations</h2>';
  if (c.fact_checks && c.fact_checks.length) {
    html += '<div class="factcheck-list">' + c.fact_checks.map(function (f) {
      var sourceNames = f.sources && f.sources.length ? f.sources.map(function (s) { return s.nom; }).join(' / ') : '';
      var contexteFc = 'Vérification des affirmations, ' + c.nom + ', « ' + f.affirmation.slice(0, 90) + (f.affirmation.length > 90 ? '…' : '') + ' »';
      return '<div class="factcheck-card"><div class="detail" style="margin-bottom:0.5rem;">' + f.affirmation + '</div>' +
        '<span class="stance ' + verdictClass(f.verdict) + '">' + verdictLabel(f.verdict) + '</span>' +
        (sourceNames ? ' <span class="factcheck-source">Source : ' + sourceNames + (f.date ? ' · ' + f.date : '') + '</span>' : '') +
        '<br>' + renderSources(f.sources) +
        (window.renderSignalement ? window.renderSignalement(contexteFc) : '') +
        '</div>';
    }).join('') + '</div>';
  } else {
    html += '<p class="no-data">Pas de vérification disponible à ce stade.</p>';
  }
  if (c.fact_checks_note) {
    html += '<p class="no-data" style="margin-top:0.8rem;">' + c.fact_checks_note + '</p>';
  }
  html += '</section>';

  html += renderEngagements(c);

  // Soutiens politiques
  html += '<section class="fiche-section"><h2>Soutiens politiques</h2>';
  if (c.soutiens && c.soutiens.length) {
    html += '<ul class="soutiens-list">' + c.soutiens.map(function (s) {
      return '<li><span class="soutien-type soutien-' + (s.type && s.type.indexOf('officiel') === 0 ? 'officiel' : 'presume') + '">' +
        (s.type && s.type.indexOf('officiel') === 0 ? 'Officiel' : 'Présumé') + '</span>' +
        '<div><strong>' + s.nom + '</strong><div class="soutien-fonction">' + s.fonction + '</div></div></li>';
    }).join('') + '</ul>';
  } else {
    html += '<p class="no-data">Aucun soutien nommément identifié dans les sources consultées à ce stade.</p>';
  }
  if (c.soutiens_note) {
    html += '<p class="no-data" style="margin-top:0.8rem;">' + c.soutiens_note + '</p>';
  }
  html += '</section>';

  // Dynamique sondagière. Le titre et l'indicateur sont sur la même ligne : ils portent
  // la même information, les empiler gaspillait une hauteur de ligne pour rien.
  html += '<section class="fiche-section sondage-section">';
  if (window.isSilenceElectoral && window.isSilenceElectoral()) {
    html += '<div class="sondage-entete"><h2>Dynamique sondagière</h2></div>';
    html += '<p class="silence-note">🔇 ' + window.SILENCE_ELECTORAL_MESSAGE + '</p>';
  } else {
    var t = tendanceLabel(c.sondage.tendance);
    html += '<div class="sondage-entete"><h2>Dynamique sondagière</h2>';
    html += '<div class="tendance-box"><span class="tendance-arrow ' + t.cls + '">' + t.arrow + '</span>';
    html += '<span>' + c.sondage.label + ', <strong class="' + t.cls + '">' + t.label + '</strong></span>';
    if (DATA.derniere_maj_sondages) html += '<span class="sondage-maj">maj ' + DATA.derniere_maj_sondages + '</span>';
    html += '</div></div>';
    html += renderCourbeSondages(c);
  }
  html += '</section>';

  // Sources
  if (c.sources && c.sources.length) {
    html += '<section class="fiche-section" id="fiche-sources"><h2>Sources</h2><ul class="parcours-list">';
    html += c.sources.map(function (s) { return '<li><a href="' + s + '" target="_blank" rel="noopener noreferrer">' + s + '</a></li>'; }).join('');
    html += '</ul></section>';
  }

  html += '<p class="fiche-maj-note">Fiche mise à jour le ' + DATA.derniere_maj + '</p>';

  // Signalement d'erreur (générique, page entière)
  if (window.renderSignalement) {
    html += '<section class="fiche-section">' + window.renderSignalement('Fiche candidat, ' + c.nom) + '</section>';
  }

  root.innerHTML = html;
  if (window.initSignalementWidgets) window.initSignalementWidgets(root);
})();
