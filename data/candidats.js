/*
 * SOURCE DE DONNÉES UNIQUE DU SITE.
 * C'est le SEUL fichier à modifier pour mettre à jour un sondage, changer une tendance,
 * ajouter/retirer un candidat ou compléter une fiche. Voir README.md pour le mode d'emploi.
 *
 * Format JS (et non .json) volontairement : les navigateurs bloquent les requêtes fetch()/XHR
 * vers des fichiers locaux ouverts en file:// (CORS). En chargeant ces données via une simple
 * balise <script src="data/candidats.js">, le site fonctionne aussi bien sur GitHub Pages qu'en
 * ouvrant index.html directement depuis l'explorateur de fichiers (partage par email, clé USB, etc.).
 */
window.SITE_DATA = {
  derniere_maj: "31 décembre 2026",
  derniere_maj_sondages: "17/12/2026",
  ruptureSerie: { date: "2026-11-14", label: "14 nov.", texte: "Changement de référence le 14 novembre 2026. Depuis la mi-novembre, les instituts ne testent plus la liste de candidats sans David Lisnard que suivait le site : la référence devient l'hypothèse où Raphaël Glucksmann, Gabriel Attal, Édouard Philippe et David Lisnard sont tous candidats. Les relevés situés avant le trait vertical portent sur une autre liste de candidats et ne se comparent pas directement à ceux d'après : les évolutions sont donc calculées uniquement depuis ce changement." },

  alerte: {
    titre: "⚡ 16 décembre 2026",
    texte: "Marine Le Pen reste candidate, mais son sort judiciaire sera tranché avant le vote. Condamnée en appel le 7 juillet 2026 (45 mois d'inéligibilité dont 30 avec sursis), elle a formé un pourvoi. Le 16 décembre, la Cour de cassation a refusé de transmettre ses questions au Conseil constitutionnel : l'audience aura lieu le 4 mars 2027, et la décision est attendue environ un mois plus tard, avant le premier tour."
  },

  parrainages: {
    statut: "pas_encore_ouvert",
    message: "Attention à une confusion fréquente : les chiffres qui circulent aujourd'hui sont des promesses de parrainages, annoncées par les candidats eux-mêmes ou rapportées par la presse. Ce ne sont pas des parrainages déposés. La collecte officielle n'ouvre qu'au lendemain du décret qui convoque les électeurs, attendu fin janvier 2027, et se clôt le 5 mars, une semaine plus tôt que prévu ; d'ici là, une promesse peut être retirée sans que personne ne le sache. Ce site affichera le décompte officiel, seul comparable d'un candidat à l'autre, dès sa publication par le Conseil constitutionnel."
  },

  blocs: [
    { id: "exgauche",    label: "Extrême gauche",                                      couleur: "#dc2626", couleurTexte: "#ea7e7e" },
    { id: "gradicale",   label: "Gauche radicale",                                     couleur: "#ef4444", couleurTexte: "#f47a7a" },
    { id: "gprimaire",   label: "Gauche, Ex-Front populaire (candidatures autonomes)", couleur: "#f97316", couleurTexte: "#fa8737" },
    { id: "gps",         label: "Gauche, PS / Place publique / GRS",        couleur: "#ec4899", couleurTexte: "#f178b4" },
    { id: "ghors",       label: "Gauche, Hors primaire",                              couleur: "#eab308", couleurTexte: "#eab308" },
    { id: "centre",      label: "Bloc central",                                        couleur: "#3b82f6", couleurTexte: "#6ea3f8" },
    { id: "droite",      label: "Droite",                                              couleur: "#8b5cf6", couleurTexte: "#ae8df9" },
    { id: "exdroite",    label: "Extrême droite / Souverainisme",                      couleur: "#64748b", couleurTexte: "#9aa6b8" },
    { id: "inclassable", label: "Candidatures indépendantes",                          couleur: "#6b7280", couleurTexte: "#9fa4ad" }
  ],

  pressentis: [
    { nom: "L. Castets", sondage: "" },
    { nom: "F. Hollande", sondage: "" }
  ],

  sourcesSondages: "Toluna Harris Interactive pour M6, RTL et L'Express, notice déposée à la Commission des sondages. Terrain en ligne du 15 au 17 décembre 2026 auprès de 2 059 personnes inscrites sur les listes électorales, issues d'un échantillon de 2 388 personnes représentatif de la population française âgée de 18 ans et plus, selon la méthode des quotas. Marge d'erreur annoncée par l'institut de 1,4 à 2,9 points. Hypothèse de référence du site depuis le 14 novembre 2026 : Raphaël Glucksmann, Gabriel Attal, Édouard Philippe et David Lisnard tous candidats, la liste des autres candidats testés pouvant varier d'un institut à l'autre. Depuis son retrait le 13 décembre, Marine Tondelier n'est plus testée. Les relevés précédents viennent chacun d'un seul institut, et leurs scores font 100 % : OpinionWay pour CNews (14 et 15 décembre, 1 001 inscrits) et pour Les Echos et Radio Classique (8 et 9 décembre, 944 inscrits), Elabe pour BFMTV et La Tribune Dimanche (10 et 11 décembre, 1 420 inscrits), Ifop-Fiducial (14 au 16 décembre, 1 605 inscrits, 7 au 9 décembre, 1 884 inscrits, et 27 au 30 novembre, 1 694 inscrits, offre élargie ; 13 au 16 novembre, 1 690 inscrits, dans une liste sans Teddy Riner ni Dominique de Villepin), Ipsos bva-CESI et Toluna Harris Interactive (début décembre), Cluster17 pour Politico (24 au 26 novembre, 1 534 inscrits). Le sondage Odoxa du 8 décembre n'est pas repris dans la série, car il ne teste pas Gabriel Attal. Le sondage YouGov du 9 au 15 décembre figure dans la frise mais pas dans la série : ses scores publiés, arrondis à l'unité, font 101 %. Natacha Polony garde l'ordre de grandeur mesuré par Elabe les 10 et 11 décembre ; François Asselineau est repris de l'enquête de Cluster17 pour Politico (24 au 26 novembre, 1,5 %). Les candidats qu'aucun institut n'a testés depuis septembre portent la mention « non testé ».",

  // Frise chronologique de la campagne. `candidatSlug` sert à colorer le point selon le bloc
  // politique (et à créer un lien si le candidat a une fiche) ; laisser null pour un événement
  // institutionnel ne concernant pas un candidat précis.
  //
  // `categorie` alimente le filtre de la frise. Quatre valeurs possibles :
  //   candidature  , entrées et sorties de course, désignations par un parti
  //   justice      , décisions judiciaires affectant une candidature
  //   institutionnel : échéances officielles, règles du scrutin, primaires
  //   campagne     , meetings, universités d'été, soutiens, prises de position
  timelineCategories: [
    { id: "candidature",    label: "Candidatures",          court: "Candidature" },
    { id: "justice",        label: "Justice",               court: "Justice" },
    { id: "institutionnel", label: "Échéances officielles", court: "Échéance" },
    { id: "campagne",       label: "Vie de campagne",       court: "Campagne" }
  ],

  timeline: [
    { date: "2023-09", dateLabel: "Septembre 2023", titre: "Marine Le Pen annonce son intention d'être candidate (TF1)", candidatSlug: "marine-le-pen", categorie: "candidature", future: false },
    { date: "2024-09", dateLabel: "Septembre 2024", titre: "Édouard Philippe annonce son intention d'être candidat", candidatSlug: "edouard-philippe", categorie: "candidature", future: false },
    { date: "2025-03-31", dateLabel: "31 mars 2025", titre: "Marine Le Pen condamnée en première instance (inéligibilité)", candidatSlug: "marine-le-pen", categorie: "justice", future: false },
    { date: "2025-10", dateLabel: "Octobre 2025", titre: "Marine Tondelier annonce son intention d'être candidate", candidatSlug: "marine-tondelier", categorie: "candidature", future: false },
    { date: "2025-11-15", dateLabel: "15 novembre 2025", titre: "Lancement de l'initiative de primaire unitaire de la gauche (Tondelier, Ruffin, Autain)", candidatSlug: null, categorie: "institutionnel", future: false },
    { date: "2025-11-25", dateLabel: "25 novembre 2025", titre: "Delphine Batho annonce sa candidature", candidatSlug: "delphine-batho", categorie: "candidature", future: false },
    { date: "2025-12-08", dateLabel: "8 décembre 2025", titre: "Nathalie Arthaud annonce sa candidature (congrès de Lutte Ouvrière)", candidatSlug: "nathalie-arthaud", categorie: "candidature", future: false },
    { date: "2025-12-08", dateLabel: "8 décembre 2025", titre: "Marine Tondelier désignée candidate des Écologistes pour la primaire de la gauche (86% des voix)", candidatSlug: "marine-tondelier", categorie: "candidature", future: false },
    { date: "2026-01", dateLabel: "Janvier-février 2026", titre: "François Ruffin et Jérôme Guedj se déclarent candidats", candidatSlug: "francois-ruffin", categorie: "candidature", future: false },
    { date: "2026-03", dateLabel: "Mars 2026", titre: "Bruno Retailleau annonce sa candidature à l'investiture des Républicains", candidatSlug: "bruno-retailleau", categorie: "candidature", future: false },
    { date: "2026-03", dateLabel: "Mars 2026", titre: "Florian Philippot, François Asselineau, Nicolas Dupont-Aignan et David Lisnard confirment leur candidature", candidatSlug: "nicolas-dupont-aignan", categorie: "candidature", future: false },
    { date: "2026-04-19", dateLabel: "19 avril 2026", titre: "Bruno Retailleau désigné candidat officiel des Républicains (73,8% des voix des adhérents)", candidatSlug: "bruno-retailleau", categorie: "candidature", future: false },
    { date: "2026-05-03", dateLabel: "3 mai 2026", titre: "Jean-Luc Mélenchon confirme sa candidature (4e candidature)", candidatSlug: "jean-luc-melenchon", categorie: "candidature", future: false },
    { date: "2026-05-22", dateLabel: "22 mai 2026", titre: "Gabriel Attal officialise sa candidature", candidatSlug: "gabriel-attal", categorie: "candidature", future: false },
    { date: "2026-06", dateLabel: "Juin 2026", titre: "Karim Bouamrane et Philippe Brun se déclarent candidats", candidatSlug: null, categorie: "candidature", future: false },
    { date: "2026-07-05", dateLabel: "5 juillet 2026", titre: "Meeting de lancement de campagne d'Édouard Philippe (Adidas Arena)", candidatSlug: "edouard-philippe", categorie: "campagne", future: false },
    { date: "2026-07-07", dateLabel: "7 juillet 2026", titre: "Verdict en appel de Marine Le Pen, éligible, pourvoi en cassation suspensif", candidatSlug: "marine-le-pen", categorie: "justice", future: false },
    { date: "2026-07-09", dateLabel: "9 juillet 2026", titre: "Le PS vote pour ne pas rejoindre la primaire unitaire de la gauche et organise sa propre primaire fermée réservée aux militants", candidatSlug: null, categorie: "institutionnel", future: false },
    { date: "2026-07-10", dateLabel: "10 juillet 2026", titre: "Ségolène Royal annonce sa candidature à la primaire interne du PS", candidatSlug: "segolene-royal", categorie: "candidature", future: false },
    { date: "2026-07-11", dateLabel: "11 juillet 2026", titre: "Clémentine Autain retire sa candidature, actant l'échec de la primaire unitaire de la gauche", candidatSlug: "clementine-autain", categorie: "candidature", future: false },
    { date: "2026-08-02", dateLabel: "2 août 2026", titre: "Gabriel Attal propose une réforme constitutionnelle contre la « vétocratie » (délais imposés à l'administration, pouvoirs élargis des maires)", candidatSlug: "gabriel-attal", categorie: "campagne", future: false },
    { date: "2026-08-09", dateLabel: "9 août 2026", titre: "François Bayrou propose une primaire « du PS aux gaullistes » pour éviter un duel Le Pen/Mélenchon, proposition aussitôt rejetée par le PS et critiquée à l'unanimité", candidatSlug: null, categorie: "campagne", future: false },
    { date: "2026-08-17", dateLabel: "17 août 2026", titre: "Gérald Darmanin officialise son soutien à Édouard Philippe", candidatSlug: "edouard-philippe", categorie: "campagne", future: false },
    { date: "2026-08-19", dateLabel: "19 août 2026", titre: "Francis Lalanne officialise sa candidature, soutenu par Dieudonné", candidatSlug: "francis-lalanne", categorie: "candidature", future: false },
    { date: "2026-08-20", dateLabel: "20-22 août 2026", titre: "Journées d'été des Écologistes à Grenoble : Marine Tondelier maintient sa candidature autonome tout en appelant à l'union (« personne n'aura raison seul »)", candidatSlug: "marine-tondelier", categorie: "campagne", future: false },
    { date: "2026-08-20", dateLabel: "20-23 août 2026", titre: "Universités d'été de La France Insoumise à Châteauneuf-sur-Isère (~6 000 militants)", candidatSlug: "jean-luc-melenchon", categorie: "campagne", future: false },
    { date: "2026-08-23", dateLabel: "23 août 2026", titre: "Jean-Luc Mélenchon promet de censurer le gouvernement Lecornu sur le budget 2027", candidatSlug: "jean-luc-melenchon", categorie: "campagne", future: false },
    { date: "2026-07-13", dateLabel: "13 juillet 2026", titre: "Les Écologistes publient « Pour une prospérité écologique », programme présidentiel porté par Marine Tondelier : 557 mesures issues d'une consultation citoyenne de près de 50 000 contributions, qui ont conduit à modifier 87 % des propositions. C'est le premier programme complet publié de la campagne", candidatSlug: "marine-tondelier", source: { nom: "Les Écologistes, programme officiel", url: "https://marinetondelier.fr/programme-2027" }, categorie: "campagne", future: false, majeur: true },
    { date: "2026-08-18", dateLabel: "18 août 2026", titre: "Le parquet de Paris ouvre une enquête sur des soupçons d'ingérence russe visant Gabriel Attal et Édouard Philippe (deepfakes et fausses unes de presse), l'agence Viginum l'attribue avec un haut degré de confiance au réseau prorusse Matriochka", candidatSlug: "gabriel-attal", categorie: "justice", future: false },
    { date: "2026-08-23", dateLabel: "23 août 2026", titre: "Édouard Philippe appelle à un rassemblement de la droite et du centre « entre novembre et février », Gabriel Attal préférant attendre le début 2027", candidatSlug: "edouard-philippe", categorie: "campagne", future: false },
    { date: "2026-08-23", dateLabel: "23 août 2026", titre: "Raphaël Glucksmann officialise sa candidature au 20h de TF1 et annonce qu'il passera par la primaire commune PS / Place publique", candidatSlug: "raphael-glucksmann", categorie: "candidature", future: false },
    { date: "2026-08-25", dateLabel: "25 août 2026", titre: "Le conseil national du PS ratifie l'accord de primaire commune avec Place publique et la GRS (159 pour, 32 contre, 21 abstentions)", candidatSlug: null, categorie: "institutionnel", future: false },
    { date: "2026-08-30", dateLabel: "30 août 2026", titre: "Olivier Faure, premier secrétaire du PS, annonce sa candidature à la primaire au 20h de TF1", candidatSlug: "olivier-faure", categorie: "candidature", future: false },
    { date: "2026-08-26", dateLabel: "26 août 2026", titre: "Karim Bouamrane refuse de participer à la primaire PS / Place publique, qu'il juge fermée, et maintient une candidature autonome en visant les 500 parrainages", candidatSlug: "karim-bouamrane", categorie: "candidature", future: false },
    { date: "2026-08-27", dateLabel: "27 août 2026", titre: "Premier débat de la campagne : sept candidats (Attal, Glucksmann, Le Pen, Mélenchon, Philippe, Retailleau, Tondelier) confrontés aux chefs d'entreprise pendant trois heures à Roland-Garros, à l'invitation du Medef et en direct sur LCI", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/dette-publique-retraites-reindustrialisation-ce-qu-il-faut-retenir-du-premier-debat-des-principaux-candidats-a-la-presidentielle_8165342.html" }, categorie: "campagne", future: false, majeur: true },
    { date: "2026-08-27", dateLabel: "27 août 2026", titre: "Bruno Retailleau structure sa campagne pour la rentrée : le préfet Franck Robine devient directeur de campagne et le programme est resserré autour du pouvoir d'achat", candidatSlug: "bruno-retailleau", categorie: "campagne", future: false },
    { date: "2026-08-31", dateLabel: "31 août 2026", titre: "Séminaire de rentrée du gouvernement Lecornu consacré au budget 2027, sous menace de censure, LFI l'a annoncée, le RN ne l'exclut pas ; le projet de loi de finances est attendu fin septembre", candidatSlug: null, categorie: "institutionnel", future: false },
    { date: "2026-09-02", dateLabel: "2 septembre 2026", titre: "David Lisnard annonce à l'AFP avoir réuni 500 promesses de parrainages, qu'il devra faire confirmer officiellement en février 2027", candidatSlug: "david-lisnard", source: { nom: "Epoch Times", url: "https://www.epochtimes.fr/presidentielle-david-lisnard-affiche-500-promesses-de-parrainages-et-vise-plus-de-notoriete-3339118.html" }, categorie: "campagne", future: false },
    { date: "2026-09-02", dateLabel: "2 septembre 2026", titre: "Louis Aliot affirme sur BFMTV que le RN dispose de plus de 400 promesses de parrainages pour Marine Le Pen, tout en jugeant le système « très imparfait »", candidatSlug: "marine-le-pen", source: { nom: "BFMTV", url: "https://www.shango.media/bfm-tv-presidentielle-2027-louis-aliot-affirme-que-le-rn-a-deja-plus-de-400-parrainages-delus-mais-deplore-un-systeme-tres-imparfait-11798914" }, categorie: "campagne", future: false },
    { date: "2026-09-02", dateLabel: "2 septembre 2026", titre: "Selon franceinfo, Jean-Luc Mélenchon ne réunit qu'un peu plus de 200 promesses de parrainages, LFI ne comptant qu'environ 200 élus habilités à parrainer", candidatSlug: "jean-luc-melenchon", source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/melenchon/info-franceinfo-jean-luc-melenchon-n-a-recueilli-pour-l-instant-qu-un-peu-plus-de-200-promesses-de-parrainages-en-vue-de-la-presidentielle-loin-des-500-necessaires_8172731.html" }, categorie: "campagne", future: false },
    { date: "2026-09-03", dateLabel: "3 septembre 2026", titre: "Fabien Verdier, ancien maire de Châteaudun, se porte candidat à la primaire pour défendre « la justice territoriale » et la France des sous-préfectures", candidatSlug: "fabien-verdier", source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/l-ancien-maire-de-chateaudun-fabien-verdier-candidat-a-la-primaire-de-la-gauche-pour-porter-la-voix-des-sous-prefectures_8176064.html" }, categorie: "candidature", future: false },
    { date: "2026-09-03", dateLabel: "3 septembre 2026", titre: "Gabriel Attal présente une équipe de campagne sans poids lourds, cinq porte-parole peu connus et un trio de direction, en assumant de ne pas rechercher le soutien de ceux qui ont déjà exercé le pouvoir", candidatSlug: "gabriel-attal", source: { nom: "LCP", url: "https://lcp.fr/actualites/presidentielle-gabriel-attal-presente-son-equipe-de-campagne-et-promet-de-ne-pas-faire" }, categorie: "campagne", future: false },
    { date: "2026-09-04", dateLabel: "4 septembre 2026", titre: "Emmanuel Maurel (Gauche républicaine et socialiste) devient le septième candidat déclaré à la primaire PS / Place publique / GRS", candidatSlug: "emmanuel-maurel", source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/ps/primaire-socialiste/le-depute-emmanuel-maurel-annonce-sa-candidature-a-la-primaire-socialiste-pour-l-election-presidentielle_8176532.html" }, categorie: "candidature", future: false },
    { date: "2026-09-01", dateLabel: "1er-15 septembre 2026", titre: "Dépôt des candidatures à la primaire PS / Place publique", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/ps/candidats-dates-cout-cinq-questions-sur-la-primaire-du-parti-socialiste-en-vue-de-la-presidentielle-de-2027_8133077.html" }, categorie: "institutionnel", future: false },
    { date: "2026-08-27", dateLabel: "27 août 2026", titre: "Xavier Bertrand annonce aux universités d'été du Medef qu'il sera candidat, en dehors des Républicains et sans passer par une primaire", candidatSlug: "xavier-bertrand", source: { nom: "CNews", url: "https://www.cnews.fr/france/2026-08-27/presidentielle-2027-xavier-bertrand-annonce-quil-sera-candidat-1910093" }, categorie: "candidature", future: false },
    { date: "2026-09-06", dateLabel: "6 septembre 2026", titre: "Fabien Roussel est désigné candidat du PCF par 72 % des adhérents consultés, et officialise sa candidature au 20h de TF1", candidatSlug: "fabien-roussel", source: { nom: "France 24", url: "https://www.france24.com/fr/france/20260906-pr%C3%A9sidentielle-2027-fabien-roussel-officialise-sa-candidature-avec-le-pcf" }, categorie: "candidature", future: false },
    { date: "2026-09-09", dateLabel: "9 septembre 2026", titre: "Lydie Massard, porte-parole de l'Union démocratique bretonne, retire sa candidature : la primaire unitaire de la gauche à laquelle elle se présentait a été abandonnée au profit d'une primaire du PS et de Place publique", candidatSlug: "lydie-massard", source: { nom: "Le Télégramme", url: "https://www.letelegramme.fr/morbihan/pontivy-56300/le-ps-et-place-publique-lont-enterree-la-cantiniere-pontivyenne-lydie-massard-se-retire-de-la-primaire-de-la-gauche-pour-la-presidentielle-2027-7114497.php" }, categorie: "candidature", future: false },
    { date: "2026-09-15", dateLabel: "15 septembre 2026", titre: "Clôture des parrainages de la primaire PS : cinq candidats sur sept réunissent les soutiens d'élus requis, Fabien Verdier échoue à les obtenir", candidatSlug: null, source: { nom: "Wikipédia, primaire socialiste 2026", url: "https://fr.wikipedia.org/wiki/Primaire_pr%C3%A9sidentielle_socialiste_fran%C3%A7aise_de_2026" }, categorie: "institutionnel", future: false },
    { date: "2026-09-16", dateLabel: "16 septembre 2026", titre: "Philippe Brun est suspendu du PS à titre conservatoire après des accusations de violences et écarté de la primaire, alors qu'il avait réuni ses parrainages", candidatSlug: "philippe-brun", source: { nom: "France 24", url: "https://www.france24.com/fr/france/20260916-philippe-brun-suspendu-du-ps-et-%C3%A9cart%C3%A9-de-la-primaire-pour-des-accusations-de-violence" }, categorie: "candidature", future: false },
    { date: "2026-09-17", dateLabel: "17 septembre 2026", titre: "Éric Zemmour déclare sur BFMTV être candidat à la présidence de la République, une déclaration formelle restant annoncée pour l'automne", candidatSlug: "eric-zemmour", source: { nom: "L'Avenir", url: "https://www.lavenir.net/actu/monde/2026/09/18/zemmour-confirme-quil-sera-candidat-a-lelection-presidentielle-en-france-et-durcit-encore-son-discours-sur-limmigration-5OFMOVM6CVCDFHY4B3GI5QID3Q/" }, categorie: "candidature", future: false },
    { date: "2026-09-18", dateLabel: "18 septembre 2026", titre: "Début du mouvement lycéen au lycée Saint-Exupéry de Créteil, à la suite d'une grève des enseignants sur le manque de postes", candidatSlug: null, source: { nom: "Wikipédia, mouvement lycéen 2026", url: "https://fr.wikipedia.org/wiki/Mouvement_et_blocus_lyc%C3%A9en_et_%C3%A9tudiant_de_2026_en_France" }, categorie: "campagne", future: false },
    { date: "2026-09-19", dateLabel: "19 septembre 2026", titre: "Nicolas Dupont-Aignan officialise sa candidature dans un entretien au Journal du dimanche", candidatSlug: "nicolas-dupont-aignan", categorie: "candidature", future: false },
    { date: "2026-09-23", dateLabel: "23 septembre 2026", titre: "Le référé de Philippe Brun pour être réintégré est rejeté : le tribunal juge le bureau national du PS compétent pour prononcer sa suspension", candidatSlug: "philippe-brun", source: { nom: "Wikipédia, primaire socialiste 2026", url: "https://fr.wikipedia.org/wiki/Primaire_pr%C3%A9sidentielle_socialiste_fran%C3%A7aise_de_2026" }, categorie: "justice", future: false },
    { date: "2026-09-23", dateLabel: "23 septembre 2026", titre: "Premier des trois débats télévisés de la primaire PS / Place publique", candidatSlug: null, source: { nom: "Wikipédia, primaire socialiste 2026", url: "https://fr.wikipedia.org/wiki/Primaire_pr%C3%A9sidentielle_socialiste_fran%C3%A7aise_de_2026" }, categorie: "campagne", future: false },
    { date: "2026-09-24", dateLabel: "24 septembre 2026", titre: "Olivier Becht, député du Haut-Rhin et ancien ministre délégué chargé du Commerce extérieur, annonce sa candidature dans Paris Match, sans étiquette", candidatSlug: "olivier-becht", source: { nom: "CNews", url: "https://www.cnews.fr/france/2026-09-24/presidentielle-2027-camarade-de-promo-demmanuel-macron-lena-lancien-ministre" }, categorie: "candidature", future: false },
    { date: "2026-09-29", dateLabel: "29 septembre 2026", titre: "Journée de mobilisation de la fonction publique pour les salaires ; 338 établissements scolaires perturbés et 45 bloqués selon le ministère", candidatSlug: null, source: { nom: "Wikipédia, mouvement lycéen 2026", url: "https://fr.wikipedia.org/wiki/Mouvement_et_blocus_lyc%C3%A9en_et_%C3%A9tudiant_de_2026_en_France" }, categorie: "campagne", future: false },
    { date: "2026-10-01", dateLabel: "1er octobre 2026", titre: "Acte 2 du mouvement lycéen : plus de 900 actions et blocages recensés, le mouvement gagne les universités", candidatSlug: null, source: { nom: "Wikipédia, mouvement lycéen 2026", url: "https://fr.wikipedia.org/wiki/Mouvement_et_blocus_lyc%C3%A9en_et_%C3%A9tudiant_de_2026_en_France" }, categorie: "campagne", future: false },
    { date: "2026-10-01", dateLabel: "1er octobre 2026", titre: "Deuxième débat de la primaire PS / Place publique, suivi par 1,8 million de téléspectateurs", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/ps/primaire-a-gauche/votants-dates-les-chiffres-de-la-primaire-ps-place-publique-une-semaine-avant-le-premier-tour_8220427.html" }, categorie: "campagne", future: false },
    { date: "2026-10-02", dateLabel: "2 octobre 2026", titre: "Mira Markovic, cofondatrice du Parti animaliste, est désignée candidate du mouvement", candidatSlug: "mira-markovic", source: { nom: "Parti animaliste", url: "https://parti-animaliste.fr/news/communique-de-presse/mira-markovic-representera-le-parti-animaliste-a-la-presidentielle" }, categorie: "candidature", future: false },
    { date: "2026-10-03", dateLabel: "3 octobre 2026", titre: "Le PS juge le budget 2027 « pas acceptable » et maintient sa menace de censure ; le RN ne s'interdit rien, Marine Le Pen conditionnant son vote à l'usage du 49.3", candidatSlug: null, categorie: "institutionnel", future: false },
    { date: "2026-10-06", dateLabel: "6 octobre 2026", titre: "Acte 3 du mouvement lycéen et étudiant : 256 000 manifestants selon le ministère de l'Intérieur, jusqu'à 450 000 selon les organisateurs", candidatSlug: null, source: { nom: "Wikipédia, mouvement lycéen 2026", url: "https://fr.wikipedia.org/wiki/Mouvement_et_blocus_lyc%C3%A9en_et_%C3%A9tudiant_de_2026_en_France" }, categorie: "campagne", future: false },
    { date: "2026-10-09", dateLabel: "9 octobre 2026", titre: "Ouverture du 1er tour de la primaire PS / Place publique / GRS : la plateforme de vote en ligne est visée par une cyberattaque par déni de service dès 8 h. Le scrutin se poursuit, l'intégrité des votes n'est pas compromise, l'ANSSI est saisie", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/la-plateforme-de-vote-pour-la-primaire-socialiste-victime-d-une-cyberattaque-depuis-son-ouverture-annonce-la-commission-d-organisation_8229811.html" }, categorie: "institutionnel", future: false },
    { date: "2026-10-09", dateLabel: "9 au 11 octobre 2026", titre: "Primaire commune Parti socialiste / Place publique / GRS, vote en ligne prolongé jusqu'au dimanche 11 octobre après la cyberattaque, et tranché dès le premier tour : le second tour prévu les 16-17 octobre n'a pas lieu", candidatSlug: null, source: { nom: "Wikipédia, primaire socialiste 2026", url: "https://fr.wikipedia.org/wiki/Primaire_pr%C3%A9sidentielle_socialiste_fran%C3%A7aise_de_2026" }, categorie: "institutionnel", future: false },
    { date: "2026-09-28", dateLabel: "28 septembre 2026", titre: "Jean-Luc Mélenchon accuse le gouvernement d'ordonner une répression du mouvement lycéen et lui prête un « arrière-goût raciste » ; Sébastien Lecornu y voit une insulte et dénonce une surenchère irresponsable des élus insoumis", candidatSlug: "jean-luc-melenchon", source: { nom: "Le JDD", url: "https://www.lejdd.fr/politique/blocage-des-lycees-melenchon-accuse-le-gouvernement-de-repression-a-larriere-gout-raciste-184647" }, categorie: "campagne", future: false },
    { date: "2026-10-01", dateLabel: "1er octobre 2026", titre: "Trois candidats à la présidentielle mettent en cause LFI dans le blocage des lycées : Bruno Retailleau demande d'étudier son interdiction, Marine Le Pen réclame le rétablissement de l'ordre, Gabriel Attal dit comprendre les lycéens mais accuse le mouvement insoumis", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/societe/education/blocage-des-lycees/bruno-retailleau-marine-le-pen-gabriel-attal-plusieurs-candidats-a-la-presidentielle-attaquent-la-france-insoumise-sur-sa-responsabilite-dans-le-blocage-des-lycees_8218180.html" }, categorie: "campagne", future: false },
    { date: "2026-10-02", dateLabel: "début octobre 2026", titre: "Des propos vulgaires de Raphaël Glucksmann visant Jean-Luc Mélenchon et Marine Le Pen, tenus le 17 septembre en réunion interne, sont rendus publics et provoquent une polémique à quelques jours du vote", candidatSlug: "raphael-glucksmann", source: { nom: "Europe 1", url: "https://www.europe1.fr/politique/on-leur-pisse-dessus-les-propos-prives-de-raphael-glucksmann-qui-font-polemique-1120982" }, categorie: "campagne", future: false },
    { date: "2026-10-04", dateLabel: "4 octobre 2026", titre: "Troisième et dernier débat télévisé de la primaire PS / Place publique", candidatSlug: null, source: { nom: "Wikipédia, primaire socialiste 2026", url: "https://fr.wikipedia.org/wiki/Primaire_pr%C3%A9sidentielle_socialiste_fran%C3%A7aise_de_2026" }, categorie: "campagne", future: false },
    { date: "2026-10-10", dateLabel: "10 octobre 2026", titre: "Le parquet de Paris ouvre une enquête préliminaire sur la cyberattaque visant la primaire ; le vote est prolongé jusqu'au dimanche 18 h en accord avec les candidats", candidatSlug: null, source: { nom: "Wikipédia, primaire socialiste 2026", url: "https://fr.wikipedia.org/wiki/Primaire_pr%C3%A9sidentielle_socialiste_fran%C3%A7aise_de_2026" }, categorie: "justice", future: false },
    { date: "2026-10-11", dateLabel: "11 octobre 2026", titre: "Raphaël Glucksmann remporte la primaire dès le premier tour avec 79 613 voix sur 120 307 suffrages exprimés, soit 66,17 %, devant Olivier Faure (14,48 %), Ségolène Royal (7,62 %), Emmanuel Maurel (5,92 %) et Jérôme Guedj (5,83 %). Il devient le candidat commun du PS, de Place publique et de la GRS", candidatSlug: "raphael-glucksmann", source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261011-rapha%C3%ABl-glucksmann-officiellement-candidat-un-cap-clair-et-des-zones-d-ombre" }, categorie: "institutionnel", future: false, majeur: true },
    { date: "2026-10-11", dateLabel: "11 octobre 2026", titre: "Dans son discours de victoire, Raphaël Glucksmann se présente comme le candidat de la rupture avec l'hégémonie de Jean-Luc Mélenchon sur la gauche et exclut tout accord avec La France insoumise", candidatSlug: "raphael-glucksmann", source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261011-rapha%C3%ABl-glucksmann-officiellement-candidat-un-cap-clair-et-des-zones-d-ombre" }, categorie: "campagne", future: false },
    { date: "2026-10-11", dateLabel: "11 octobre 2026", titre: "Marine Tondelier regrette que le vainqueur de la primaire fasse « le choix du repli » et appelle à refuser le clanisme et les gauches irréconciliables ; les Écologistes restent partagés entre candidature autonome et alliance", candidatSlug: "marine-tondelier", source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261011-rapha%C3%ABl-glucksmann-officiellement-candidat-un-cap-clair-et-des-zones-d-ombre" }, categorie: "campagne", future: false },
    { date: "2026-10-11", dateLabel: "11 octobre 2026", titre: "Jean-Luc Mélenchon réunit plus de 10 000 personnes à Clermont-Ferrand le jour même du scrutin, sans réagir au résultat dans la soirée ; Fabien Roussel ne réagit pas davantage", candidatSlug: "jean-luc-melenchon", source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261011-rapha%C3%ABl-glucksmann-officiellement-candidat-un-cap-clair-et-des-zones-d-ombre" }, categorie: "campagne", future: false },
    { date: "2026-10-12", dateLabel: "12 octobre 2026", titre: "La faible participation à la primaire, 120 307 suffrages exprimés contre plus de 2 millions à celle de 2017 et près de 3 millions en 2011, nourrit les interrogations sur la portée de la désignation", candidatSlug: null, source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261011-rapha%C3%ABl-glucksmann-officiellement-candidat-un-cap-clair-et-des-zones-d-ombre" }, categorie: "institutionnel", future: false },
    { date: "2026-10-12", dateLabel: "12 octobre 2026", titre: "Baromètre Toluna Harris Interactive pour M6 et RTL : Le Pen 35 %, Mélenchon 18 %, Philippe 13 %, Glucksmann 10 %. Trois évolutions deviennent statistiquement établies depuis juin, la hausse de Mélenchon, les baisses de Philippe et d'Attal. Terrain du 5 au 8 octobre, antérieur à la primaire", candidatSlug: null, source: { nom: "Toluna Harris Interactive", url: "https://tolunacorporate.com/wp-content/uploads/2026/10/Rapport-Toluna-Barometre-Presidentielle-2027-Vague-7-M6-RTL-12-octobre-2026.pdf" }, categorie: "campagne", future: false },
    { date: "2026-10-15", dateLabel: "15 octobre 2026", titre: "Les avocats de Marine Le Pen et des autres condamnés déposent leurs mémoires devant la Cour de cassation, dernière étape avant l'examen des treize pourvois formés contre l'arrêt d'appel du 7 juillet", candidatSlug: "marine-le-pen", source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/front-national/affaire-des-assistants-fn-au-parlement-europeen/les-avocats-de-marine-le-pen-ont-jusqu-au-15-octobre-pour-justifier-le-pourvoi-dans-l-affaire-des-assistants-d-eurodeputes-fn_8177831.html" }, categorie: "justice", future: false },
    { date: "2026-10-08", dateLabel: "8 octobre 2026", titre: "Gilles Platret, maire divers droite de Chalon-sur-Saône et ancien vice-président des Républicains, s'engage « résolument vers 2027 » devant plusieurs centaines de personnes, sans prononcer le mot de candidat", candidatSlug: "gilles-platret", source: { nom: "France 3 Bourgogne-Franche-Comté", url: "https://france3-regions.franceinfo.fr/bourgogne-franche-comte/saone-et-loire/chalon-sur-saone/gilles-platret-le-maire-de-chalon-sur-saone-se-declare-candidat-a-l-election-presidentielle-je-m-engage-resolument-vers-2027-3430416.html" }, categorie: "candidature", future: false },
    { date: "2026-10-13", dateLabel: "13 octobre 2026", titre: "Acte 5 du mouvement lycéen et étudiant : 161 500 manifestants selon le ministère de l'Intérieur, 480 000 selon l'intersyndicale des organisations lycéennes et étudiantes. Le ministère de l'Éducation juge le mouvement en recul, avec 94,2 % des lycées ouverts", candidatSlug: null, source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261013-en-direct-france-manifestations-lyceens-acte-v-mouvement" }, categorie: "campagne", future: false },
    { date: "2026-10-13", dateLabel: "13 octobre 2026", titre: "L'Assemblée nationale entame en séance publique l'examen de la première partie du projet de loi de finances pour 2027, dernier budget avant la présidentielle", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/parlement-francais/assemblee-nationale/les-dates-cles-du-calendrier-parlementaire-pour-le-projet-de-loi-de-finance-2027_8159534.html" }, categorie: "institutionnel", future: false },
    { date: "2026-10-14", dateLabel: "14 octobre 2026", titre: "L'essayiste et journaliste Natacha Polony annonce sa candidature sur France Inter, sous le slogan « Nous sommes la France », en disant ne pas pouvoir « continuer à regarder mon pays s'effondrer »", candidatSlug: "natacha-polony", source: { nom: "LCP", url: "https://lcp.fr/actualites/natacha-polony-annonce-sa-candidature-a-l-election-presidentielle-443808" }, categorie: "candidature", future: false },
    { date: "2026-10-14", dateLabel: "14 octobre 2026", titre: "Marine Le Pen réclame la démission de Richard Ferrand de la présidence du Conseil constitutionnel, après que celui-ci a estimé dans un podcast que la Constitution ne peut être révisée par l'article 11, mais seulement par l'article 89. Elle lui reproche de s'être prononcé sur une question dont le Conseil n'est pas saisi. Le Conseil n'a rendu aucune décision à ce stade", candidatSlug: "marine-le-pen", source: { nom: "L'Express, via Orange Actualités", url: "https://actu.orange.fr/france/richard-ferrand-rejette-une-proposition-de-marine-le-pen-elle-appelle-a-sa-demission-de-la-presidence-du-conseil-constitutionnel-l-express-via-6medias-CNT000002sQZcM.html" }, categorie: "campagne", future: false },
    { date: "2026-10-17", dateLabel: "17 octobre 2026", titre: "Mobilisation nationale contre la vie chère, réunissant lycéens, anciens gilets jaunes, militants du climat et syndicats : 550 000 manifestants selon le ministère de l'Intérieur, 800 000 selon les organisateurs. La journée est marquée par des pillages et des dégradations dans plusieurs villes", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/emmanuel-macron/video-nous-ressentons-tous-ce-soir-de-la-colere-de-la-honte-revivez-l-allocution-d-emmanuel-macron-apres-les-violences-en-marge-de-la-mobilisation-du-17-octobre_8243179.html" }, categorie: "campagne", future: false, majeur: true },
    { date: "2026-10-18", dateLabel: "18 octobre 2026", titre: "Allocution télévisée d'Emmanuel Macron : il dit la « colère » et la « honte », attribue les violences à des « factieux issus de groupuscules d'ultragauche, rejoints par de nombreux délinquants » tout en distinguant les manifestants de leurs auteurs, promet des sanctions et « toute la transparence » sur le maintien de l'ordre, et annonce que les prochaines manifestations pourront être encadrées ou interdites par les préfets en lien avec les mairies", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/emmanuel-macron/video-nous-ressentons-tous-ce-soir-de-la-colere-de-la-honte-revivez-l-allocution-d-emmanuel-macron-apres-les-violences-en-marge-de-la-mobilisation-du-17-octobre_8243179.html" }, categorie: "campagne", future: false, majeur: true },
    { date: "2026-10-19", dateLabel: "19 octobre 2026", titre: "Les candidats se divisent sur la réponse à apporter : Raphaël Glucksmann et Édouard Philippe réclament une fermeté immédiate face aux violences, Marine Tondelier et Jean-Luc Mélenchon jugent que l'apaisement passe d'abord par des réponses sociales, Marine Le Pen dénonce un pouvoir « à bout de souffle ». Les violences se poursuivent après l'allocution", candidatSlug: null, source: { nom: "Euronews", url: "https://fr.euronews.com/2026/10/19/manifestations-du-17-octobre-les-candidats-a-la-presidentielle-critiquent-la-gestion-de-le" }, categorie: "campagne", future: false, majeur: true },
    { date: "2026-10-19", dateLabel: "mi-octobre 2026", titre: "Les Écologistes renvoient à un référendum interne la décision de maintenir ou non la candidature autonome de Marine Tondelier. La motion de la direction est adoptée à 69,44 % par le parlement interne, contre ceux qui voulaient trancher dès le 15 novembre. Marine Tondelier reste candidate jusqu'au vote", candidatSlug: "marine-tondelier", source: { nom: "LCP", url: "https://lcp.fr/actualites/candidature-a-la-presidentielle-pas-de-choix-definitif-des-ecologistes-avant-la-mi" }, categorie: "candidature", future: false },
    { date: "2026-10-19", dateLabel: "19 octobre 2026", titre: "Premier sondage depuis la désignation de Raphaël Glucksmann (Elabe pour BFMTV et La Tribune Dimanche, 14 au 16 octobre, 1 701 personnes dont 1 553 inscrits, six hypothèses testées) : il progresse de 2,5 à 4 points selon les hypothèses. Au second tour, Marine Le Pen l'emporterait 53,5 contre 46,5, là où elle était à 57 en août. Les scores de premier tour divergent trop d'une reprise à l'autre pour être repris dans nos relevés", candidatSlug: "raphael-glucksmann", source: { nom: "La Libre", url: "https://lalibre.be/international/europe/elections-france/2026/10/19/qui-gagnerait-lelection-presidentielle-francaise-aujourdhui-ce-que-revele-un-dernier-sondage-QVWNJHMMN5G3FKTYOWJKLRUUPY" }, categorie: "campagne", future: false },
    { date: "2026-10-24", dateLabel: "24 octobre 2026", titre: "Sondage Ipsos bva avec CESI pour Le Parisien, réalisé les 21 et 22 octobre auprès de 1 500 inscrits : Jean-Luc Mélenchon gagne 2 points par rapport à septembre, atteint 17 % dans les quatre hypothèses testées et se qualifierait pour le second tour dans chacune. Gabriel Attal recule de 4,5 points et tombe à 9,5 % lorsqu'il est le seul candidat du bloc central, et à 4 % lorsqu'Édouard Philippe se présente aussi. Marine Le Pen reste en tête, entre 32 et 33,5 % selon l'hypothèse", candidatSlug: "jean-luc-melenchon", source: { nom: "Ipsos", url: "https://www.ipsos.com/fr-fr/presidentielle-2027-melenchon-progresse-le-pen-reste-en-tete" }, categorie: "campagne", future: false },
    { date: "2026-10-26", dateLabel: "26 octobre 2026", titre: "Sébastien Lecornu reçoit les organisations lycéennes à Matignon, puis le gouvernement annonce des mesures sur le remplacement des enseignants, le bâti scolaire et les effectifs par classe, portées par amendements au budget 2027, ainsi que le remplacement progressif de Parcoursup d'ici 2028. Elles s'appuient sur une consultation en ligne close le 23 octobre, qui a recueilli plus de 100 000 contributions. Les organisations lycéennes et étudiantes les jugent insuffisantes et appellent à poursuivre la mobilisation", candidatSlug: null, source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261026-le-gouvernement-promet-lundi-r%C3%A9ponses-tr%C3%A8s-concr%C3%A8tes-mobilisation-lyc%C3%A9enne" }, categorie: "campagne", future: false },
    { date: "2026-11-04", dateLabel: "4 novembre 2026", titre: "L'Assemblée nationale rejette la partie recettes du projet de loi de finances pour 2027 par 458 voix contre zéro, aucun groupe ne votant pour. Le rejet entraîne celui de l'ensemble du texte, qui part au Sénat dans sa version initiale. Le budget de la Sécurité sociale avait déjà été rejeté le 23 octobre", candidatSlug: null, source: { nom: "Éclairage", url: "https://www.eclairagemedia.com/politique/2026-11-06" }, categorie: "institutionnel", future: false, majeur: true },
    { date: "2026-11-04", dateLabel: "4 novembre 2026", titre: "Marine Tondelier publie « Travailler mieux », livret thématique de sa campagne : Smic porté à 2 000 € brut dès 2027, durée légale du travail ramenée à 32 heures sans perte de salaire dans les métiers pénibles et de nuit, expérimentation de la semaine de 4 jours en 32 heures pendant trois ans dans 200 entreprises volontaires, congé climatique d'au moins cinq jours par an", candidatSlug: "marine-tondelier", source: { nom: "Les Écologistes, livret Travailler mieux", url: "https://lesecologistes.fr/document/17eu3XNpFUHgWjSZ82G4Dp/livret-travail.pdf" }, categorie: "campagne", future: false },
    { date: "2026-11-05", dateLabel: "5 novembre 2026", titre: "Journée de grève interprofessionnelle contre la vie chère : 575 000 manifestants selon le ministère de l'Intérieur, dont 65 000 à Paris, 1,6 million selon la CGT. Le gouvernement annonce dans la soirée une conférence sociale pour le 9 novembre", candidatSlug: null, source: { nom: "Éclairage", url: "https://www.eclairagemedia.com/politique/2026-11-06" }, categorie: "campagne", future: false },
    { date: "2026-11-05", dateLabel: "5 novembre 2026", titre: "Neuf députés du groupe communiste et ultramarin annoncent soutenir Jean-Luc Mélenchon, dont quatre des huit députés communistes et le président du groupe Stéphane Peu, alors que Fabien Roussel est lui-même candidat pour le PCF", candidatSlug: "jean-luc-melenchon", source: { nom: "Éclairage", url: "https://www.eclairagemedia.com/politique/2026-11-06" }, categorie: "campagne", future: false },
    { date: "2026-11-06", dateLabel: "6 novembre 2026", titre: "La France insoumise publie L'Avenir en commun, programme présidentiel de Jean-Luc Mélenchon : 1 069 mesures dont 238 nouvelles, structurées autour de la planification écologique, vendues en librairie 4,90 €. C'est le deuxième programme complet de la campagne, après celui des Écologistes paru en juillet", candidatSlug: "jean-luc-melenchon", source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261106-france-insoumise-jean-luc-melenchon-presente-programme-presidentielle-2027-fidele-volonte-rupture-lfi" }, categorie: "campagne", future: false, majeur: true },
    { date: "2026-11-06", dateLabel: "6 novembre 2026", titre: "Gabriel Attal plaide pour une primaire de la droite et du centre, organisable « rapidement », afin d'éviter un second tour entre Marine Le Pen et Jean-Luc Mélenchon. Bruno Retailleau et David Lisnard s'y disent favorables, Édouard Philippe s'y oppose. Laurent Wauquiez souhaite un candidat unique de droite avant Noël, sans l'extrême droite", candidatSlug: "gabriel-attal", source: { nom: "Éclairage", url: "https://www.eclairagemedia.com/politique/2026-11-06" }, categorie: "campagne", future: false, majeur: true },
    { date: "2026-11-07", dateLabel: "7 novembre 2026", titre: "Meeting de Jean-Luc Mélenchon au Bourget pour la présentation officielle du programme : « Il faut tout changer ». Il y détaille la sortie du nucléaire, la 6e République par l'article 11, la sortie du commandement intégré de l'OTAN et un moratoire sur les équipements numériques étrangers", candidatSlug: "jean-luc-melenchon", source: { nom: "melenchon.fr", url: "https://melenchon.fr/2026/11/07/grand-meeting-du-bourget-notre-programme-de-gouvernement/" }, categorie: "campagne", future: false },
    { date: "2026-11-09", dateLabel: "9 novembre 2026", titre: "Conférence sociale à Matignon : le gouvernement anticipe au 1er décembre la hausse du SMIC et la porte à 1,6 %, soit environ 1 502 € nets contre 1 477,93 €. Le coup de pouce de 0,6 point est le premier depuis 2012. Le plafond d'exonération des heures supplémentaires passe de 7 500 à 10 000 €", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/economie/greve/augmentation-du-smic-allegements-de-charges-pour-les-entreprises-ce-qu-il-faut-retenir-des-annonces-du-gouvernement-a-l-issue-de-la-conference-sociale_8274527.html" }, categorie: "institutionnel", future: false },
    { date: "2026-11-09", dateLabel: "9 novembre 2026", titre: "Le judoka Teddy Riner, quintuple champion olympique, annonce sa candidature sur X et dans Le Parisien : « La résignation n'est pas une option ». Il se dit « ni de droite ni de gauche », veut être « le président qui fédère », lance son site de campagne « La France qu'on veut » et dit travailler avec une équipe d'une vingtaine de personnes", candidatSlug: "teddy-riner", source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/la-resignation-n-est-pas-une-option-teddy-riner-annonce-sa-candidature-a-l-election-presidentielle-2027_8274359.html" }, categorie: "candidature", future: false, majeur: true },
    { date: "2026-11-09", dateLabel: "9 novembre 2026", titre: "Baromètre Toluna Harris Interactive pour M6 et RTL, vague 9, réalisé du 3 au 5 novembre auprès de 2 101 inscrits : Marine Le Pen est en tête dans les cinq hypothèses testées, entre 34 et 36 %, et Jean-Luc Mélenchon se qualifierait pour le second tour dans toutes, entre 18 et 19 %. Édouard Philippe recule. Aux seconds tours testés, Marine Le Pen l'emporterait 68 contre 32 face à Mélenchon, 60 contre 40 face à Glucksmann et 58 contre 42 face à Philippe", candidatSlug: null, source: { nom: "Toluna Harris Interactive, rapport de vague", url: "https://tolunacorporate.com/wp-content/uploads/2026/11/Rapport-Toluna-Barometre-Presidentielle-2027-Vague-9-M6-RTL-9-novembre-2026.pdf" }, categorie: "campagne", future: false },
    { date: "2026-11-09", dateLabel: "9 novembre 2026", titre: "Raphaël Glucksmann présente les « 100 premiers jours » de sa « révolution écologique », avec Yannick Jadot : 200 milliards d'euros d'investissements publics sur le quinquennat, financés notamment par une contribution exceptionnelle de 5 % sur les patrimoines de plus de 100 millions d'euros, inscription de la « République écologique » dans la Constitution, production d'énergie renouvelable plus que doublée d'ici 2035 tout en pérennisant le nucléaire. Un second volet, sur la biodiversité, l'eau, l'agriculture et la santé, est annoncé", candidatSlug: "raphael-glucksmann", source: { nom: "L'info durable (AFP)", url: "https://www.linfodurable.fr/presidentielle-glucksmann-prevoit-200-milliards-dinvestissements-pour-sa-revolution-ecologique" }, categorie: "campagne", future: false },
    { date: "2026-11-10", dateLabel: "10 novembre 2026", titre: "Éric Zemmour officialise sa candidature. Il promet un référendum sur l'immigration et vise « deux millions d'immigrés en moins à la fin du quinquennat »", candidatSlug: "eric-zemmour", source: { nom: "CNews", url: "https://www.cnews.fr/france/2026-11-10/presidentielle-2027-eric-zemmour-annonce-officiellement-sa-candidature-lelection" }, categorie: "candidature", future: false },
    { date: "2026-11-12", dateLabel: "12 novembre 2026", titre: "Édouard Philippe met en ligne son programme sur son site de campagne, en quatre parties : l'ordre et la protection des Français, une économie forte et des comptes en ordre, l'avenir des enfants et la qualité de vie, les grands défis de demain. Il y reprend la retraite à 65 ans avec 45 années de cotisation, un état d'urgence contre le narcotrafic, la division par deux de l'immigration légale et une règle d'or budgétaire adoptée par référendum", candidatSlug: "edouard-philippe", source: { nom: "CNews", url: "https://www.cnews.fr/france/2026-11-15/presidentielle-2027-que-contient-le-programme-dedouard-philippe-1954137" }, categorie: "campagne", future: false },
    { date: "2026-11-14", dateLabel: "14 novembre 2026", titre: "Sondage Elabe pour BFMTV et La Tribune Dimanche, réalisé les 12 et 13 novembre auprès de 1 391 inscrits : Marine Le Pen est en tête dans les six hypothèses testées, entre 31 et 33 %, et Jean-Luc Mélenchon s'installe en deuxième position, entre 17 et 18,5 %. Sur un mois, Édouard Philippe perd 1,5 point et Raphaël Glucksmann 2 à 2,5 points, des écarts inférieurs à la marge d'erreur. Seule évolution nette : David Lisnard gagne 4 points et devance Bruno Retailleau chaque fois qu'ils sont testés ensemble. Teddy Riner obtient 4,5 % dans la seule hypothèse où il figure. Aux seconds tours, Marine Le Pen l'emporterait 55 contre 45 face à Philippe comme face à Glucksmann, et 68,5 contre 31,5 face à Mélenchon", candidatSlug: null, source: { nom: "Elabe, rapport du 14 novembre 2026", url: "https://elabe.fr/presidentielle-2027-novembre/" }, categorie: "campagne", future: false },
    { date: "2026-11-14", dateLabel: "14 novembre 2026", titre: "Le président du Sénat Gérard Larcher appelle à une primaire de la droite et du centre pour désigner un candidat unique. Gabriel Attal, Bruno Retailleau et David Lisnard s'y disent favorables, Édouard Philippe refuse d'y participer", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/primaire-ou-pas-primaire-gabriel-attal-bruno-retailleau-et-david-lisnard-semblent-favorables_8285471.html" }, categorie: "campagne", future: false },
    { date: "2026-11-17", dateLabel: "17 novembre 2026", titre: "Journée de grève et de manifestations dans la fonction publique, à l'appel de l'intersyndicale qui juge insuffisantes les annonces de la conférence sociale : 146 000 manifestants selon le ministère de l'Intérieur, dont 28 000 à Paris, plus de 500 000 selon la CGT. Selon le décompte du ministère, la mobilisation est trois fois plus faible que celle du 5 novembre (575 000)", candidatSlug: null, source: { nom: "Ouest-France", url: "https://www.ouest-france.fr/economie/greve/direct-greve-du-17-novembre-146-000-personnes-ont-defile-en-france-selon-le-ministere-plus-de-500-000-selon-la-cgt-306d3f8b-37a1-4f3e-a6fd-c694969ca173" }, categorie: "campagne", future: false },
    { date: "2026-11-17", dateLabel: "17 novembre 2026", titre: "Marine Le Pen présente sa réforme des retraites avec Jordan Bardella et Jean-Philippe Tanguy : abrogation de la réforme de 2023 au 1er janvier 2028, âge légal ramené à 62 ans avec 42 annuités, et à 60 ans avec 40 annuités pour ceux qui ont commencé à travailler avant 20 ans, création d'un pilier de capitalisation obligatoire, durcissement de la validation des trimestres et de la décote. Elle affirme financer entièrement la réforme ; France 24 relève que le projet ne garantit pas le retour à l'équilibre du système", candidatSlug: "marine-le-pen", source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261117-france-presidentielle-2027-reforme-des-retraites-marine-le-pen-depart-a-60-ou-62-ans-capitalisation-conditions-durcies" }, categorie: "campagne", future: false },
    { date: "2026-11-17", dateLabel: "17 novembre 2026", titre: "Les équipes de Gabriel Attal, Bruno Retailleau et David Lisnard s'accordent sur le principe d'une primaire de la droite et du centre en janvier 2027, ouverte, à deux tours et par vote électronique. Ce n'est pas encore une décision arrêtée : les dates restent à choisir (17 et 24 janvier, ou 24 et 31 janvier) et un groupe de travail doit se réunir la semaine suivante. Les perdants devraient s'engager à se retirer. Édouard Philippe a décliné l'invitation. La participation d'Éric Zemmour, qui dit l'espérer, divise : Gabriel Attal s'y oppose, David Lisnard plaide pour une compétition « la plus large possible »", candidatSlug: null, source: { nom: "CNews", url: "https://www.cnews.fr/france/2026-11-17/presidentielle-2027-gabriel-attal-david-lisnard-et-bruno-retailleau-saccordent" }, categorie: "campagne", future: false },
    { date: "2026-11-18", dateLabel: "18 novembre 2026", titre: "Marine Tondelier se dit « prête » à « travailler à une coalition autour de la candidature de Jean-Luc Mélenchon », dont elle juge la dynamique « indéniable ». Elle pose des conditions, dont un accord de gouvernement et un accord pour les législatives, et précise rester candidate tant que son parti n'a pas tranché. Manuel Bompard, coordinateur de LFI, salue « une bonne nouvelle »", candidatSlug: "marine-tondelier", source: { nom: "Reporterre", url: "https://reporterre.net/Marine-Tondelier-prete-a-rallier-Jean-Luc-Melenchon-de-nombreux-soutiens-et-quelques" }, categorie: "campagne", future: false },
    { date: "2026-11-19", dateLabel: "19 novembre 2026", titre: "Le sénateur Yannick Jadot, soutien de Raphaël Glucksmann, quitte Les Écologistes après la main tendue de Marine Tondelier à Jean-Luc Mélenchon, qu'il qualifie de « trahison ». Le député Jérémie Iordanoff quitte lui aussi le parti", candidatSlug: null, source: { nom: "Public Sénat", url: "https://www.publicsenat.fr/actualites/politique/apres-la-main-tendue-de-tondelier-a-melenchon-yannick-jadot-annonce-quitter-les-ecologistes" }, categorie: "campagne", future: false },
    { date: "2026-11-20", dateLabel: "20 novembre 2026", titre: "Dominique de Villepin, ancien Premier ministre de Jacques Chirac et président du mouvement La France humaniste, officialise sa candidature lors d'une conférence de presse à Paris. Il se présente comme une alternative au macronisme, à La France insoumise et au Rassemblement national", candidatSlug: "dominique-de-villepin", source: { nom: "LCP", url: "https://lcp.fr/actualites/presidentielle-2027-dominique-de-villepin-officiellement-candidat-a-l-elysee-445372" }, categorie: "candidature", future: false },
    { date: "2026-11-21", dateLabel: "21 novembre 2026", titre: "François Ruffin retire sa candidature, prenant acte de « l'impasse » de sa campagne faute d'avoir obtenu une primaire de toute la gauche. Il ne soutient aucun candidat et souhaite « bonne campagne » aux candidats de gauche encore en lice", candidatSlug: "francois-ruffin", source: { nom: "LCP", url: "https://lcp.fr/actualites/francois-ruffin-se-retire-de-la-presidentielle-2027-sans-soutenir-aucun-des-candidats-de" }, categorie: "candidature", future: false },
    { date: "2026-11-23", dateLabel: "23 novembre 2026", titre: "Baromètre Toluna Harris Interactive pour M6, RTL et L'Express, vague 10, réalisé les 18 et 19 novembre auprès de 2 088 inscrits. L'institut ajoute pour la première fois David Lisnard, Teddy Riner et Dominique de Villepin à son hypothèse principale : Marine Le Pen 31 %, Jean-Luc Mélenchon 18 %, Raphaël Glucksmann et David Lisnard 11 %, Édouard Philippe 9 %. La liste des candidats testés ayant changé, ce relevé ne se compare pas aux vagues précédentes de l'institut ; il entre dans la nouvelle série de référence du site, ouverte le 14 novembre", candidatSlug: null, source: { nom: "Toluna Harris Interactive, notice à la Commission des sondages", url: "https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10393-pres-iv-vague-10-toluna-harris-interactive-23-novembre.pdf" }, categorie: "campagne", future: false },
    { date: "2026-11-23", dateLabel: "23 novembre 2026", titre: "Dominique de Villepin détaille ses premières mesures : retraite à points, fin des droits de succession sous un million d'euros puis imposition à 50 % et à 60 % au-delà de cinq millions, réexamen annuel des niches fiscales, déficit ramené sous 3 % en un mandat", candidatSlug: "dominique-de-villepin", source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/retraites-droits-de-succession-niches-fiscales-dominique-de-villepin-presente-les-premieres-mesures-de-son-programme-pour-la-presidentielle_8296785.html" }, categorie: "campagne", future: false },
    { date: "2026-11-25", dateLabel: "25 novembre 2026", titre: "David Lisnard est réélu président de l'Association des maires de France avec 72,06 % des voix face à Philippe Laurent, maire de Sceaux, pour un troisième mandat. Il avait annoncé se mettre en retrait de l'association pendant la campagne officielle", candidatSlug: "david-lisnard", source: { nom: "Association des maires de France", url: "https://www.amf.asso.fr/documents-david-lisnard-reelu-la-presidence-lamf-avec-7206--voix/43426" }, categorie: "campagne", future: false },
    { date: "2026-11-26", dateLabel: "26 novembre 2026", titre: "Sondage OpinionWay pour CNews, réalisé les 25 et 26 novembre auprès de 912 inscrits : Marine Le Pen 33 %, Jean-Luc Mélenchon 16 %, David Lisnard 12 %, Raphaël Glucksmann 10 %, Édouard Philippe 8 %. Au second tour, Marine Le Pen battrait David Lisnard 55 contre 45, l'écart le plus serré des duels testés", candidatSlug: null, source: { nom: "CNews", url: "https://www.cnews.fr/france/2026-11-26/presidentielle-2027-marine-le-pen-toujours-favorite-david-lisnard-simpose-en-3e" }, categorie: "campagne", future: false },
    { date: "2026-11-26", dateLabel: "26 novembre 2026", titre: "Édouard Philippe présente le volet santé de son programme : une « obligation de solidarité » d'au moins une semaine par an pour chaque médecin dans les zones qui manquent de soignants, 14 000 médecins formés par an et de nouvelles vaccinations obligatoires (grippe pour les soignants et les résidents d'Ehpad, papillomavirus)", candidatSlug: "edouard-philippe", categorie: "campagne", future: false, source: { nom: "France 24 (AFP)", url: "https://www.france24.com/fr/info-en-continu/20261126-pr%C3%A9sidentielle-pour-la-sant%C3%A9-les-ordonnances-d-%C3%A9douard-philippe" } },
    { date: "2026-11-27", dateLabel: "27 novembre 2026", titre: "Marine Le Pen présente son programme pour les outre-mer : loi de programmation sur douze ans, effort de l'État relevé de 10 %, réforme de l'octroi de mer, un aller-retour annuel vers l'Hexagone à prix encadré, ministère d'État dédié", candidatSlug: "marine-le-pen", source: { nom: "LCP", url: "https://lcp.fr/actualites/pouvoir-d-achat-securite-aller-retour-dans-l-hexagone-ce-que-promet-marine-le-pen-aux" }, categorie: "campagne", future: false },
    { date: "2026-11-30", dateLabel: "30 novembre 2026", titre: "Marine Tondelier annonce au 20 Heures de France 2 que Les Écologistes et La France insoumise sont tombés d'accord sur une « coalition gouvernementale, programmatique, législative », valable si les adhérents écologistes choisissent de soutenir Jean-Luc Mélenchon. Elle dit vouloir « faire campagne pour que Jean-Luc Mélenchon soit au deuxième tour », tout en restant officiellement candidate : « ce sont les électeurs écologistes qui décideront », lors du vote prévu du 10 au 13 décembre", candidatSlug: "marine-tondelier", source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/marine-tondelier-annonce-que-les-ecologistes-ont-conclu-un-accord-avec-lfi-et-souhaite-faire-campagne-pour-que-jean-luc-melenchon-gagne-l-election-presidentielle_8307546.html" }, categorie: "campagne", future: false },
    { date: "2026-12-01", dateLabel: "1er décembre 2026", titre: "Baromètre Ifop-Fiducial, vague 8, réalisé du 27 au 30 novembre auprès de 1 694 inscrits. Dans l'offre élargie : Marine Le Pen 34 %, Jean-Luc Mélenchon 17 %, David Lisnard 15 % (8 % deux semaines plus tôt), Raphaël Glucksmann et Édouard Philippe 8 %", candidatSlug: null, source: { nom: "Ifop, rapport de décembre 2026", url: "https://www.ifopgroup.com/wp-content/uploads/2026/12/122961-resultats-ensemble.pdf" }, categorie: "campagne", future: false },
    { date: "2026-12-03", dateLabel: "3 décembre 2026", titre: "Karim Bouamrane, maire socialiste de Saint-Ouen, retire sa candidature et soutient Raphaël Glucksmann, qu'il juge le mieux placé pour incarner la social-démocratie", candidatSlug: "karim-bouamrane", source: { nom: "LCP", url: "https://lcp.fr/actualites/presidentielle-2027-karim-bouamrane-le-maire-ps-de-saint-ouen-retire-sa-candidature-et" }, categorie: "candidature", future: false },
    { date: "2026-12-06", dateLabel: "6 décembre 2026", titre: "Premier grand meeting de campagne de Raphaël Glucksmann, au Paris Event Center de La Villette. Ses équipes attendaient 10 000 personnes ; aucun comptage indépendant n'a été publié. Le premier secrétaire du PS Olivier Faure y prend la parole, ainsi que Karim Bouamrane, en présence notamment de Jérôme Guedj et d'Emmanuel Maurel, ses anciens concurrents de la primaire. Il se pose en recours face à un « second tour suicidaire » entre Jean-Luc Mélenchon et Marine Le Pen, sans annonce de programme chiffrée", candidatSlug: "raphael-glucksmann", source: { nom: "LCP", url: "https://lcp.fr/actualites/lors-de-son-premier-grand-meeting-parisien-raphael-glucksmann-se-reve-en-recours-d-un" }, categorie: "campagne", future: false },
    { date: "2026-12-06", dateLabel: "6 décembre 2026", titre: "Enquête électorale Ipsos bva-CESI pour le Cevipof, la Fondation Jean-Jaurès, l'Institut Montaigne et Le Monde, réalisée du 26 novembre au 3 décembre auprès de 12 490 inscrits. Dans les cinq hypothèses testées, Marine Le Pen est en tête, entre 29,5 et 34 %, et Jean-Luc Mélenchon obtient 17,5 % dans toutes, en hausse de 2 points. David Lisnard, testé dans trois hypothèses, recueille entre 13,5 et 17 %, en très nette progression, quand Édouard Philippe recule (entre 7,5 et 12 %)", candidatSlug: null, source: { nom: "Ipsos, enquête électorale de décembre 2026", url: "https://www.ipsos.com/fr-fr/presidentielle-2027-intentions-de-vote-enquete-electorale-decembre-2026" }, categorie: "campagne", future: false },
    { date: "2026-12-07", dateLabel: "7 décembre 2026", titre: "Baromètre Toluna Harris Interactive pour M6, RTL et L'Express, vague 11, réalisé les 2 et 3 décembre auprès de 2 103 inscrits. Dans l'hypothèse principale, Marine Le Pen obtient 31 % (inchangé), Jean-Luc Mélenchon 17 % (-1) et David Lisnard 16 %, en hausse de 5 points sur deux semaines. Raphaël Glucksmann recule à 9 % (-2) et Édouard Philippe à 6 % (-3)", candidatSlug: null, source: { nom: "Toluna Harris Interactive, rapport du 7 décembre 2026", url: "https://tolunacorporate.com/wp-content/uploads/2026/12/Rapport-Toluna-Harris-Interactive-Barometre-Presidentielle-2027-Vague-11-M6-RTL-LExpress-7-decembre-2026-1.pdf" }, categorie: "campagne", future: false },
    { date: "2026-12-08", dateLabel: "8 décembre 2026", titre: "Sondage Odoxa pour la presse régionale, Public Sénat et le Nouvel Obs, réalisé les 2 et 3 décembre auprès de 1 202 inscrits. Il ne teste pas Gabriel Attal et n'entre donc pas dans la série suivie par le site. Avec Édouard Philippe et David Lisnard tous deux candidats : Marine Le Pen 30,5 %, Jean-Luc Mélenchon 19,5 %, David Lisnard 17,5 %, Raphaël Glucksmann 11,5 %, Édouard Philippe 9 %. Au second tour, David Lisnard battrait Marine Le Pen 53 contre 47, seul duel où elle serait devancée", candidatSlug: null, source: { nom: "Odoxa, rapport de décembre 2026", url: "https://www.odoxa.fr/wp-content/uploads/2026/12/Odoxa-pour-la-Presse-Regionale-Public-Senat-et-le-Nouvel-Obs-Intentions-de-vote-a-lelection-presidentielle-de-2027.pdf" }, categorie: "campagne", future: false },
    { date: "2026-12-10", dateLabel: "10 décembre 2026", titre: "Ouverture du vote électronique des adhérents des Écologistes, du 10 au 13 décembre. Contrairement aux trois options évoquées en novembre (maintien de la candidature de Marine Tondelier, soutien à Jean-Luc Mélenchon ou à Raphaël Glucksmann), la question posée porte uniquement sur le projet d'accord avec La France insoumise, avec trois réponses possibles : oui, non ou abstention. Aucune candidature autonome ni aucun autre rapprochement ne figure parmi les options", candidatSlug: "marine-tondelier", source: { nom: "Public Sénat", url: "https://www.publicsenat.fr/actualites/politique/presidentielle-67-des-adherents-ecologistes-approuvent-la-coalition-avec-lfi-et-jean-luc-melenchon" }, categorie: "campagne", future: false },
    { date: "2026-12-10", dateLabel: "10 décembre 2026", titre: "Sondage Ifop-Fiducial pour LCI et Sud Radio, réalisé du 7 au 9 décembre auprès de 1 884 inscrits. Dans l'offre élargie : Marine Le Pen 31 %, Jean-Luc Mélenchon 18 %, David Lisnard 17 %, Raphaël Glucksmann 10 %, Édouard Philippe 7 %", candidatSlug: null, source: { nom: "Ifop, rapport de décembre 2026", url: "https://www.ifopgroup.com/wp-content/uploads/2026/12/123014-resultats-ensemble.pdf" }, categorie: "campagne", future: false },
    { date: "2026-12-12", dateLabel: "12 décembre 2026", titre: "Sondage Elabe pour BFMTV et La Tribune Dimanche, réalisé les 10 et 11 décembre auprès de 1 420 inscrits. Dans l'offre la plus large : Marine Le Pen 30 %, Jean-Luc Mélenchon 17 %, David Lisnard 14,5 %, Raphaël Glucksmann 11,5 %, Édouard Philippe 6,5 %. Par rapport à une configuration proche testée un mois plus tôt, David Lisnard gagne 6,5 points et Édouard Philippe en perd 3. Pour la première fois testé au second tour face à Marine Le Pen, David Lisnard obtiendrait 50,5 % contre 49,5 %, un écart dans la marge d'erreur ; Marine Le Pen l'emporterait 56 contre 44 face à Édouard Philippe comme face à Raphaël Glucksmann", candidatSlug: null, source: { nom: "Elabe, rapport du 12 décembre 2026", url: "https://elabe.fr/presidentielle-2027-decembre/" }, categorie: "campagne", future: false },
    { date: "2026-12-13", dateLabel: "13 décembre 2026", titre: "Les adhérents des Écologistes approuvent à 67 % des suffrages exprimés l'accord de coalition avec La France insoumise, avec une participation de 75 % selon le parti. Marine Tondelier retire sa candidature au profit de Jean-Luc Mélenchon : « Je quitte la course à l'Elysée, mais sûrement pas le débat présidentiel ». L'accord prévoit 95 circonscriptions pour les écologistes aux législatives et leur entrée au gouvernement en cas de victoire", candidatSlug: "marine-tondelier", source: { nom: "franceinfo (AFP)", url: "https://www.franceinfo.fr/elections/les-militants-des-ecologistes-approuvent-a-67-le-ralliement-a-jean-luc-melenchon-pour-la-presidentielle_8327481.html" }, categorie: "candidature", future: false },
    { date: "2026-12-13", dateLabel: "13 décembre 2026", titre: "Premier grand meeting de David Lisnard, à Eurexpo près de Lyon, devant 15 000 personnes selon lui. Il promet une baisse de la CSG des actifs, la sortie des 35 heures et un contrat de travail unique, et se dit en mesure de devancer Jean-Luc Mélenchon au premier tour", candidatSlug: "david-lisnard", source: { nom: "LCP", url: "https://lcp.fr/actualites/a-lyon-david-lisnard-fait-le-plein-et-veut-faire-voler-en-eclats-le-scenario-d-un-duel" }, categorie: "campagne", future: false },
    { date: "2026-12-14", dateLabel: "14 décembre 2026", titre: "Gabriel Attal prend acte que la primaire de la droite et du centre n'aura pas lieu, et maintient sa candidature. Il en attribue l'échec au refus d'Édouard Philippe et ne se dit plus tenu par leur accord de ralliement prévu pour février", candidatSlug: "gabriel-attal", source: { nom: "LCP", url: "https://lcp.fr/actualites/presidentielle-gabriel-attal-prend-acte-que-la-primaire-n-aura-pas-lieu-et-maintient-sa" }, categorie: "campagne", future: false },
    { date: "2026-12-15", dateLabel: "15 décembre 2026", titre: "Sondage OpinionWay pour CNews, vague 6, réalisé les 14 et 15 décembre auprès de 1 001 inscrits : Marine Le Pen 32 %, Jean-Luc Mélenchon 19 %, David Lisnard 18 % (+6 depuis le 26 novembre), Raphaël Glucksmann 12 %, Édouard Philippe 7 %. Au second tour, David Lisnard obtiendrait 51 % face à Marine Le Pen, un écart dans la marge d'erreur", candidatSlug: null, source: { nom: "OpinionWay, rapport du 15 décembre 2026", url: "https://www.opinion-way.com/wp-content/uploads/2026/12/OpinionWay-pour-CNEWS-Intentions-de-vote-presidentielle-2027-vague-6-15-decembre-2026.pdf" }, categorie: "campagne", future: false },
    { date: "2026-12-15", dateLabel: "15 décembre 2026", titre: "Sondage YouGov pour Le HuffPost, réalisé du 9 au 15 décembre auprès de 1 045 inscrits : Marine Le Pen 31 %, Jean-Luc Mélenchon et David Lisnard 15 %, Raphaël Glucksmann 12 %, Édouard Philippe 5 %. Depuis la vague de novembre du même institut, David Lisnard gagne 6 points et Jean-Luc Mélenchon en perd 4, alors que trois autres instituts mesurent ce dernier en légère hausse", candidatSlug: null, source: { nom: "YouGov, notice de la Commission des sondages", url: "https://www.commission-des-sondages.fr/medias/fichiers/add/2464" }, categorie: "campagne", future: false },
    { date: "2026-12-16", dateLabel: "16 décembre 2026", titre: "La Cour de cassation refuse de transmettre au Conseil constitutionnel les questions prioritaires de constitutionnalité de Marine Le Pen, jugées irrecevables ou pas assez sérieuses. Son pourvoi sera donc examiné le 4 mars 2027, avec une décision attendue environ un mois plus tard, avant le premier tour. Elle peut se désister d'ici là, ce qui rendrait sa condamnation définitive", candidatSlug: "marine-le-pen", source: { nom: "LCP", url: "https://lcp.fr/actualites/presidentielle-2027-la-cour-de-cassation-se-penchera-finalement-bien-sur-le-sort" }, categorie: "justice", future: false },
    { date: "2026-12-16", dateLabel: "16 décembre 2026", titre: "Baromètre Ifop-Fiducial pour LCI, Le Figaro et Sud Radio, vague 9, réalisé du 14 au 16 décembre auprès de 1 605 inscrits. Dans l'offre élargie : Marine Le Pen 31,5 %, Jean-Luc Mélenchon 19 %, David Lisnard 17 %, Raphaël Glucksmann 11,5 %, Édouard Philippe 6 %", candidatSlug: null, source: { nom: "Ifop, rapport du 16 décembre 2026", url: "https://www.ifopgroup.com/wp-content/uploads/2026/12/123025-resultats-ensemble.pdf" }, categorie: "campagne", future: false },
    { date: "2026-12-17", dateLabel: "17 décembre 2026", titre: "À Valence, Bruno Retailleau n'exclut pas de se retirer : interrogé sur David Lisnard, il estime qu'il ne faudra « qu'un seul candidat » et dit vouloir trancher entre fin janvier et début février. Il poursuit sa campagne d'ici là", candidatSlug: "bruno-retailleau", source: { nom: "ICI", url: "https://www.ici.fr/auvergne-rhone-alpes/drome-26/valence/je-prendrai-ma-responsabilite-a-valence-bruno-retailleau-n-exclut-pas-de-renoncer-a-la-presidentielle-6061341" }, categorie: "campagne", future: false },
    { date: "2026-12-18", dateLabel: "18 décembre 2026", titre: "Les budgets 2027 de l'État et de la Sécurité sociale sont définitivement adoptés sans vote, par l'article 49.3, après le rejet de quatre dernières motions de censure déposées à gauche. Le Rassemblement national ne les a pas votées", candidatSlug: null, source: { nom: "ICI", url: "https://www.ici.fr/infos/politique/les-budgets-de-la-secu-et-de-l-etat-pour-2027-definitivement-adopte-apres-le-rejet-des-motions-de-censure-par-les-deputes-9675460" }, categorie: "institutionnel", future: false },
    { date: "2026-12-18", dateLabel: "18 décembre 2026", titre: "L'ancien Premier ministre Bernard Cazeneuve, qui avait envisagé d'être candidat, annonce son soutien à Raphaël Glucksmann et appelle à « un large rassemblement »", candidatSlug: "raphael-glucksmann", source: { nom: "LCP", url: "https://lcp.fr/actualites/presidentielle-2027-bernard-cazeneuve-officialise-son-soutien-a-la-candidature-de" }, categorie: "campagne", future: false },
    { date: "2026-12-20", dateLabel: "20 décembre 2026", titre: "Baromètre Toluna Harris Interactive pour M6, RTL et L'Express, réalisé du 15 au 17 décembre auprès de 2 059 inscrits, le premier de l'institut depuis le retrait de Marine Tondelier : Marine Le Pen 31 % (inchangé), Jean-Luc Mélenchon 19 % (+2), David Lisnard 17 % (+1), Raphaël Glucksmann 10 %, Édouard Philippe 6 %", candidatSlug: null, source: { nom: "Toluna Harris Interactive, notice de la Commission des sondages", url: "https://www.commission-des-sondages.fr/files/notices/2026/decembre/10442-pres-iv-toluna-harris-interactive-20-decembre.pdf" }, categorie: "campagne", future: false },
    { date: "2026-12-20", dateLabel: "20 décembre 2026", titre: "Le banquier d'affaires Matthieu Pigasse renonce à se présenter et appelle à une « coalition » de la gauche menée par Jean-Luc Mélenchon", candidatSlug: "jean-luc-melenchon", source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle-2027-le-banquier-d-affaires-matthieu-pigasse-prone-une-coalition-autour-de-jean-luc-melenchon_8337375.html" }, categorie: "campagne", future: false },
    { date: "2026-12-22", dateLabel: "22 décembre 2026", titre: "L'ancien ministre Bruno Le Maire annonce qu'il ne sera pas candidat. Il dit partager le diagnostic de David Lisnard sur la nécessité de « changer de modèle », tout en critiquant plusieurs de ses propositions", candidatSlug: null, source: { nom: "Boursorama (AFP)", url: "https://www.boursorama.com/actualite-economique/actualites/presidentielle-bruno-le-maire-renonce-et-defend-les-positions-de-lisnard-a73f2b05eb755549d2f4d0a7ab4b7e15" }, categorie: "candidature", future: false },
    { date: "2026-12-22", dateLabel: "22 décembre 2026", titre: "Amine Kessaci, élu marseillais, quitte Les Écologistes, dont il était porte-parole, en désaccord avec l'accord conclu avec La France insoumise. Il rejoint Raphaël Glucksmann", candidatSlug: "raphael-glucksmann", source: { nom: "LCP", url: "https://lcp.fr/actualites/a-ses-cotes-a-marseille-amine-kessaci-annonce-son-ralliement-a-la-candidature-de-raphael" }, categorie: "campagne", future: false },
    { date: "2026-12-22", dateLabel: "22 décembre 2026", titre: "Le gouvernement annonce que les dates de l'élection seront fixées « dans les prochains jours ». Plusieurs candidats demandent d'avancer le scrutin aux 11 et 25 avril, pour éviter un second tour au lendemain du 1er mai ; La France insoumise s'y oppose. Aucune décision n'est prise", candidatSlug: null, source: { nom: "LCP", url: "https://lcp.fr/actualites/les-dates-definitives-de-l-election-presidentielle-connues-dans-les-prochains-jours" }, categorie: "institutionnel", future: false },
    { date: "2026-12-23", dateLabel: "23 décembre 2026", titre: "L'Élysée avance l'élection présidentielle d'une semaine : elle aura lieu les 11 et 25 avril 2027, au lieu des 18 avril et 2 mai, pour éviter un second tour au lendemain du 1er mai. C'est une première sous la Ve République. L'inscription sur les listes électorales et les parrainages s'arrêtent désormais le 5 mars. La plupart des candidats le demandaient, La France insoumise s'y opposait", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/l-elysee-acte-le-changement-des-dates-de-la-presidentielle-avancees-au-11-et-au-25-avril_8342633.html" }, categorie: "institutionnel", future: false },
    { date: "2026-12-24", dateLabel: "24 décembre 2026", titre: "Édouard Philippe dit qu'il « prendra ses responsabilités » s'il juge, fin février ou début mars, ne pas avoir de chance de gagner. Il reste candidat d'ici là", candidatSlug: "edouard-philippe", source: { nom: "TF1 Info", url: "https://www.tf1info.fr/politique/elections/presidentielle/presidentielle-2027-dans-les-dossiers-de-gaspard-g-edouard-philippe-assure-qu-il-prendra-ses-responsabilites-s-il-n-a-pas-de-chances-de-gagner-2484600.html" }, categorie: "campagne", future: false },
    { date: "2026-12-26", dateLabel: "26 décembre 2026", titre: "Teddy Riner tient son premier meeting de campagne en Guadeloupe, où il est né, devant près de 400 personnes selon l'AFP. Il promet un plan de cinq ans pour l'eau dans les outre-mer et un plafonnement négocié du prix de dix produits essentiels", candidatSlug: "teddy-riner", source: { nom: "LCP (avec AFP)", url: "https://lcp.fr/actualites/plan-eau-vie-chere-education-teddy-riner-devoile-de-premieres-mesures-lors-d-un-meeting" }, categorie: "campagne", future: false },
    { date: "2026-12-27", dateLabel: "27 décembre 2026", titre: "François Hollande affirme qu'il va « devoir prendre part à ce match », sans annoncer de candidature : il ne sait pas « encore quelle forme prendra » son engagement et renvoie à fin janvier ou février", candidatSlug: null, source: { nom: "Le Monde", url: "https://www.lemonde.fr/election-presidentielle-2027/article/2026/12/28/presidentielle-2027-je-vais-devoir-prendre-part-a-ce-match-affirme-francois-hollande-sans-pour-autant-annoncer-sa-candidature_6826061_6205049.html" }, categorie: "campagne", future: false },
    { date: "2026-12-28", dateLabel: "28 décembre 2026", titre: "Les candidats réagissent aux frappes américaines sur Cuba : Raphaël Glucksmann, Jean-Luc Mélenchon, Marine Le Pen, Dominique de Villepin, Édouard Philippe et Fabien Roussel, entre autres, les condamnent", candidatSlug: null, source: { nom: "LCP", url: "https://lcp.fr/actualites/frappe-unilaterale-folie-meurtriere-crime-la-classe-politique-francaise-condamne-l" }, categorie: "campagne", future: false },
    { date: "2026-12-28", dateLabel: "28 décembre 2026", titre: "David Lisnard détaille sa conception du pouvoir : retour au septennat, renouvelable une fois, gouvernement « largement par ordonnances » dès l'été 2027, moins de lois et référendums plus fréquents", candidatSlug: "david-lisnard", source: { nom: "LCP", url: "https://lcp.fr/actualites/moins-de-lois-recours-large-aux-ordonnances-david-lisnard-precise-sa-vision-de-l" }, categorie: "campagne", future: false },
    { date: "2026-12-29", dateLabel: "29 décembre 2026", titre: "Les équipes de Raphaël Glucksmann et de Bruno Retailleau annoncent chacune environ 1 000 promesses de parrainages, le double du minimum requis. Natacha Polony en revendique plus de 320. Ce sont des chiffres déclarés : aucun parrainage officiel n'existe encore", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/candidats/l-equipe-de-campagne-de-raphael-glucksmann-annonce-avoir-enregistre-1-000-intentions-de-parrainage-en-vue-de-la-presidentielle_8348381.html" }, categorie: "campagne", future: false },
    { date: "2026-12-30", dateLabel: "30 décembre 2026", titre: "Le Conseil constitutionnel valide l'essentiel des budgets 2027 de l'État et de la Sécurité sociale. Il censure la « taxe lapin », une pénalité pour les patients absents à leur rendez-vous médical, que la loi ne définissait pas assez précisément", candidatSlug: null, source: { nom: "LCP (avec AFP)", url: "https://lcp.fr/actualites/budgets-de-l-etat-et-de-la-secu-le-conseil-constitutionnel-valide-l-essentiel-des-deux" }, categorie: "institutionnel", future: false },
    { date: "2027-01-24", dateLabel: "24 janvier 2027", titre: "Meeting d'Édouard Philippe à Arras, annoncé à ses militants comme « décisif »", candidatSlug: "edouard-philippe", source: { nom: "Le Parisien", url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-janvier-cest-le-money-time-dedouard-philippe-qui-a-un-mois-pour-tout-changer-30-12-2026-NY6F7U24EFER3MNRKUYJDA2GP4.php" }, categorie: "campagne", future: true },
    { date: "2027-01-31", dateLabel: "31 janvier 2027 au plus tard", titre: "Publication du décret qui convoque les électeurs et fixe officiellement les dates du scrutin. La collecte des parrainages s'ouvre le lendemain", candidatSlug: null, source: { nom: "Toute l'Europe", url: "https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/" }, categorie: "institutionnel", future: true },
    { date: "2027-01-31", dateLabel: "31 janvier 2027", titre: "Meeting de Raphaël Glucksmann au Zénith de Toulouse, où il doit présenter son projet pour la France, selon son site de campagne", candidatSlug: "raphael-glucksmann", source: { nom: "glucks2027.fr, site officiel", url: "https://glucks2027.fr/meeting/" }, categorie: "campagne", future: true },
    { date: "2027-03-04", dateLabel: "4 mars 2027", titre: "Audience de la Cour de cassation sur le pourvoi de Marine Le Pen dans l'affaire des assistants parlementaires. La décision est attendue environ un mois plus tard, avant le premier tour", candidatSlug: "marine-le-pen", source: { nom: "LCP", url: "https://lcp.fr/actualites/presidentielle-2027-la-cour-de-cassation-se-penchera-finalement-bien-sur-le-sort" }, categorie: "justice", future: true },
    { date: "2027-03-05", dateLabel: "5 mars 2027", titre: "Date limite pour s'inscrire sur les listes électorales, et, à 18 heures, pour que les parrainages parviennent au Conseil constitutionnel", candidatSlug: null, source: { nom: "Toute l'Europe", url: "https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/" }, categorie: "institutionnel", future: true },
    { date: "2027-03-26", dateLabel: "26 mars 2027 au plus tard", titre: "Publication de la liste officielle des candidats par le Conseil constitutionnel. Elle pourrait paraître dès le 9 mars", candidatSlug: null, source: { nom: "Toute l'Europe", url: "https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/" }, categorie: "institutionnel", future: true },
    { date: "2027-03-29", dateLabel: "29 mars 2027", titre: "Ouverture de la campagne officielle, le deuxième lundi précédant le scrutin. Les professions de foi, le document où chaque candidat résume son projet, sont homologuées par la Commission nationale de contrôle, adressées aux électeurs et mises en ligne. C'est le seul moment où tous les candidats présentent leur projet au même format et à la même date", candidatSlug: null, source: { nom: "Toute l'Europe", url: "https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/" }, categorie: "institutionnel", future: true },
    { date: "2027-04-11", dateLabel: "11 avril 2027", titre: "1er tour de l'élection présidentielle, avancé d'une semaine. Le vote a lieu le samedi 10 avril dans plusieurs territoires d'outre-mer", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/l-elysee-acte-le-changement-des-dates-de-la-presidentielle-avancees-au-11-et-au-25-avril_8342633.html" }, categorie: "institutionnel", majeur: true, future: true },
    { date: "2027-04-25", dateLabel: "25 avril 2027", titre: "2nd tour de l'élection présidentielle, avancé d'une semaine. Le vote a lieu le samedi 24 avril dans plusieurs territoires d'outre-mer", candidatSlug: null, source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/l-elysee-acte-le-changement-des-dates-de-la-presidentielle-avancees-au-11-et-au-25-avril_8342633.html" }, categorie: "institutionnel", majeur: true, future: true },
  ],

  // Questions du quiz de compatibilité. Chaque candidat porte un score -2..+2 par question
  // dans son champ `quizCompatScores` (même id). 1 à 2 questions par thème, formulations
  // alternées pour ne pas systématiquement favoriser un bord politique sur un thème donné.
  // Ordre de passage des questions du quiz, figé ici plutôt que recalculé au chargement :
  // un ordre qui bougerait avec les barèmes rendrait les résultats non reproductibles
  // d'une visite à l'autre. L'escalier prend les 15 premières, puis des paquets de 5.
  //
  // Les 15 premières sont la question la plus discriminante de chacun des 15 thèmes,
  // et non les 15 plus discriminantes toutes catégories. Mesuré sur 8 000 profils, cette
  // diversité thématique fait tomber les ex aequo à 13,7 %, contre 19,9 % pour l'ancien
  // découpage en 19 questions de base, et 22,3 % pour un classement par puissance brute.
  quizOrdre: [
    "europe_1", "immigration_1", "ecologie_1", "pouvoir_achat_2", "dette_1", "agriculture_1",
    "laicite_1", "retraites_1", "securite_2", "institutions_2", "logement_1", "sante_1",
    "education_1", "defense_1", "numerique_1", "immigration_2", "europe_2", "ecologie_2",
    "retraites_2", "ecologie_3", "securite_1", "pouvoir_achat_1", "europe_3", "institutions_1",
    "retraites_3", "education_2"
  ],

  quizCompatQuestions: [
    { id: "retraites_1", theme: "retraites", texte: "L'âge légal de départ à la retraite devrait être abaissé à 60 ans." },
    { id: "retraites_2", theme: "retraites", texte: "Le système de retraite par capitalisation devrait être développé en complément de la répartition." },
    { id: "immigration_1", theme: "immigration", texte: "La France devrait réduire significativement les flux migratoires." },
    { id: "immigration_2", theme: "immigration", texte: "Les personnes en situation irrégulière travaillant en France depuis plusieurs années devraient pouvoir être régularisées." },
    { id: "securite_1", theme: "securite", texte: "Les peines prononcées par la justice devraient être exécutées plus fermement, avec moins d'aménagements de peine." },
    { id: "securite_2", theme: "securite", texte: "La prévention et l'insertion devraient être privilégiées plutôt que la répression pour lutter contre la délinquance." },
    { id: "ecologie_1", theme: "ecologie", texte: "La France devrait investir davantage dans le nucléaire." },
    { id: "ecologie_3", theme: "ecologie", texte: "La France devrait investir davantage dans les énergies renouvelables." },
    { id: "ecologie_2", theme: "ecologie", texte: "La transition écologique devrait rester une priorité budgétaire même si cela implique une hausse de la dépense publique." },
    { id: "pouvoir_achat_1", theme: "pouvoir_achat", texte: "Le SMIC devrait être significativement augmenté." },
    { id: "pouvoir_achat_2", theme: "pouvoir_achat", texte: "Les impôts de production et les charges des entreprises devraient être réduits pour stimuler l'emploi." },
    { id: "dette_1", theme: "dette", texte: "Réduire la dette publique doit être une priorité pour la France." },
    { id: "europe_1", theme: "europe", texte: "La France devrait pouvoir décider elle-même de certaines règles actuellement fixées au niveau européen." },
    { id: "europe_2", theme: "europe", texte: "Davantage de décisions devraient être prises en commun au niveau européen, même si cela réduit ce que la France peut décider seule." },
    { id: "institutions_1", theme: "institutions", texte: "Le Président devrait pouvoir recourir plus souvent au référendum pour trancher les grandes questions." },
    { id: "institutions_2", theme: "institutions", texte: "Le pouvoir devrait être davantage partagé avec le Parlement, plutôt que concentré entre les mains du Président." },
    { id: "education_1", theme: "education", texte: "Les établissements scolaires devraient avoir plus d'autonomie dans leur organisation." },
    { id: "education_2", theme: "education", texte: "Les salaires des enseignants devraient être fortement revalorisés en priorité." },
    { id: "sante_1", theme: "sante", texte: "L'État devrait investir davantage dans le recrutement de personnel médical." }
  ],

  // Questions d'extension optionnelle du quiz de compatibilité (V5) : nouveaux thèmes
  // ajoutés thème par thème, proposées seulement si la personne clique "Affiner mon résultat"
  // après les résultats du quiz principal. Mêmes ids utilisés dans quizCompatScores.
  quizCompatExtensionQuestions: [
    { id: "retraites_3", theme: "retraites", texte: "Il devrait rester un âge minimum de départ à la retraite, même pour ceux qui ont déjà cotisé toutes leurs annuités." },
    { id: "europe_3", theme: "europe", texte: "La France devrait sortir de l'Union européenne." },
    { id: "laicite_1", theme: "laicite", texte: "Le port de signes religieux visibles (voile, kippa, croix...) devrait être davantage restreint dans l'espace public (université, sorties scolaires, services publics)." },
    { id: "agriculture_1", theme: "agriculture", texte: "Les normes environnementales imposées aux agriculteurs devraient être assouplies pour améliorer leur compétitivité." },
    { id: "numerique_1", theme: "numerique", texte: "L'État devrait investir massivement pour renforcer la souveraineté numérique et technologique de la France (intelligence artificielle, cloud, infrastructures) face aux acteurs américains et chinois." },
    { id: "logement_1", theme: "logement", texte: "L'encadrement des loyers devrait être généralisé et renforcé pour lutter contre la crise du logement." },
    { id: "defense_1", theme: "defense", texte: "La France devrait augmenter significativement son budget de défense, au-delà des objectifs déjà fixés." }
  ],

  candidats: [
    // ================= EXTRÊME GAUCHE =================
    {
      slug: "nathalie-arthaud",
      nom: "Nathalie Arthaud",
      parti: "Lutte Ouvrière",
      bloc: "exgauche",
      fiche: true,
      statut: "en_lice",
      sondage: { label: "~1%", niveau: "faible", tendance: "stable" },
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 1, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 0.5, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 0.5, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 0.5, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 0.5, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 1, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 1, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 0.5, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 0.5, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 0.5, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 1, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 1, source: "Elabe" }, { date: "2026-12-16", label: "16 déc.", valeur: 0.5, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 1, source: "Toluna Harris Interactive" }],
      historique: [
        { annee: 2012, resultat: "0.6%" },
        { annee: 2017, resultat: "0.6%" },
        { annee: 2022, resultat: "0.6%" }
      ],
      idees: ["Interdiction des licenciements", "Contrôle ouvrier", "Hausse des salaires"],
      age: "56 ans (née le 23 février 1970)",
      fonction_actuelle: "Porte-parole de Lutte Ouvrière depuis 2008 (succède à Arlette Laguiller) ; professeure agrégée d'économie-gestion en lycée (Aubervilliers)",
      parcours: {
        formation: "CAPES et agrégation d'économie et gestion",
        mandats: [
          "Porte-parole nationale de Lutte Ouvrière depuis 2008",
          "Candidate de LO à Pantin (Seine-Saint-Denis) aux municipales de 2026"
        ],
        faits_marquants: [
          "Candidate à la présidentielle en 2012 (0,6%), 2017 (0,6%) et 2022 (0,6%), 2027 sera sa 4e candidature",
          "A succédé à Arlette Laguiller comme principale figure de LO en 2008",
          "Poursuit son métier de professeure d'économie en parallèle de ses responsabilités politiques",
          "LO prévoit d'être présente dans environ 250 villes aux municipales de 2026, Arthaud menant la liste à Pantin"
        ]
      },
      programme: {
        economie: ["Interdiction des licenciements et du chômage", "Contrôle ouvrier sur les entreprises et les comptes des grands groupes", "Nationalisation des banques sous contrôle des travailleurs", "SMIC porté à 1 800 € net"],
        social: ["Hausse générale des salaires et pensions de 300 €", "Fin des expulsions locatives", "Retour de la retraite à 60 ans, 37,5 annuités"],
        ecologie: ["Crise écologique présentée comme conséquence du capitalisme plutôt que par des mesures techniques ciblées", "Regard favorable sur la technologie nucléaire en soi, critique de sa gestion par des entreprises capitalistes"],
        securite: ["Lutte contre l'insécurité par la lutte contre le chômage et la précarité plutôt que par la répression"],
        institutions: ["Peu de propositions institutionnelles détaillées ; priorité donnée à la question sociale"],
        europe: ["Rejet de l'Union européenne en tant que construction au service du capital", "Défense d'une union internationale des travailleurs"]
      },
      positions: {
        retraites:   { stance: "pour",    detail: "Retour de l'âge légal à 60 ans et durée de cotisation réduite à 37,5 annuités." },
        immigration: { stance: "pour",    detail: "Refuse les discours accusant les immigrés d'être responsables du chômage ou de l'insécurité ; solidarité de classe entre travailleurs français et immigrés, avec ou sans papiers." },
        europe:      { stance: "contre",  detail: "Rejette l'UE en tant qu'institution au service des marchés, prône une union internationale des travailleurs." },
        nucleaire:   { stance: "nuance",  detail: "Plutôt bienveillante sur la technologie nucléaire elle-même, mais très critique de sa gestion par des entreprises capitalistes jugées irresponsables." },
        dette:       { stance: "contre",  detail: "Refuse que la dette publique soit remboursée par les travailleurs ; estime que les grands groupes capitalistes doivent la payer intégralement." }
      },
      sources: [
        "https://www.franceinfo.fr/politique/nathalie-arthaud/",
        "https://en.wikipedia.org/wiki/Nathalie_Arthaud",
        "https://www.europe1.fr/politique/Un-programme-de-lutte-pour-Nathalie-Arthaud-916560"
      ],
      changements_ligne: [],
      promesses_bilan: [],
      fact_checks: [],
      fact_checks_note: "Aucun fact-check récent (2025-2026) d'AFP Factuel, Les Décodeurs ou CheckNews trouvé sur Nathalie Arthaud malgré plusieurs recherches, son profil est peu ciblé par le fact-checking national.",
      positions_10_sujets: {
        pouvoir_achat: { synthese: "SMIC porté à 2 200 € nets, hausse de 400 € de tous les salaires et indexation sur les prix.", direction: "hausse forte des salaires", source: { nom: "Travailleur alpin, 11 décembre 2026", url: "https://travailleur-alpin.fr/2026/12/11/presidentielle-nathalie-arthaud-lo-encore-candidate-pour-le-camp-des-travailleurs/" } },
        retraites: { synthese: "Retour à 60 ans, 37,5 annuités, +300 € sur salaires et pensions.", direction: "abaissement de l'âge légal" },
        securite: { synthese: "Peu de proposition sécuritaire spécifique ; sujet subordonné au discours de classe (refus de la stigmatisation).", direction: "non prioritaire" },
        immigration: { synthese: "Refuse toute division entre travailleurs français et immigrés (avec ou sans papiers), solidarité de classe contre les employeurs.", direction: "ouverture / solidarité de classe" },
        sante: { synthese: "Défense des services publics hospitaliers ; favorable à la dépénalisation du cannabis.", direction: "renforcement du service public" },
        ecologie: { synthese: "Rejette la fiscalité écologique jugée injuste pour les ménages ; prône une économie planifiée et nationalisée.", direction: "planification / nationalisation" },
        education: { synthese: "Défense générale des services publics d'éducation, sans mesure détaillée identifiée.", direction: "renforcement du service public" },
        europe: { synthese: "Rejette l'UE actuelle jugée capitaliste, prône une union des travailleurs européens plutôt qu'un repli souverainiste.", direction: "internationalisme, anti-UE capitaliste" },
        dette: { synthese: "Annulation de la dette publique, mise à contribution des grands groupes capitalistes, circuit du Trésor hors marchés financiers.", direction: "annulation / socialisation de la dette" },
        institutions: { synthese: "Favorable à la révocabilité des élus à tout moment ; sceptique envers les référendums (dont le RIC).", direction: "révocabilité des élus" },
        laicite: { synthese: "Opposée au port du voile qu'elle juge être un signe d'oppression des femmes, mais s'oppose à son interdiction à l'université ; argumentaire féministe plutôt que fondé sur la laïcité au sens strict.", direction: "critique féministe, non partisane d'une interdiction élargie" },
        agriculture: { synthese: "Peu de proposition agricole spécifique identifiée ; l'accent est mis sur la fin de la logique de profit imposée par les grands groupes agroalimentaires, sans remise en cause des OGM.", direction: "priorité à la lutte contre les monopoles, pas de position tranchée sur les normes" },
        numerique: { synthese: "Aucune position spécifique identifiée sur le numérique ou l'intelligence artificielle à ce stade.", direction: "non documenté" },
        logement: { synthese: "Oppose les besoins sociaux aux dépenses d'armement et pose la construction de logements comme la priorité que la société devrait servir en premier ; pas de dispositif chiffré propre identifié.", direction: "logement comme priorité sociale face aux dépenses militaires" },
        defense: { synthese: "Dénonce la hausse du budget militaire et le retour d'un service militaire, jugeant que la défense des intérêts français à l'étranger ne sert pas les classes populaires.", direction: "opposition à la hausse des dépenses militaires" }
      },
      soutiens: [
        { nom: "Lutte Ouvrière (parti)", fonction: "Organisation désignant sa candidate via vote de congrès (décembre 2025)", type: "officiel" }
      ],
      engagements: [
        { date: "2026-12-08", label: "8 décembre 2026", theme: "pouvoir_achat", resume: "Défend une hausse de 400 € de tous les salaires, indexés ensuite sur les prix.", contexte: "Déplacement à Grenoble. Elle précise ne pas présenter de programme : pour elle, ces objectifs s'obtiendront par les luttes et non par l'élection", source: { nom: "Travailleur alpin", url: "https://travailleur-alpin.fr/2026/12/11/presidentielle-nathalie-arthaud-lo-encore-candidate-pour-le-camp-des-travailleurs/" }, statut: "pris" },
        { date: "2026-12-08", label: "8 décembre 2026", theme: "defense", resume: "Refuse « un euro de plus pour la guerre » et tout envoi de jeunes dans les conflits.", contexte: "Déplacement à Grenoble", source: { nom: "Travailleur alpin", url: "https://travailleur-alpin.fr/2026/12/11/presidentielle-nathalie-arthaud-lo-encore-candidate-pour-le-camp-des-travailleurs/" }, statut: "pris" },
        { date: "2026-09-26", label: "26 septembre 2026", theme: "pouvoir_achat", resume: "Défend un SMIC à 2 200 € nets.", contexte: "Meeting à Paris", source: { nom: "Lutte ouvrière, texte du discours", url: "https://www.lutte-ouvriere.org/portail/brochures/meeting-26-septembre-2026-discours-nathalie-arthaud-197446.html" }, statut: "pris" },
        { date: "2026-09-26", label: "26 septembre 2026", theme: "autre", resume: "Répartit le travail entre tous sans baisse de salaire : si l'activité diminue, les horaires baissent pour chacun et personne n'est licencié. Lève le secret sur les comptes des entreprises.", contexte: "Meeting à Paris", source: { nom: "Lutte ouvrière, texte du discours", url: "https://www.lutte-ouvriere.org/portail/brochures/meeting-26-septembre-2026-discours-nathalie-arthaud-197446.html" }, statut: "pris" }
      ],
      quizCompatScores: {
        europe_3: -2,
        retraites_3: 2,
        retraites_1: 2, retraites_2: -2, immigration_1: -2, immigration_2: 2, securite_1: -1, securite_2: 2,
        ecologie_1: 0, ecologie_2: 1, ecologie_3: 0, laicite_1: -1, agriculture_1: 0, defense_1: -2, pouvoir_achat_1: 2, pouvoir_achat_2: -2, dette_1: -2,
        europe_1: 1, europe_2: -2, institutions_1: -1, institutions_2: 1, education_1: -1, education_2: 2, sante_1: 2
      }
    },
    {
      slug: "anasse-kazib", nom: "Anasse Kazib", parti: "Révolution permanente", bloc: "exgauche", fiche: false,
      note: "ℹ️",
      noteDetail: "Syndicaliste cheminot. N'avait pas réuni les 500 parrainages en 2022. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Candidature « ouvrière, communiste et révolutionnaire »"]
    },
    {
      slug: "selma-labib", nom: "Selma Labib", parti: "NPA-Révolutionnaires", bloc: "exgauche", fiche: false,
      note: "ℹ️",
      noteDetail: "Conductrice de bus et porte-parole de son parti, dont elle conduisait la liste aux européennes de 2024 (0,15 %). Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Interdiction des licenciements et des suppressions d'emplois"]
    },
    {
      slug: "juan-branco", nom: "Juan Branco", parti: "Sans étiquette", bloc: "exgauche", fiche: false,
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },

    // ================= GAUCHE RADICALE =================
    {
      slug: "jean-luc-melenchon",
      programme_publie: { niveau: "complet", detail: "Programme présidentiel « L'Avenir en commun », 1 069 mesures dont 238 nouvelles, publié le 6 novembre 2026. Le chiffrage est annoncé pour le début 2027.", url: "https://melenchon2027.fr/programme/livre/", verifie: "2026-11-09" },
      nom: "Jean-Luc Mélenchon",
      parti: "La France Insoumise",
      bloc: "gradicale",
      fiche: true,
      statut: "en_lice",
      sondage: { label: "~19%", niveau: "fort", tendance: "stable" },
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 14.5, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 15, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 18, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 17, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 18, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 17.5, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 19, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 19, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 18, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 16, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 20, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 17, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 17.5, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 17, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 18, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 18, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 17, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 19, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 19, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 19, source: "Toluna Harris Interactive" }],
      parrainagesPromesses: [
        { date: "2026-11-23", label: "23 novembre 2026", valeur: 250, libelle: "un peu plus de 250", origine: "presse", source: "un dirigeant de LFI au Parisien, cité par LCP : « un peu plus de la moitié » du chemin", url: "https://lcp.fr/actualites/presidentielle-2027-ou-en-sont-les-candidats-dans-leur-recolte-des-500-parrainages" }
      ],
      historique: [
        { annee: 2012, resultat: "11.1%" },
        { annee: 2017, resultat: "19.6%" },
        { annee: 2022, resultat: "22.0%" }
      ],
      idees: ["SMIC 1 700 € net", "Retraite à 60 ans pour 40 annuités", "VIe République", "Planification écologique"],
      age: "75 ans (né le 19 août 1951 à Tanger)",
      fonction_actuelle: "Coordinateur / leader de La France Insoumise ; ne détient plus de mandat électif depuis son départ de l'Assemblée nationale en 2022",
      parcours: {
        formation: "Études de philosophie et de lettres à l'université de Franche-Comté (Besançon)",
        mandats: [
          "Sénateur de l'Essonne (1986-2010)",
          "Ministre délégué à l'Enseignement professionnel sous Lionel Jospin (2000-2002)",
          "Député européen (2009-2017)",
          "Député des Bouches-du-Rhône (2017-2022)"
        ],
        faits_marquants: [
          "Militant dès mai 1968, quitte le PS en 2008 pour fonder le Parti de Gauche",
          "Fonde La France Insoumise en 2016, mouvement qu'il dirige de facto",
          "Trois candidatures à la présidentielle : 2012 (11,1%), 2017 (19,6%), 2022 (22,0%, à environ 400 000 voix du second tour)",
          "Refuse de participer à la primaire unitaire de la gauche prévue le 11 octobre 2026 et lance sa campagne à Saint-Denis"
        ]
      },
      programme: {
        economie: ["SMIC à 1 700 € net", "Tranche d'impôt marginale à 90% au-delà de 400 000 €/an", "Impôt sur la fortune climatique (~10 Md€ attendus)", "Garantie d'emploi pour les chômeurs de longue durée", "Passage progressif aux 32 heures"],
        social: ["4e édition du programme « L'Avenir en commun » (2025), élaborée de façon participative depuis 2017"],
        ecologie: ["Planification écologique et « règle verte »", "Sortie progressive du nucléaire à horizon 2045 au profit des renouvelables"],
        securite: ["Peu de nouveautés identifiées pour 2027 sur ce volet"],
        institutions: ["Passage à une VIe République via une Assemblée constituante et un référendum"],
        europe: ["Stratégie de « désobéissance européenne » aux règles jugées contraignantes (pacte de stabilité, concurrence), sans sortie formelle de l'UE", "Appel à sortir de l'OTAN et à dialoguer directement avec la Russie"]
      },
      positions: {
        retraites:   { stance: "pour",   detail: "Retraite à 60 ans, proposition constante depuis ses précédentes candidatures." },
        immigration: { stance: "pour",   detail: "Refus de la préférence nationale, accès égal aux prestations sociales pour tous les résidents légaux, parcours de régularisation pour les sans-papiers." },
        europe:      { stance: "nuance", detail: "Pas de sortie de l'UE revendiquée mais stratégie de désobéissance aux traités ; un « plan B » resté ambigu sur l'euro." },
        nucleaire:   { stance: "contre", detail: "Sortie progressive du nucléaire visée à l'horizon 2045, remplacé par les renouvelables." },
        dette:       { stance: "contre", detail: "Propose un rachat par la BCE de la dette sur les marchés et un audit citoyen pour renégocier la part jugée « illégitime », plutôt qu'une réduction stricte." }
      },
      sources: [
        "https://melenchon2027.fr/programme/livre/",
        "https://en.wikipedia.org/wiki/Jean-Luc_M%C3%A9lenchon",
        "https://www.publicsenat.fr/actualites/politique/presidentielle-2027-melenchon-et-philippe-au-coude-a-coude-pour-la-qualification-au-second-tour"
      ],
      changements_ligne: [
        { date: "7-12 novembre 2008", de: "Courant minoritaire au sein du Parti socialiste (motion C, 18,52% au congrès de Reims)", vers: "Fondation du Parti de Gauche (congrès fondateur le 1er février 2009)", contexte: "Rupture actée après le vote des motions internes du congrès de Reims, sur fond de désaccord avec l'orientation majoritaire du PS." },
        { date: "entre les programmes 2017 et 2022", de: "Sortie de l'euro envisagée comme option de repli (« Plan B ») en 2017", vers: "Stratégie de « désobéissance sélective » aux traités européens (pacte de stabilité, règles de concurrence), sans sortie automatique de l'euro", contexte: "Reformulation de la doctrine européenne ; l'issue en cas d'échec des négociations reste débattue en interne à LFI." },
        { date: "depuis 2022 (guerre en Ukraine)", de: "Critique globale de l'OTAN avec ambiguïté sur les responsabilités du conflit", vers: "Maintien de la critique de l'OTAN tout en distinguant explicitement ce sujet de la responsabilité de la Russie, attribuée à Vladimir Poutine", contexte: "Clarification rhétorique adoptée face aux accusations de complaisance envers Moscou." }
      ],
      promesses_bilan: [],
      fact_checks: [
        { affirmation: "Une publication reprise sur les réseaux sociaux affirmait que Jean-Luc Mélenchon percevait un salaire mensuel d'environ 36 000 € du fait de mandats cumulés (eurodéputé, sénateur).", quizAffirmation: "Une publication reprise sur les réseaux sociaux affirmait qu'un responsable politique percevait un salaire mensuel d'environ 36 000 € du fait de mandats cumulés (eurodéputé, sénateur).", verdict: "faux", explication: "Ce chiffre ne correspond à aucun cumul réel : son indemnité nette de député s'élève à environ 5 680 €/mois. L'infox circule depuis 2022 malgré les démentis.", mecanisme: "Rumeur ancienne, déjà démentie, qui ressurgit périodiquement sans nouvelle vérification.", sources: [{ nom: "Defacto (observatoire) / AFP Factuel", url: "https://defacto-observatoire.fr/get/Medias/Factuel/Fact-checks/Retour-d-une-infox-affirmant-que-Jean-Luc-Melenchon-gagne-un-salaire-mensuel-de-36-000/WebHome" }], date: "resurgence identifiée en 2022, réexaminée en 2026" },
        { affirmation: "Lors d'un meeting à Lyon (26 février 2026), Jean-Luc Mélenchon a évoqué la prononciation du nom « Epstein », disant vouloir dire « Epstine » car « ça fait plus russe ».", quizAffirmation: "Lors d'un meeting à Lyon (26 février 2026), un candidat a évoqué la prononciation du nom « Epstein », disant vouloir dire « Epstine » car « ça fait plus russe ».", verdict: "partiellement_vrai", explication: "La prononciation « Epstine » correspond à la prononciation anglaise réelle du nom. Les propos sont authentiques, mais leur interprétation (maladresse ou sous-entendu problématique) fait débat.", mecanisme: "Fait réel mais interprétation ajoutée après coup, utile de distinguer ce qui a été dit de ce qu'on en déduit.", sources: [{ nom: "franceinfo / Public Sénat / France 24", url: "https://www.franceinfo.fr/politique/melenchon/ah-vous-voulez-dire-epstine-pardon-ca-fait-plus-russe-jean-luc-melenchon-cree-la-polemique-lors-d-un-meeting-a-lyon_7833758.html" }], date: "27 février 2026" },
        { affirmation: "Un montage audio diffusé sur France Culture établissait un parallèle entre des propos de Jean-Luc Mélenchon et de Jean-Marie Le Pen pour suggérer une proximité avec l'antisémitisme.", quizAffirmation: "Un montage audio diffusé sur France Culture établissait un parallèle entre les propos d'un responsable politique et ceux de Jean-Marie Le Pen pour suggérer une proximité avec l'antisémitisme.", verdict: "trompeur", explication: "France Culture a reconnu avoir diffusé un extrait mensonger et s'est excusée publiquement ; LFI a saisi l'Arcom.", mecanisme: "Extrait audio tronqué ou monté pour suggérer un rapprochement qui n'existe pas dans les propos d'origine.", sources: [{ nom: "Arrêt sur images / 20 Minutes", url: "https://www.arretsurimages.net/articles/antisemitisme-face-a-le-pen-erner-diffuse-un-extrait-mensonger-sur-melenchon" }], date: "juin 2026" }
      ],
      positions_10_sujets: {
        pouvoir_achat: { synthese: "SMIC porté à 1 700 € net, réindexation des salaires sur l'inflation, blocage des prix des produits de première nécessité, écart maximal de 1 à 20 entre les salaires d'une même entreprise, passage progressif aux 32 heures.", direction: "SMIC à 1 700 € et blocage des prix" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        retraites: { synthese: "Abrogation de la réforme Borne avec retour immédiat à 62 ans, puis rétablissement de la retraite à 60 ans à taux plein pour 40 annuités de cotisation, retraites portées au niveau du SMIC, opposition à la capitalisation.", direction: "retour à 60 ans pour 40 annuités" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        securite: { synthese: "Priorité aux alternatives à l'incarcération, refus des peines planchers, autorité indépendante de contrôle de l'action policière, légalisation du cannabis.", direction: "approche non répressive" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        immigration: { synthese: "Pas de plafond chiffré à l'immigration légale, régularisation des sans-papiers, maintien de l'AME ; vote contre la loi immigration de 2024.", direction: "politique d'accueil" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        sante: { synthese: "Remboursement intégral et élargissement de la PMA, légalisation de l'aide à mourir, hausse du financement hospitalier.", direction: "renforcement du service public" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        ecologie: { synthese: "Sortie totale du nucléaire et électricité 100 % renouvelable d'ici 2060, abandon du programme EPR2 et non-prolongation des centrales au-delà de 60 ans, création d'écorégions calquées sur les bassins versants, inscription de la « règle verte » dans la Constitution.", direction: "sortie du nucléaire, 100 % renouvelable en 2060" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        education: { synthese: "60 000 recrutements immédiats dans l'Éducation nationale, opposition à l'uniforme scolaire obligatoire.", direction: "renforcement des moyens publics" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        europe: { synthese: "Stratégie de « désobéissance européenne » sans sortie formelle de l'UE, renégociation des traités (Plan A) avec application unilatérale du programme en cas d'échec (Plan B).", direction: "renégociation / désobéissance sélective" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        dette: { synthese: "Remise en cause des règles de 3% de déficit et 60% de dette du cadre européen, plaidoyer pour une souveraineté budgétaire retrouvée.", direction: "assouplissement des règles budgétaires" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        institutions: { synthese: "VIe République parlementaire, suppression du 49.3, scrutin proportionnel, référendum d'initiative citoyenne, droit de vote à 16 ans.", direction: "refonte institutionnelle profonde" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        laicite: { synthese: "A fait évoluer sa position sur le voile ces dernières années vers une lecture plus libérale, défendant la liberté d'en porter dans la rue tout en maintenant la neutralité stricte pour les agents du service public.", direction: "laïcité limitée à la sphère de l'État, liberté dans l'espace public" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        agriculture: { synthese: "Vise l'installation de 300 000 paysans, l'interdiction de l'élevage intensif et la sortie des fermes-usines, avec des prix planchers garantis pour les producteurs.", direction: "agriculture écologique et paysanne, sortie de l'élevage intensif" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        numerique: { synthese: "Dénonce une « vassalisation numérique » de la France, critique l'implantation de centres de données contrôlés par des acteurs américains exposant le pays à l'extraterritorialité du droit états-unien.", direction: "souveraineté numérique, critique des GAFAM" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        logement: { synthese: "Propose un gel des loyers de deux ans puis un encadrement à la baisse dans les zones tendues, la construction d'un million de logements sociaux en 5 ans et la rénovation de 700 000 logements par an.", direction: "encadrement renforcé des loyers, construction sociale massive" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } },
        defense: { synthese: "Propose la sortie de l'OTAN et de tout engagement dans une « défense européenne » jugée être une simple filiale de l'OTAN ; ne rejette pas par principe les hausses de budget militaire déjà engagées, mais veut réorienter les priorités vers le cyber et le spatial.", direction: "sortie de l'OTAN, réorientation des priorités militaires" , source: { nom: "L'Avenir en commun, programme de LFI, 6 novembre 2026", url: "https://melenchon2027.fr/programme/livre/" } }
      },
      soutiens: [
        { nom: "Mathilde Panot", fonction: "Présidente du groupe LFI à l'Assemblée nationale", type: "officiel" },
        { nom: "Manuel Bompard", fonction: "Coordinateur de La France Insoumise", type: "officiel" },
        { nom: "Clémence Guetté", fonction: "Députée LFI", type: "officiel" },
        { nom: "Sophia Chikirou", fonction: "Députée européenne LFI", type: "officiel" },
        { nom: "Marine Tondelier", fonction: "Secrétaire nationale des Écologistes, ancienne candidate, depuis l'accord approuvé le 13 décembre 2026", type: "officiel" },
        { nom: "Matthieu Pigasse", fonction: "Banquier d'affaires et patron de presse, appelle à une coalition menée par lui", type: "officiel" }
      ],
      engagements: [
        { date: "2026-11-19", label: "19 novembre 2026", theme: "autre", resume: "Famille : remplace les congés maternité et paternité par un congé d'accueil de l'enfant de 20 semaines, identique et obligatoire pour chacun des deux parents. L'indemnisation et le financement ne sont pas encore détaillés.", contexte: "Plan pour les droits des enfants, mesure remise en avant par son équipe le 29 décembre", source: { nom: "melenchon2027.fr, plan enfance", url: "https://melenchon2027.fr/plans-thematiques/enfance/" }, statut: "pris" },
        { date: "2026-11-06", label: "6 novembre 2026", theme: "sante", resume: "Instaure le « 100 % Sécu » : rembourse à 100 % les soins prescrits, intègre les complémentaires dans la Sécurité sociale et supprime les franchises médicales.", contexte: "Programme « L'Avenir en commun », publié le 6 novembre 2026", source: { nom: "L'Avenir en commun, À chacun selon ses besoins", url: "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1" }, statut: "pris" },
        { date: "2026-11-06", label: "6 novembre 2026", theme: "securite", resume: "Rétablit la police de proximité, démantèle les brigades anticriminalité (BAC) et les BRAV-M, et met en place un récépissé de contrôle d'identité.", contexte: "Programme « L'Avenir en commun », publié le 6 novembre 2026", source: { nom: "L'Avenir en commun, Libertés publiques et sûreté", url: "https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre2" }, statut: "pris" },
        { date: "2026-11-06", label: "6 novembre 2026", theme: "education", resume: "Rend l'école publique réellement gratuite, cantine, transport et fournitures compris, et réduit les effectifs par classe sous la moyenne européenne de 19 élèves, en commençant par les maternelles et l'éducation prioritaire.", contexte: "Programme « L'Avenir en commun », publié le 6 novembre 2026", source: { nom: "L'Avenir en commun, Élever le niveau d'éducation", url: "https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre2" }, statut: "pris" },
        { date: "2026-11-06", label: "6 novembre 2026", theme: "logement", resume: "Produit 200 000 logements publics par an pendant cinq ans, gèle les loyers puis les encadre partout, à la baisse dans les grandes villes, et porte à 30 % le seuil de logements sociaux.", contexte: "Programme « L'Avenir en commun », publié le 6 novembre 2026", source: { nom: "L'Avenir en commun, Une France sans déserts de droits", url: "https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3" }, statut: "pris" },
        { date: "2026-11-06", label: "6 novembre 2026", theme: "immigration", resume: "Régularise les travailleurs, les étudiants et les parents d'enfants scolarisés sans papiers, et garantit le droit d'asile.", contexte: "Programme « L'Avenir en commun », publié le 6 novembre 2026", source: { nom: "L'Avenir en commun, Les nouvelles coopérations", url: "https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre3" }, statut: "pris" },
        { date: "2026-11-06", label: "6 novembre 2026", theme: "defense", resume: "Se retire immédiatement du commandement intégré de l'OTAN, puis, par étapes, de l'organisation elle-même.", contexte: "Programme « L'Avenir en commun », publié le 6 novembre 2026", source: { nom: "L'Avenir en commun, Une France indépendante", url: "https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre2" }, statut: "pris" },
        {
          date: "2026-11-06", label: "6 novembre 2026", theme: "pouvoir_achat",
          resume: "Porte le SMIC à 1 700 € net, contre 1 477,93 € aujourd'hui, réindexe les salaires sur l'inflation, bloque les prix des produits de première nécessité et plafonne à 1 pour 20 l'écart de salaires dans une entreprise.",
          chiffrage: "Le ministre du Travail Jean-Pierre Farandou estime qu'un SMIC à 1 700 € net détruirait plus de 230 000 emplois ; LFI conteste ce chiffrage",
          contexte: "Publication de la cinquième édition du programme, 1 069 mesures dont 238 nouvelles",
          source: { nom: "L'Avenir en commun, programme de LFI", url: "https://melenchon2027.fr/programme/livre/" },
          statut: "pris"
        },
        {
          date: "2026-11-06", label: "6 novembre 2026", theme: "dette",
          resume: "Instaure la taxe Zucman sur les patrimoines de plus de 100 millions d'euros, élargit l'impôt sur la fortune à tous les actifs et non plus au seul immobilier, porte l'impôt sur le revenu à 14 tranches au lieu de 5, et plafonne l'héritage à 12 millions d'euros.",
          contexte: "Volet fiscal du programme L'Avenir en commun",
          source: { nom: "L'Avenir en commun, programme de LFI", url: "https://melenchon2027.fr/programme/livre/" },
          statut: "pris"
        },
        {
          date: "2026-11-07", label: "7 novembre 2026", theme: "ecologie",
          resume: "Organise la sortie totale du nucléaire pour une électricité 100 % renouvelable en 2060, abandonne le programme EPR2 et renonce à prolonger les centrales au-delà de 60 ans. Remplace les régions par des écorégions calquées sur les bassins versants et inscrit la « règle verte » dans la Constitution.",
          contexte: "Meeting du Bourget, présentation officielle du programme",
          source: { nom: "melenchon.fr, discours du Bourget", url: "https://melenchon.fr/2026/11/07/grand-meeting-du-bourget-notre-programme-de-gouvernement/" },
          statut: "pris"
        },
        {
          date: "2026-11-07", label: "7 novembre 2026", theme: "institutions",
          resume: "Convoque une assemblée constituante par référendum au titre de l'article 11 pour fonder la 6e République, supprime le 49.3 et rééquilibre les pouvoirs vers le Parlement. C'est la même voie juridique que celle retenue par Marine Le Pen pour son référendum sur l'immigration, contestée par le président du Conseil constitutionnel.",
          contexte: "Meeting du Bourget, présentation officielle du programme",
          source: { nom: "melenchon.fr, discours du Bourget", url: "https://melenchon.fr/2026/11/07/grand-meeting-du-bourget-notre-programme-de-gouvernement/" },
          statut: "pris"
        },
        {
          date: "2026-08-27", label: "27 août 2026", theme: "retraites",
          resume: "Défend un retour à 62 ans, puis à 60 ans « le plus vite possible », une mise en œuvre en deux temps là où son programme affiche les 60 ans comme objectif direct.",
          contexte: "Premier débat de la campagne, organisé par le Medef et diffusé sur LCI",
          source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/dette-publique-retraites-reindustrialisation-ce-qu-il-faut-retenir-du-premier-debat-des-principaux-candidats-a-la-presidentielle_8165342.html" },
          statut: "pris"
        },
      ],
      quizCompatScores: {
        europe_3: -2,
        retraites_3: 2,
        retraites_1: 2, retraites_2: -2, immigration_1: -2, immigration_2: 2, securite_1: -2, securite_2: 2,
        ecologie_1: -2, ecologie_2: 2, ecologie_3: 2, laicite_1: -2, agriculture_1: -2, numerique_1: 2, logement_1: 2, defense_1: 0, pouvoir_achat_1: 2, pouvoir_achat_2: -2, dette_1: -2,
        europe_1: 2, europe_2: -2, institutions_1: 2, institutions_2: 2, education_1: -1, education_2: 2, sante_1: 2
      }
    },

    // ================= GAUCHE, PRIMAIRE =================
    {
      slug: "marine-tondelier",
      programme_publie: { niveau: "complet", detail: "Programme présidentiel « Pour une prospérité écologique », 557 mesures, publié en juillet 2026 après une consultation de près de 50 000 contributions.", url: "https://marinetondelier.fr/programme-2027", verifie: "2026-11-09" },
      note: "ℹ️",
      noteDetail: "A retiré sa candidature le 13 décembre 2026, après l'approbation à 67 % des suffrages exprimés, par les adhérents des Écologistes, de l'accord de coalition avec La France insoumise. Elle soutient désormais Jean-Luc Mélenchon. Sa fiche reste en ligne pour mémoire.",
      nom: "Marine Tondelier",
      parti: "Les Écologistes",
      bloc: "gprimaire",
      fiche: true,
      statut: "retire", statutDetail: "13/12/2026, ralliement à Jean-Luc Mélenchon après le vote des adhérents des Écologistes",
      sondage: { label: "~1,5%", niveau: "faible", tendance: "stable" },
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 4, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 3, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 2, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 3.5, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 2, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 3.5, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 2.5, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 4, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 1, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 2, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 2, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 2.5, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 1.5, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 1, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 1.5, source: "Elabe" }],
      historique: [],
      idees: ["Transition écologique", "Justice sociale", "Candidature unitaire gauche"],
      age: "40 ans (née le 23 août 1986)",
      fonction_actuelle: "Secrétaire nationale des Écologistes depuis décembre 2022, candidate jusqu'au 13 décembre 2026",
      parcours: {
        formation: "Sciences Po Lille (2009, filière carrières publiques), master en management de la santé",
        mandats: [
          "Élue locale à Hénin-Beaumont (Pas-de-Calais), ville où elle a grandi",
          "Assistante parlementaire d'Aline Archimbaud puis de Cécile Duflot (2011-2017)",
          "Déléguée générale du réseau national de surveillance de la qualité de l'air (2017-2022)",
          "Secrétaire nationale des Écologistes depuis 2022 (élue avec 90,8% des voix)"
        ],
        faits_marquants: [
          "Forte médiatisation nationale à partir de 2023-2024 comme porte-parole grand public de l'écologie politique",
          "Co-initiatrice avec F. Ruffin et C. Autain de la primaire de la gauche unitaire (annoncée le 15/11/2025)",
          "Désignée candidate des Écologistes à la primaire le 8/12/2025 (86% des voix internes)",
          "Annonce en avril 2026, avec Ruffin, d'être candidate même sans primaire aboutie",
          "Première candidature à la présidentielle"
        ]
      },
      programme: {
        economie: ["« Green new deal à la française » : investissements publics et régulations environnementales", "Hausse du SMIC et indexation des bas salaires"],
        social: ["Création d'un « revenu climat » pour les ménages modestes", "Réduction du temps de travail", "« Bouclier social et environnemental » (transports, logement, alimentation)"],
        ecologie: ["Sortie progressive du nucléaire au profit des renouvelables", "Aides publiques conditionnées à l'impact environnemental et social"],
        securite: ["Approche élargie de la sécurité, au-delà du seul cadrage immigration/délinquance", "Pas de désarmement généralisé de la police, mais formation renforcée à l'usage des armes"],
        institutions: ["Passage à une VIe République plus parlementaire", "Élection de l'Assemblée à la proportionnelle intégrale"],
        europe: ["Signataire en 2023 d'un manifeste pour une Europe fédérale, forte et juste"]
      },
      positions: {
        retraites:   { stance: "pour",   detail: "S'inscrit dans la ligne de la gauche, opposée à la réforme portant l'âge à 64 ans, sans chiffrage détaillé et confirmé pour 2027." },
        immigration: { stance: "nuance", detail: "Critique le cadrage sécuritaire centré sur l'immigration porté par la droite ; pas de position chiffrée détaillée trouvée sur les politiques migratoires." },
        europe:      { stance: "pour",   detail: "Favorable à une intégration européenne renforcée et fédérale." },
        nucleaire:   { stance: "contre", detail: "Favorable à la sortie progressive du nucléaire à mesure que les renouvelables se développent." },
        dette:       { stance: "nuance", detail: "Distingue « bonne » et « mauvaise » dette ; défend une taxation des grandes fortunes plutôt qu'une réduction stricte de la dépense." }
      },
      sources: [
        "https://en.wikipedia.org/wiki/Marine_Tondelier",
        "https://reporterre.net/Presidentielle-2027-Marine-Tondelier-representera-Les-Ecologistes-a-la-primaire-de-la-gauche",
        "https://fr.wikipedia.org/wiki/Primaire_de_la_gauche_unitaire_de_2026"
      ],
      changements_ligne: [
        { date: "été 2026", de: "Ligne historique des Écologistes de prudence/réticence envers la climatisation (jugée non prioritaire face à l'urgence climatique)", vers: "Reconnaît pendant la canicule 2026 que la climatisation « devient nécessaire » et fait partie des solutions d'adaptation, tout en la jugeant inégalitaire et « pas une solution miracle »", contexte: "Inflexion assumée pendant un épisode de canicule ; propose en complément un « congé climatique » pour les travailleurs exposés à la chaleur." }
      ],
      promesses_bilan: [],
      fact_checks: [
        { affirmation: "Le 12 janvier 2025 sur RTL, Marine Tondelier a déclaré que 40% de la population de Gaza avait été exterminée depuis octobre 2023.", quizAffirmation: "Le 12 janvier 2025 sur RTL, une candidate a déclaré que 40% de la population de Gaza avait été exterminée depuis octobre 2023.", verdict: "faux", explication: "Le chiffre réel concernait une possible sous-estimation de 40% du nombre de morts selon une étude du Lancet, pas 40% de la population exterminée. Tondelier a reconnu son erreur et présenté ses excuses dès le lendemain.", mecanisme: "Deux chiffres de nature différente confondus : un taux de sous-estimation statistique devient un pourcentage de population.", sources: [{ nom: "Le JDD / Times of Israël (couverture de sa propre rectification publique)", url: "https://www.lejdd.fr/politique/40-de-la-population-de-gaza-exterminee-depuis-octobre-2023-marine-tondelier-reconnait-une-erreur-et-presente-ses-excuses-153825" }], date: "12-13 janvier 2025" }
      ],
      fact_checks_note: "Aucun fact-check dédié d'AFP Factuel, Les Décodeurs ou CheckNews spécifiquement consacré à Marine Tondelier n'a été identifié pour 2025-2026 ; le seul élément vérifiable trouvé est sa propre rectification publique, largement reprise par la presse généraliste.",
      positions_10_sujets: {
        pouvoir_achat: { synthese: "Cherche à préserver le pouvoir d'achat des classes moyennes et populaires pendant la transition écologique, via un « ISF climatique », une TVA modulée selon l'impact environnemental et une réforme de la fiscalité des transports favorisant le rail.", direction: "fiscalité écologique redistributive" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        retraites: { synthese: "S'inscrit dans la ligne de la gauche, opposée à la réforme portant l'âge à 64 ans, sans chiffrage détaillé et confirmé pour 2027.", direction: "opposition à la réforme des 64 ans" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        securite: { synthese: "Privilégie la prévention à la répression : police de proximité, justice des mineurs renforcée, insertion professionnelle plutôt que répression.", direction: "prévention / proximité" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        immigration: { synthese: "Ligne humaniste : régularisation de travailleurs sans papiers dans les métiers en tension, voies légales pour réfugiés climatiques ; conteste le lien immigration-délinquance.", direction: "accueil / régularisation" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        sante: { synthese: "50 000 recrutements hospitaliers, +15% de salaires, plan de 10 000 psychologues dans écoles et entreprises.", direction: "investissement public" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        ecologie: { synthese: "Axe central du programme : transition écologique estimée à ~140 Md€/an, articulant mitigation et adaptation.", direction: "transition renforcée" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        education: { synthese: "Cours d'écologie obligatoires dès le primaire, +20% de salaires enseignants, classes plafonnées à 20 élèves.", direction: "renforcement des moyens" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        europe: { synthese: "Ligne fédéraliste assumée, signataire d'un manifeste pour une Europe fédérale, forte et sociale.", direction: "fédéralisme européen" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        dette: { synthese: "Pas de position chiffrée officielle sur la dette ; des analyses externes pointent un risque de financement par la dette de son plan écologique.", direction: "non précisé / critiqué en externe" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        institutions: { synthese: "VIe République plus parlementaire, proportionnelle, référendum d'initiative citoyenne.", direction: "VIe République / proportionnelle" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        laicite: { synthese: "Défend une lecture libérale de la loi de 1905, centrée sur la neutralité de l'État et la liberté individuelle ; critique l'usage de la laïcité comme prétexte pour viser une religion en particulier.", direction: "laïcité libérale, opposée à l'interdiction du voile" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        agriculture: { synthese: "Propose l'interdiction des pesticides de synthèse d'ici 2030 et la généralisation du bio et du local dans la restauration scolaire, au risque de tensions avec une partie du monde agricole.", direction: "transition écologique renforcée de l'agriculture" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        numerique: { synthese: "Défend une « technodiversité » : pluralité d'outils, d'acteurs et d'infrastructures numériques, contre la concentration du secteur entre quelques multinationales, dans une logique de souveraineté et de sobriété.", direction: "diversité et souveraineté numériques contre la concentration" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        logement: { synthese: "Inscrit le droit au logement pour tous parmi les priorités communes de la gauche pour 2027, sans détail chiffré propre identifié à ce stade.", direction: "priorité au droit au logement" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } },
        defense: { synthese: "Rompt avec la tradition pacifiste écologiste : soutient un engagement militaire renforcé auprès de l'Ukraine, veut un commandement militaire européen intégré placé sous l'autorité du Conseil européen, et demande que le Parlement soit associé à la définition de la doctrine de dissuasion.", direction: "défense européenne intégrée, soutien à l'Ukraine" , source: { nom: "Pour une prospérité écologique, programme des Écologistes, juillet 2026", url: "https://marinetondelier.fr/programme-2027" } }
      },
      soutiens: [
        { nom: "Olivier Faure", fonction: "Premier secrétaire du Parti socialiste", type: "officiel" },
        { nom: "Clémentine Autain", fonction: "Députée, figure de la gauche (ex-LFI)", type: "officiel" },
        { nom: "François Ruffin", fonction: "Député, figure de la gauche (ex-LFI)", type: "officiel" },
        { nom: "Benjamin Lucas", fonction: "Député, Génération·s", type: "officiel" },
        { nom: "Sandrine Rousseau", fonction: "Députée écologiste de Paris", type: "presume, critique en interne d'une candidature autonome jugée facteur de fragmentation" }
      ],
      soutiens_note: "Liste établie pendant sa candidature et laissée pour mémoire : elle ne reflète plus les choix actuels de ces personnalités depuis son retrait, le 13 décembre 2026.",
      engagements: [
        {
          date: "2026-11-04", label: "4 novembre 2026", theme: "pouvoir_achat",
          resume: "Porte le Smic à 2 000 € brut dès 2027. Ramène la durée légale du travail à 32 heures sans perte de salaire dans les métiers pénibles et de nuit, en y conditionnant les aides aux entreprises, et expérimente la semaine de 4 jours en 32 heures pendant trois ans dans 200 entreprises volontaires.",
          contexte: "Livret thématique « Travailler mieux » de la campagne",
          source: { nom: "Les Écologistes, livret Travailler mieux", url: "https://lesecologistes.fr/document/17eu3XNpFUHgWjSZ82G4Dp/livret-travail.pdf" },
          statut: "pris"
        },
        {
          date: "2026-08-27", label: "27 août 2026", theme: "pouvoir_achat",
          resume: "Porte le SMIC à 2 000 € brut, accompagné d'un plan de soutien aux TPE et PME. Défend l'idée que le coût du travail est d'abord le revenu et le pouvoir d'achat des Français.",
          contexte: "Premier débat de la campagne, organisé par le Medef et diffusé sur LCI",
          source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/dette-publique-retraites-reindustrialisation-ce-qu-il-faut-retenir-du-premier-debat-des-principaux-candidats-a-la-presidentielle_8165342.html" },
          statut: "pris"
        }
      ],
      quizCompatScores: {
        europe_3: -2,
        retraites_1: 1, retraites_2: -1, immigration_1: -2, immigration_2: 2, securite_1: -1, securite_2: 2,
        ecologie_1: -2, ecologie_2: 2, ecologie_3: 2, laicite_1: -2, agriculture_1: -2, numerique_1: 1, logement_1: 1, defense_1: 1, pouvoir_achat_1: 2, pouvoir_achat_2: -2, dette_1: -1,
        europe_1: -2, europe_2: 2, institutions_1: 1, institutions_2: 2, education_1: -1, education_2: 2, sante_1: 2
      }
    },
    {
      slug: "francois-ruffin",
      nom: "François Ruffin",
      parti: "Debout !",
      bloc: "gprimaire",
      fiche: true,
      statut: "retire", statutDetail: "21/11/2026, faute d'une primaire de toute la gauche, sans consigne de vote",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      sondageHistorique: [],
      historique: [],
      idees: ["France populaire", "Réindustrialisation verte", "Lutte contre la pauvreté"],
      age: "51 ans (né le 18 octobre 1975 à Calais)",
      fonction_actuelle: "Député de la 1ère circonscription de la Somme (depuis 2017), fondateur du mouvement « Debout ! »",
      parcours: {
        formation: "Maîtrise de lettres puis diplôme du Centre de Formation des Journalistes (CFJ, 2002)",
        mandats: ["Député de la Somme depuis 2017, réélu en 2022 et 2024", "Aucun mandat exécutif antérieur, première candidature présidentielle"],
        faits_marquants: [
          "Fondateur en 1999 du journal Fakir, dont il reste rédacteur en chef",
          "Réalisateur du documentaire « Merci Patron ! » (2016), César du meilleur documentaire en 2017",
          "Impliqué dans le lancement du mouvement Nuit debout (2016)",
          "Proposition de loi contre les techniques d'immobilisation policières jugées dangereuses",
          "Fonde le mouvement « Debout ! » en juin 2025 et se porte candidat à la primaire de la gauche"
        ]
      },
      programme: {
        economie: ["« Buy French Act » imposant l'achat français aux administrations et entreprises publiques", "Réindustrialisation, soutien aux paysans face à la PAC", "Statut renforcé pour les « travailleurs essentiels »"],
        social: ["Rénovation énergétique gratuite pour 8 millions de passoires thermiques, financée par une taxe sur les énergies fossiles", "Retraite anticipée pour les métiers pénibles"],
        ecologie: ["« Économie de guerre climatique » : mobilisation massive des moyens publics contre le dérèglement climatique", "Référendum possible sur le mix énergétique français"],
        securite: ["Renforcement du contrôle externe de la police", "Interdiction des techniques d'immobilisation dangereuses (plaquage ventral)"],
        institutions: ["Convocation d'une Assemblée constituante pour une VIe République (selon plusieurs sources)"],
        europe: ["Critique du libre-échange européen jugé responsable de désindustrialisation", "Appel à un « retour des frontières » sur capitaux, marchandises et personnes"]
      },
      positions: {
        retraites:   { stance: "pour",   detail: "A voté la suspension de la réforme des retraites ; propose des départs anticipés pour les métiers pénibles." },
        immigration: { stance: "nuance", detail: "Se dit « hostile à l'immigration de travail », notamment dans les services à la personne, une position singulière au sein de la gauche." },
        europe:      { stance: "nuance", detail: "Ne prône pas la sortie de l'UE mais un protectionnisme assumé et une indépendance stratégique européenne portée par la France." },
        nucleaire:   { stance: "nuance", detail: "Reconnaît la place du nucléaire sans en défendre une relance massive ; propose de trancher la question par référendum." },
        dette:       { stance: "nuance", detail: "Considère la dette comme un investissement utile si elle finance des dépenses réduisant les coûts futurs (ex. rénovation énergétique)." }
      },
      sources: [
        "https://en.wikipedia.org/wiki/Fran%C3%A7ois_Ruffin",
        "https://www.lejdd.fr/politique/presidentielle-2027-francois-ruffin-se-dit-hostile-a-limmigration-de-travail-172605",
        "https://legrandcontinent.eu/fr/2026/02/25/pour-une-declaration-dindependance-la-doctrine-ruffin-sur-leurope/"
      ],
      changements_ligne: [
        { date: "15 juin 2024", de: "Groupe parlementaire La France Insoumise", vers: "Groupe Écologiste et Social", contexte: "Refus de LFI de réinvestir plusieurs députés critiques de Jean-Luc Mélenchon (dont Alexis Corbière) et le président de son mouvement local dans la Somme ; Ruffin dénonce cette mise à l'écart et quitte le groupe LFI à l'Assemblée." },
        { date: "28 juin 2025", de: "Micro-parti régional « Picardie Debout ! »", vers: "Mouvement national « Debout ! »", contexte: "Lancement officiel à Paris du mouvement Debout!, dont Ruffin devient président, en vue d'une candidature à la primaire de la gauche ou, à défaut, d'une candidature autonome." }
      ],
      promesses_bilan: [],
      fact_checks: [
        { affirmation: "François Ruffin dit reverser l'essentiel de son indemnité de député pour ne conserver que l'équivalent du SMIC.", quizAffirmation: "Un candidat, élu député, dit reverser l'essentiel de son indemnité pour ne conserver que l'équivalent du SMIC.", verdict: "trompeur", explication: "Selon une enquête sur ses revenus déclarés à la HATVP, il conserverait en réalité environ 2 800 €/mois plutôt que l'équivalent strict du SMIC (~1 100 €/mois) ; il l'a lui-même reconnu publiquement, précisant garder aussi une réserve financière personnelle.", mecanisme: "Formule résumée qui simplifie une réalité plus nuancée une fois les chiffres exacts vérifiés.", sources: [{ nom: "Marianne (enquête sur ses revenus déclarés à la HATVP)", url: "https://limportant.fr/infos-politique/1/433296" }], date: "" }
      ],
      fact_checks_note: "Aucun fact-check d'AFP Factuel, Les Décodeurs ou CheckNews trouvé sur François Ruffin. Une polémique distincte (mai 2026) sur une bande dessinée accusée de véhiculer des stéréotypes racistes a aussi nourri un repositionnement de campagne sur le thème de la probité.",
      positions_10_sujets: {
        pouvoir_achat: { synthese: "Porte-parole des « travailleurs essentiels » ; SMIC à 1 700 € nets et prime immédiate de 1 000 € financée par la taxation des plus riches.", direction: "hausse des bas salaires" },
        retraites: { synthese: "A voté la suspension de la réforme des retraites ; propose des départs anticipés pour les métiers pénibles.", direction: "suspension votée, départs anticipés pénibilité" },
        securite: { synthese: "Pas de volet sécuritaire détaillé ; recentrage de campagne sur la probité et la lutte anticorruption après la polémique sur sa BD (mai 2026).", direction: "axe probité plutôt que sécuritaire" },
        immigration: { synthese: "Controverse en mai 2026 après avoir dit vouloir limiter l'immigration de travail future tout en défendant l'accueil des personnes déjà présentes, provoquant des tensions à gauche.", direction: "distinction accueil existant / restriction flux futurs" },
        sante: { synthese: "Hausse de 20% du budget de la santé publique et recrutements massifs de soignants.", direction: "renforcement des moyens publics" },
        ecologie: { synthese: "Sortie progressive (non immédiate) du nucléaire, énergies renouvelables citoyennes, objectif -50% de CO2 d'ici 2030, chèque vert pour les ménages modestes.", direction: "transition progressive et sociale" },
        education: { synthese: "Recrutements massifs d'enseignants.", direction: "renforcement des moyens publics" },
        europe: { synthese: "Ne prône pas la sortie de l'UE mais un protectionnisme assumé et une indépendance stratégique européenne portée par la France.", direction: "protectionnisme, indépendance stratégique" },
        dette: { synthese: "Considère la dette comme un investissement utile si elle finance des dépenses réduisant les coûts futurs (ex. rénovation énergétique).", direction: "dette utile si elle finance l'avenir" },
        institutions: { synthese: "VIe République via assemblée constituante, référendum d'initiative citoyenne, scrutin proportionnel intégral.", direction: "refonte institutionnelle" },
        laicite: { synthese: "Se réclame de « la loi de 1905, toute la loi de 1905, rien que la loi de 1905 », présentée comme garantissant la liberté de culte plutôt que son interdiction ; s'est opposé aux propositions d'interdiction du voile pour les mineures.", direction: "laïcité comme liberté de culte, opposé aux interdictions élargies" },
        agriculture: { synthese: "Propose des prix planchers d'achat garantis par l'État pour chaque production agricole, fixés à partir des indicateurs de l'Observatoire des prix et des marges.", direction: "protection économique des agriculteurs par les prix" },
        numerique: { synthese: "A publiquement interrogé un modèle d'intelligence artificielle sur ses effets sur l'emploi, dans un esprit de vigilance sociale face à la désindustrialisation ; pas de proposition chiffrée identifiée.", direction: "vigilance sociale face à l'IA" },
        logement: { synthese: "Considère le logement comme « le point de blocage de la société française » ; propose de sortir le logement de la logique de marché, de généraliser l'encadrement des loyers et de réguler les locations type Airbnb.", direction: "sortie du logement de la logique de marché" },
        defense: { synthese: "Soutient le renforcement de l'aide militaire à l'Ukraine face à la Russie, mais s'oppose à l'adhésion de l'Ukraine à l'OTAN et à l'envoi de troupes françaises sur le terrain.", direction: "soutien nuancé, opposé à l'engagement direct" }
      },
      soutiens: [
        { nom: "Alexis Corbière", fonction: "Député, ex-LFI (Seine-Saint-Denis)", type: "officiel" },
        { nom: "Sébastien Jumel", fonction: "Ancien député, ex-PCF", type: "officiel" },
        { nom: "Laurent Baumel", fonction: "Parlementaire, Parti socialiste", type: "officiel" },
        { nom: "Mathieu Bosque", fonction: "Ex-LFI, ancien président du mouvement (2024-2025)", type: "officiel" }
      ],
      engagements_note: "Aucun engagement daté et sourcé relevé à ce stade de la campagne.",
      quizCompatScores: {
        europe_3: -2,
        retraites_1: 1, retraites_2: -1, immigration_1: 1, immigration_2: 1, securite_1: -1, securite_2: 1,
        ecologie_1: -1, ecologie_2: 2, ecologie_3: 2, laicite_1: -2, agriculture_1: -1, logement_1: 2, defense_1: 1, pouvoir_achat_1: 2, pouvoir_achat_2: -2, dette_1: -2,
        europe_1: 2, europe_2: -1, institutions_1: 1, institutions_2: 2, education_1: 0, education_2: 1, sante_1: 2
      }
    },
    {
      slug: "clementine-autain", nom: "Clémentine Autain", parti: "L'Après", bloc: "gprimaire", fiche: false,
      statut: "retire", statutDetail: "11/07/2026, après l'échec de la primaire unitaire de la gauche",
      sondage: { label: "< 1%", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },
    {
      slug: "lydie-massard", nom: "Lydie Massard", parti: "Union Démocr. Bretonne", bloc: "gprimaire", fiche: false,
      statut: "retire", statutDetail: "09/09/2026, après l'abandon de la primaire unitaire de la gauche",
      sondage: { label: "< 0.5%", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },

    // ================= GAUCHE HORS PRIMAIRE =================
    {
      slug: "delphine-batho",
      nom: "Delphine Batho",
      parti: "Génération Écologie",
      bloc: "ghors",
      fiche: true,
      statut: "en_lice",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      sondageHistorique: [],
      historique: [],
      idees: ["Écologie de gouvernement", "Autonomie régionale"],
      age: "53 ans (née le 23 mars 1973 à Paris)",
      fonction_actuelle: "Députée de la 2e circonscription des Deux-Sèvres et présidente de Génération Écologie depuis 2018",
      parcours: {
        formation: "Baccalauréat au lycée Henri-IV (1992), études d'histoire à Paris 7 (non achevées), ancienne administratrice territoriale",
        mandats: [
          "Députée des Deux-Sèvres depuis 2007 (5 mandats)",
          "Ministre déléguée à la Justice (mai-juin 2012)",
          "Ministre de l'Écologie, du Développement durable et de l'Énergie (2012-2013)"
        ],
        faits_marquants: [
          "Présidente du syndicat lycéen FIDL (1988-1990) puis vice-présidente de SOS Racisme (1992-1998)",
          "Nommée ministre de l'Écologie sous Hollande en 2012, limogée en 2013 après avoir critiqué publiquement le budget de son ministère",
          "Quitte le PS en 2018 pour présider Génération Écologie",
          "3e de la primaire écologiste de 2021 (22,3% des voix) avec un discours de décroissance",
          "Candidature à la présidentielle 2027 annoncée le 25 novembre 2025"
        ]
      },
      programme: {
        economie: ["Rupture avec la recherche permanente de la croissance du PIB", "Priorité aux besoins essentiels plutôt qu'à la consommation"],
        social: ["Écologie conçue comme projet de justice sociale", "Projet de « République terrestre » protectrice du quotidien"],
        ecologie: ["Sortie accélérée des énergies fossiles et sobriété énergétique", "Agriculture sans pesticides ni chimie industrielle, souveraineté alimentaire"],
        securite: ["Volet non documenté dans les sources disponibles"],
        institutions: ["Opposition au présidentialisme et à l'influence des lobbies", "Autonomie régionale renforcée"],
        europe: ["Souveraineté écologique européenne, réduction de la dépendance aux importations", "Opposée à une sortie de la France de l'UE"]
      },
      positions: {
        retraites:   { stance: "pour",   detail: "A voté pour la suspension de la réforme portant l'âge légal à 64 ans." },
        immigration: { stance: "pour",   detail: "A voté contre la loi immigration de 2023 ; opposée à la réduction de l'immigration légale et à la suppression du droit du sol." },
        europe:      { stance: "pour",   detail: "Opposée à une sortie de la France de l'UE, tout en défendant une souveraineté écologique européenne." },
        nucleaire:   { stance: "contre", detail: "S'oppose à ce que le nucléaire reste un pilier de la politique énergétique française." },
        dette:       { stance: "contre", detail: "Plutôt favorable à des plans d'investissement public majeurs pour la transition écologique, même en cas de hausse du déficit." }
      },
      sources: [
        "https://fr.wikipedia.org/wiki/Delphine_Batho",
        "https://www.assemblee-nationale.fr/dyn/deputes/PA335999",
        "https://www.franceinfo.fr/politique/eelv/l-ex-ministre-delphine-batho-candidate-a-la-presidentielle"
      ],
      changements_ligne: [
        { date: "2 mai 2018", de: "Parti socialiste", vers: "Génération Écologie", contexte: "Annonce son départ du PS après l'échec de sa candidature à la présidence du parti au congrès d'Aubervilliers ; élue présidente de Génération Écologie le 10 septembre 2018." }
      ],
      promesses_bilan: [
        { promesse: "Défendre un budget 2014 du ministère de l'Écologie à la hauteur des enjeux environnementaux", resultat: "non_tenu", detail: "Le 2 juillet 2013, elle qualifie publiquement le budget 2014 de son ministère de « mauvais » et exprime sa déception envers le gouvernement ; François Hollande met fin à ses fonctions le jour même." },
        { promesse: "Incarner une écologie « régalienne », intégrée aux fonctions centrales de l'État", resultat: "non_tenu", detail: "Son mandat s'achève après 13 mois par un limogeage, avant d'avoir pu mettre en œuvre cette vision structurelle du ministère." }
      ],
      fact_checks: [],
      fact_checks_note: "Aucun fact-check d'AFP Factuel, Les Décodeurs ou CheckNews trouvé sur Delphine Batho pour 2025-2026, ni de soutien externe nommément identifié au-delà de l'investiture unanime interne de Génération Écologie (juin 2026).",
      positions_10_sujets: {
        pouvoir_achat: { synthese: "Protection contre l'inflation et les hausses de prix de l'énergie, dans une logique de sobriété plutôt que de relance de la consommation.", direction: "protection ciblée" },
        retraites: { synthese: "Critique la réforme des 64 ans, dénonçant un cumul d'efforts demandés aux citoyens sans contrepartie de justice sociale.", direction: "opposition à la réforme" },
        securite: { synthese: "Demande le réexamen des plaintes de mineurs pour violences, citant des affaires précises comme symptômes d'un dysfonctionnement judiciaire.", direction: "renforcement protection des mineurs" },
        immigration: { synthese: "A voté contre la loi immigration de 2023 ; opposée à la réduction de l'immigration légale et à la suppression du droit du sol.", direction: "opposée à la loi immigration de 2023" },
        sante: { synthese: "Santé pensée comme indissociable de l'environnement (pollution de l'air et de l'eau, hausse des cancers).", direction: "santé environnementale" },
        ecologie: { synthese: "Fait de la décroissance le cœur explicite de son projet, jugeant la croissance du PIB incompatible avec la sécurité climatique.", direction: "décroissance assumée" },
        education: { synthese: "Éducation à la consommation responsable comme pilier de sa politique.", direction: "éducation à la consommation responsable" },
        europe: { synthese: "Opposée à une sortie de la France de l'UE, tout en défendant une souveraineté écologique européenne.", direction: "souveraineté écologique européenne" },
        dette: { synthese: "Reconnaît un problème de dette et de déficit mais refuse une résolution par l'austérité seule, plaidant pour un « compromis social et écologique ».", direction: "compromis social et écologique" },
        institutions: { synthese: "Critique le présidentialisme, l'usage du 49.3 et l'influence des lobbies ; défend l'indépendance des autorités (ex. IRSN).", direction: "anti-présidentialisme" },
        laicite: { synthese: "Revendique une application stricte et « intégrale » de la laïcité, qu'elle définit comme républicaine et anticommunautariste ; son parti a renoncé à organiser un événement en raison du port du voile par une intervenante.", direction: "laïcité stricte et intégrale" },
        agriculture: { synthese: "Positionnement écologiste résolu (présidente de Génération Écologie), cohérent avec une transition agricole exigeante, sans mesure agricole chiffrée spécifique identifiée.", direction: "transition écologique de l'agriculture" },
        numerique: { synthese: "Aucune position spécifique identifiée sur le numérique ou l'intelligence artificielle à ce stade.", direction: "non documenté" },
        logement: { synthese: "Aucune proposition détaillée sur le logement identifiée à ce stade.", direction: "non documenté" },
        defense: { synthese: "Aucune position spécifique identifiée sur la défense ou les questions militaires à ce stade.", direction: "non documenté" }
      },
      soutiens: [],
      engagements: [
        { date: "2026-11-02", label: "2 novembre 2026", theme: "institutions", resume: "Soumet au Parlement une loi de séparation des lobbies et de l'État, et met fin à la concentration des pouvoirs autour du président.", contexte: "Priorités publiées sur son site de campagne", source: { nom: "Site de campagne de Delphine Batho, la République terrestre", url: "https://www.delphinebatho.fr/priorites/la-republique-terrestre/" }, statut: "pris" },
        { date: "2026-10-08", label: "8 octobre 2026", theme: "agriculture", resume: "Retire immédiatement les autorisations des pesticides cancérigènes et perturbateurs endocriniens, et conditionne à la fin du quinquennat les aides agricoles à l'agriculture biologique et à l'agroécologie.", contexte: "Priorités publiées sur son site de campagne", source: { nom: "Site de campagne de Delphine Batho, la pleine santé", url: "https://www.delphinebatho.fr/priorites/la-pleine-sante/" }, statut: "pris" },
        { date: "2026-10-08", label: "8 octobre 2026", theme: "sante", resume: "Fait adopter une loi contre les déserts médicaux, qui régule l'installation des médecins et crée des centres de santé.", contexte: "Priorités publiées sur son site de campagne", source: { nom: "Site de campagne de Delphine Batho, la pleine santé", url: "https://www.delphinebatho.fr/priorites/la-pleine-sante/" }, statut: "pris" },
        { date: "2026-10-08", label: "8 octobre 2026", theme: "ecologie", resume: "Investit dans la sortie des énergies fossiles et la rénovation des logements, et crée une « sécurité sociale climatique » face aux dégâts des catastrophes.", contexte: "Priorités publiées sur son site de campagne", source: { nom: "Site de campagne de Delphine Batho, la sécurité climatique et la paix", url: "https://www.delphinebatho.fr/priorites/la-securite-climatique-et-la-paix/" }, statut: "pris" },
        { date: "2026-10-08", label: "8 octobre 2026", theme: "securite", resume: "Crée un ministère dédié à la sécurité civile et donne aux pompiers une loi de programmation budgétaire.", contexte: "Priorités publiées sur son site de campagne", source: { nom: "Site de campagne de Delphine Batho, la sécurité climatique et la paix", url: "https://www.delphinebatho.fr/priorites/la-securite-climatique-et-la-paix/" }, statut: "pris" }
      ],
      quizCompatScores: {
        europe_3: -2,
        retraites_1: 1, retraites_2: -1, immigration_1: -2, immigration_2: 1, securite_1: -1, securite_2: 1,
        ecologie_1: -2, ecologie_2: 2, ecologie_3: 1, laicite_1: 2, agriculture_1: -2, pouvoir_achat_1: 1, pouvoir_achat_2: -1, dette_1: -1,
        europe_1: -1, europe_2: 0, institutions_1: 0, institutions_2: 2, education_1: -1, education_2: 0, sante_1: 1
      }
    },
    {
      slug: "fabien-roussel", nom: "Fabien Roussel", parti: "PCF", bloc: "ghors", fiche: false,
      sondage: { label: "~1%", niveau: "faible", tendance: "stable" },
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 2.5, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 2.5, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 2, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 2, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 2, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 2, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 1.5, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 2, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 2, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 2, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 1.5, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 2, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 2, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 1, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 1.5, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 1, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 2, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 1, source: "Toluna Harris Interactive" }],
      historique: [], idees: []
    },
    {
      slug: "karim-bouamrane", nom: "Karim Bouamrane", parti: "PS", bloc: "ghors", fiche: false,
      statut: "retire", statutDetail: "03/12/2026, au profit de Raphaël Glucksmann",
      sondage: { label: "< 1%", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },

    // ================= GAUCHE, PRIMAIRE PS / PLACE PUBLIQUE =================
    {
      slug: "raphael-glucksmann",
      programme_publie: { niveau: "partiel", detail: "Pas encore de programme complet sur le site de campagne au 22 décembre 2026 : il doit présenter son projet le 31 janvier 2027 à Toulouse. Un premier volet, les « 100 premiers jours » de la « révolution écologique », a été présenté en conférence de presse le 9 novembre ; un second volet, sur la biodiversité, l'eau, l'agriculture et la santé, est annoncé.", url: "https://www.linfodurable.fr/presidentielle-glucksmann-prevoit-200-milliards-dinvestissements-pour-sa-revolution-ecologique", verifie: "2026-12-22" },
      nom: "Raphaël Glucksmann",
      parti: "Place publique",
      note: "★",
      noteDetail: "Désigné candidat commun du Parti socialiste, de Place publique et de la Gauche républicaine et socialiste le 11 octobre 2026, avec 79 613 voix sur 120 307 suffrages exprimés, soit 66,17 %, dès le premier tour de leur primaire.",
      bloc: "gps",
      fiche: true,
      statut: "en_lice",
      sondage: { label: "~10%", niveau: "moyen", tendance: "stable" },
      parrainagesPromesses: [
        { date: "2026-12-29", label: "29 décembre 2026", valeur: 1000, libelle: "1 000", origine: "declaration", source: "Patrick Mennucci, responsable des parrainages du candidat, à franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/candidats/l-equipe-de-campagne-de-raphael-glucksmann-annonce-avoir-enregistre-1-000-intentions-de-parrainage-en-vue-de-la-presidentielle_8348381.html" }
      ],
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 8.5, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 11, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 10, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 13, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 11, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 13, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 10, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 9, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 11, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 10, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 9, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 8, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 11, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 9, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 10, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 12, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 11.5, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 12, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 11.5, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 10, source: "Toluna Harris Interactive" }],
      historique: [],
      idees: ["Europe fédérale", "Taxation des méga-héritages", "Souveraineté technologique", "Soutien à l'Ukraine"],
      age: "47 ans (né le 15 octobre 1979 à Boulogne-Billancourt)",
      fonction_actuelle: "Député européen depuis 2019, coprésident de Place publique, candidat commun du PS, de Place publique et de la GRS",
      parcours: {
        formation: "Sciences Po Paris. Fils du philosophe André Glucksmann, il commence sa carrière comme journaliste et essayiste spécialisé dans les questions géopolitiques.",
        mandats: [
          "Conseiller du président géorgien Mikheil Saakachvili (2009-2012)",
          "Cofondateur et coprésident du mouvement Place publique (2018)",
          "Député européen depuis 2019 (réélu en 2024)",
          "Tête de liste PS–Place publique aux européennes de 2024 (13,8 % des voix)"
        ],
        faits_marquants: [
          "Journaliste et essayiste avant la politique, engagé sur les questions de démocratie et de droits humains",
          "Séjours en Géorgie puis en Ukraine, à l'origine de son engagement contre l'impérialisme russe",
          "Fonde Place publique en 2018, présenté comme une alternative entre le macronisme et la gauche radicale",
          "Mène la liste PS–Place publique aux européennes de 2024 et obtient 13,8 %, devançant la liste macroniste",
          "Présente en juin 2025 un « acte 1 » de 50 propositions centrées sur le travail, élaboré avec 200 experts et 2 000 militants",
          "Annonce sa candidature le 23 août 2026 au 20h de TF1, en passant par la primaire commune PS / Place publique"
        ]
      },
      programme: {
        economie: [
          "Hausse du SMIC et baisse de la CSG dès le 1er septembre 2027, financées par une taxation accrue des héritages de plus de 2 millions d'euros",
          "Contribution exceptionnelle sur les plus hauts patrimoines, prélevée une seule année, qui rapporterait 50 Md€ selon son livret écologique"
        ],
        social: [
          "Grande conférence salariale dans la foulée de la hausse du SMIC",
          "Abrogation de la réforme des retraites de 2023 et départs anticipés pour les métiers pénibles, sans retour à 60 ans pour tous",
          "Rénovation de 4 000 écoles primaires et de plus de 2 800 collèges et lycées chaque année"
        ],
        ecologie: [
          "200 Md€ d'investissement public sur le quinquennat et écologie inscrite dans l'article 1 de la Constitution",
          "Production d'énergie renouvelable au moins doublée d'ici 2035, réacteurs nucléaires existants prolongés, leasing social d'un million de voitures électriques"
        ],
        securite: [
          "Police de proximité tournée vers la prévention et moyens d'enquête renforcés contre le narcotrafic (projet de Place publique)",
          "Plus d'effectifs pour la justice et l'administration pénitentiaire, justice de proximité"
        ],
        institutions: [
          "Investiture du Premier ministre par l'Assemblée et motion de censure constructive, mettant fin au 49.3 (projet de Place publique)",
          "Proportionnelle, suppression des articles 16 et 40, convention citoyenne préparant une assemblée constituante"
        ],
        europe: [
          "Europe fédérale : budget de l'Union fortement augmenté, majorité qualifiée au Conseil européen (projet de Place publique)",
          "Saisie des avoirs publics russes gelés en Europe au profit de l'Ukraine"
        ]
      },
      sources: [
        "https://www.publicsenat.fr/actualites/politique/fiscalite-ecole-immigration-ce-que-propose-raphael-glucksmann",
        "https://lcp.fr/actualites/presidentielle-raphael-glucksmann-devoile-les-premieres-lignes-de-son-possible-programme",
        "https://www.france24.com/fr/info-en-continu/20260822-pr%C3%A9sidentielle-fin-du-suspens-pour-rapha%C3%ABl-glucksmann",
        "https://glucks2027.fr/wp-content/uploads/2026/11/livret_100_jours_revolution_ecologique_accessible.pdf",
        "https://monsalaire.glucks2027.fr/",
        "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf"
      ],
      changements_ligne: [],
      promesses_bilan: [],
      fact_checks: [],
      fact_checks_note: "Aucun fact-check dédié d'AFP Factuel, des Décodeurs ou de CheckNews spécifiquement consacré à Raphaël Glucksmann n'a été identifié à ce stade. Sa candidature étant récente (23 août 2026), la vérification de ses affirmations de campagne reste à venir.",
      positions_10_sujets: {
        pouvoir_achat: { synthese: "Augmente le SMIC et baisse la CSG dès le 1er septembre 2027, puis réunit une grande conférence salariale. Le financement viendrait d'une taxation accrue des héritages de plus de 2 millions d'euros, d'une réforme du pacte Dutreil et de l'imposition des plus-values latentes transmises au décès. Son simulateur chiffre le gain à environ 154 € par mois pour une personne seule payée 1 478 € nets.", direction: "hausse du SMIC et baisse de la CSG, financées par les gros héritages", source: { nom: "Simulateur de campagne de Raphaël Glucksmann, « Mon salaire avec Glucksmann »", url: "https://monsalaire.glucks2027.fr/" } },
        retraites: { synthese: "Abroge la réforme de 2023, qu'il juge injuste, mais estime « impossible » un retour à la retraite à 60 ans pour tous. Veut mettre la pénibilité au cœur du système : les métiers usants, comme les ouvriers du BTP ou les femmes de ménage, partiraient plus tôt.", direction: "abrogation de 2023, départs anticipés selon la pénibilité", source: { nom: "Capital, d'après son passage au Grand Oral de BFMTV", url: "https://www.capital.fr/votre-retraite/votre-metier-est-penible-raphael-glucksmann-propose-de-vous-faire-partir-plus-tot-a-la-retraite-1531704" } },
        securite: { synthese: "Le projet de son parti, Place publique, mise sur la prévention et une police de proximité, des moyens d'enquête renforcés contre le narcotrafic et la saisie de ses profits, plus d'effectifs pour la justice et l'administration pénitentiaire, et une convention citoyenne sur la politique des drogues, y compris la question de la légalisation du cannabis.", direction: "prévention, police de proximité, lutte contre le narcotrafic", source: { nom: "Projet de Place publique, « Acte I : notre vision pour la France »", url: "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf" } },
        immigration: { synthese: "Propose une convention citoyenne sur l'immigration : des citoyens tirés au sort, confrontés aux données démographiques, économiques et sécuritaires, dont les propositions seraient ensuite soumises au débat et au vote du Parlement.", direction: "convention citoyenne, puis vote du Parlement", source: { nom: "Public Sénat", url: "https://www.publicsenat.fr/actualites/politique/fiscalite-ecole-immigration-ce-que-propose-raphael-glucksmann" } },
        sante: { synthese: "Le projet de son parti, Place publique, veut sortir l'hôpital de la tarification à l'acte au profit d'un financement global, territorial et pluriannuel, contrer la financiarisation de la santé et bâtir des projets territoriaux de santé associant soignants, élus, usagers et État.", direction: "sortie de la tarification à l'acte à l'hôpital", source: { nom: "Projet de Place publique, « Acte I : notre vision pour la France »", url: "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf" } },
        ecologie: { synthese: "Investit 200 Md€ d'argent public sur le quinquennat, financés notamment par une contribution exceptionnelle sur les plus hauts patrimoines, prélevée une seule année, qui rapporterait 50 Md€. Inscrit l'écologie dans l'article 1 de la Constitution, veut au moins doubler la production d'énergie renouvelable d'ici 2035 et prolonger les réacteurs nucléaires existants.", direction: "investissement public massif, renouvelables et nucléaire existant", source: { nom: "Livret de campagne de Raphaël Glucksmann, « Révolution écologique : les 100 premiers jours »", url: "https://glucks2027.fr/wp-content/uploads/2026/11/livret_100_jours_revolution_ecologique_accessible.pdf" } },
        education: { synthese: "Propose un « plan de sauvetage de l'école publique » sur cinq ans : d'abord la hausse de la rémunération des enseignants, ensuite la baisse du nombre d'élèves par classe en primaire et la rénovation du bâti scolaire.", direction: "plan sur cinq ans : salaires, effectifs, bâti", source: { nom: "Public Sénat", url: "https://www.publicsenat.fr/actualites/politique/fiscalite-ecole-immigration-ce-que-propose-raphael-glucksmann" } },
        europe: { synthese: "Le projet de son parti, Place publique, défend une Europe fédérale : budget de l'Union fortement augmenté avec de nouvelles ressources propres, majorité qualifiée au Conseil européen et initiative législative pour le Parlement européen, dans un traité de refondation porté d'ici 2030.", direction: "fédéralisme européen", source: { nom: "Projet de Place publique, « Acte I : notre vision pour la France »", url: "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf" } },
        dette: { synthese: "Vise la stabilisation de la dette à l'horizon 2032 tout en investissant 200 Md€ dans la transition écologique, et promet de financer chacun de ses engagements, d'abord en faisant contribuer les plus hauts patrimoines.", direction: "stabilisation de la dette en 2032", source: { nom: "Livret de campagne de Raphaël Glucksmann, « Révolution écologique : les 100 premiers jours »", url: "https://glucks2027.fr/wp-content/uploads/2026/11/livret_100_jours_revolution_ecologique_accessible.pdf" } },
        institutions: { synthese: "Le projet de son parti, Place publique, prévoit l'investiture du Premier ministre par un vote de confiance de l'Assemblée et une motion de censure « constructive », qui mettrait fin au 49.3, la proportionnelle immédiate, la suppression des articles 16 et 40, puis une convention citoyenne préparant une assemblée constituante.", direction: "rééquilibrage vers le Parlement", source: { nom: "Projet de Place publique, « Acte I : notre vision pour la France »", url: "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf" } },
        laicite: { synthese: "Le projet de son parti, Place publique, veut garantir la laïcité à l'école, renforcer la lutte contre les dérives sectaires en redonnant des moyens à la Miviludes, et abolir progressivement les régimes dérogatoires à la loi de 1905.", direction: "laïcité scolaire, fin des régimes dérogatoires", source: { nom: "Projet de Place publique, « Acte I : notre vision pour la France »", url: "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf" } },
        agriculture: { synthese: "Le projet de son parti, Place publique, veut réformer la PAC en rompant avec les aides à l'hectare et en plafonnant les aides au profit des petites fermes, des jeunes installés et de l'agroécologie, instaurer des prix planchers rémunérateurs, s'opposer au traité avec le Mercosur et refuser les méga-bassines au profit de solutions locales négociées avec les agriculteurs.", direction: "réorientation de la PAC, prix planchers", source: { nom: "Projet de Place publique, « Acte I : notre vision pour la France »", url: "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf" } },
        numerique: { synthese: "Le projet de son parti, Place publique, veut créer une agence industrielle du numérique et de l'IA, sortir de la dépendance aux grandes plateformes en cinq ans grâce à un fonds souverain européen, interdire les réseaux sociaux aux moins de 15 ans et bannir TikTok.", direction: "souveraineté numérique et protection des mineurs", source: { nom: "Projet de Place publique, « Acte I : notre vision pour la France »", url: "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf" } },
        logement: { synthese: "Le projet de son parti, Place publique, propose un « plan Marshall » pour la construction et la rénovation de logements, l'encadrement des loyers dans les zones en grande tension, une fiscalité plus lourde sur les logements vacants et l'abrogation de la loi Kasbarian.", direction: "construction, rénovation, encadrement des loyers", source: { nom: "Projet de Place publique, « Acte I : notre vision pour la France »", url: "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf" } },
        defense: { synthese: "Le projet de son parti, Place publique, prévoit un fonds européen de défense de 500 Md€ levé par emprunt commun et réservé aux productions européennes, propose d'étendre la dissuasion nucléaire française aux partenaires de l'Union, la décision d'emploi restant française, et veut augmenter drastiquement l'aide militaire à l'Ukraine.", direction: "défense européenne par l'emprunt commun", source: { nom: "Projet de Place publique, « Acte I : notre vision pour la France »", url: "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf" } },
      },
      soutiens: [
        { nom: "Yannick Jadot", fonction: "Sénateur, ancien candidat écologiste à la présidentielle", type: "officiel" },
        { nom: "Place publique", fonction: "Mouvement dont il est coprésident", type: "officiel" },
        { nom: "Olivier Faure", fonction: "Premier secrétaire du Parti socialiste, a pris la parole à son meeting du 6 décembre 2026", type: "officiel" },
        { nom: "Bernard Cazeneuve", fonction: "Ancien Premier ministre, soutien annoncé le 18 décembre 2026", type: "officiel" },
        { nom: "Karim Bouamrane", fonction: "Maire de Saint-Ouen, retiré à son profit le 3 décembre 2026", type: "officiel" },
        { nom: "Amine Kessaci", fonction: "Élu marseillais, ancien porte-parole des Écologistes, rallié le 22 décembre 2026", type: "officiel" },
        { nom: "Jérémie Iordanoff", fonction: "Député, a quitté Les Écologistes en novembre 2026", type: "officiel" }
      ],
      soutiens_note: "Plusieurs ralliements ont suivi sa victoire à la primaire. François Hollande, lui, n'a pas annoncé de soutien.",
      engagements: [
        { date: "2026-08-23", label: "23 août 2026", theme: "education", resume: "Lance un plan de sauvetage de l'école publique sur cinq ans : hausse de la rémunération des enseignants, moins d'élèves par classe en primaire et rénovation des bâtiments.", contexte: "Annonce de sa candidature au journal de TF1", source: { nom: "Public Sénat", url: "https://www.publicsenat.fr/actualites/politique/fiscalite-ecole-immigration-ce-que-propose-raphael-glucksmann" }, statut: "pris" },
        { date: "2026-08-24", label: "24 août 2026", theme: "immigration", resume: "Organise une convention citoyenne sur l'immigration, avec des citoyens tirés au sort, dont les propositions seront soumises au débat et au vote du Parlement.", contexte: "Proposition de son livre, reprise au moment de sa candidature", source: { nom: "Public Sénat", url: "https://www.publicsenat.fr/actualites/politique/fiscalite-ecole-immigration-ce-que-propose-raphael-glucksmann" }, statut: "pris" },
        { date: "2026-08-24", label: "24 août 2026", theme: "retraites", resume: "Fait partir plus tôt ceux qui ont les carrières les plus hachées et les métiers les plus difficiles, et plus tard ceux qui ont une plus longue espérance de vie en bonne santé, sans préciser d'âge.", contexte: "Proposition de son livre, reprise au moment de sa candidature", source: { nom: "Public Sénat", url: "https://www.publicsenat.fr/actualites/politique/fiscalite-ecole-immigration-ce-que-propose-raphael-glucksmann" }, statut: "pris" },
        {
          date: "2026-11-09", label: "9 novembre 2026", theme: "ecologie",
          resume: "Engage 200 milliards d'euros d'investissements publics sur le quinquennat, financés notamment par une contribution exceptionnelle de 5 % sur les patrimoines de plus de 100 millions d'euros. Inscrit la « République écologique » dans la Constitution, veut plus que doubler la production d'énergie renouvelable d'ici 2035 tout en pérennisant le nucléaire, et propose un leasing social pour un million de voitures électriques compactes à 100 € par mois sans apport.",
          chiffrage: "Yannick Jadot évalue la contribution exceptionnelle sur les grands patrimoines à 50 milliards d'euros",
          contexte: "Conférence de presse de présentation des « 100 premiers jours de la révolution écologique »",
          source: { nom: "L'info durable (AFP)", url: "https://www.linfodurable.fr/presidentielle-glucksmann-prevoit-200-milliards-dinvestissements-pour-sa-revolution-ecologique" },
          statut: "pris"
        },
        {
          date: "2026-10-14", label: "14 octobre 2026", theme: "pouvoir_achat",
          resume: "Garantit une rémunération minimale de 1 000 € par mois pour tout stage de plus de deux mois.",
          contexte: "Vidéo publiée en réponse aux critiques sur son parcours, après la primaire de la gauche",
          source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/presidentielle-2027-glucksmann-boude-par-la-gauche-le-duel-le-pen-bardella-sous-tension-et-l-entree-en-piste-de-david-lisnard_8239339.html" },
          statut: "pris"
        },
        {
          date: "2026-09-05", label: "5 septembre 2026", theme: "agriculture",
          resume: "Annonce un « grand plan d'adaptation agricole » lors de sa visite à la foire de Châlons-en-Champagne.",
          contexte: "Foire de Châlons-en-Champagne",
          source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/raphael-glucksmann/" },
          statut: "pris"
        },
        {
          date: "2026-09-21", label: "21 septembre 2026", theme: "pouvoir_achat",
          resume: "Triple le chèque carburant pour le porter à 500 € et l'étend aux classes moyennes.",
          contexte: "Entretien sur franceinfo",
          source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/raphael-glucksmann/" },
          statut: "pris"
        },
        {
          date: "2026-10-11", label: "11 octobre 2026", theme: "autre",
          resume: "Exclut tout accord avec La France insoumise pour 2027 et se présente comme le candidat de la rupture avec l'hégémonie de Jean-Luc Mélenchon sur la gauche. Adresse en revanche des signes aux écologistes et aux communistes en parlant de révolution écologique et de justice sociale et fiscale.",
          contexte: "Discours de victoire puis journal de 20 h de France 2",
          source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261011-rapha%C3%ABl-glucksmann-officiellement-candidat-un-cap-clair-et-des-zones-d-ombre" },
          statut: "pris"
        },
        {
          date: "2026-10-11", label: "11 octobre 2026", theme: "pouvoir_achat",
          resume: "Propose de baisser la CSG pour rapprocher le salaire net du salaire brut, une mesure que ses contradicteurs à gauche jugent proche de positions libérales.",
          contexte: "Programme présenté au soir de sa désignation",
          source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261011-rapha%C3%ABl-glucksmann-officiellement-candidat-un-cap-clair-et-des-zones-d-ombre" },
          statut: "pris"
        }
      ],
      quizCompatScores: {
        europe_3: -2,
        retraites_1: -1, retraites_2: -1, immigration_1: 0, immigration_2: 1, securite_1: 0, securite_2: 0,
        ecologie_1: 0, ecologie_2: 2, ecologie_3: 2, laicite_1: 0, agriculture_1: -2, numerique_1: 2, logement_1: 2, defense_1: 2,
        pouvoir_achat_1: 1, pouvoir_achat_2: -1, dette_1: -1,
        europe_1: -2, europe_2: 2, institutions_1: 0, institutions_2: 2, education_1: 0, education_2: 1, sante_1: 2
      }
    },
    {
      slug: "olivier-faure", nom: "Olivier Faure", parti: "PS", bloc: "gps", fiche: false,
      statut: "non_retenu",
      statutDetail: "14,48 % à la primaire du 11/10/2026",
      sondage: { label: "< 1%", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },
    {
      slug: "segolene-royal", nom: "Ségolène Royal", parti: "PS", bloc: "gps", fiche: false,
      statut: "non_retenu",
      statutDetail: "7,62 % à la primaire du 11/10/2026",
      sondage: { label: "< 1%", niveau: "faible", tendance: "stable" },
      historique: [{ annee: 2007, resultat: "25.9%" }], idees: []
    },
    {
      slug: "jerome-guedj", nom: "Jérôme Guedj", parti: "PS", bloc: "gps", fiche: false,
      statut: "non_retenu",
      statutDetail: "5,83 % à la primaire du 11/10/2026",
      sondage: { label: "< 1%", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },
    {
      slug: "philippe-brun", nom: "Philippe Brun", parti: "PS", bloc: "gps", fiche: false,
      statut: "non_retenu",
      statutDetail: "écarté de la primaire le 16/09/2026",
      note: "ℹ️",
      noteDetail: "Suspendu du PS à titre conservatoire le 16 septembre 2026, à la suite d'accusations de violences portées par une ancienne collaboratrice, et de ce fait écarté de la primaire alors qu'il avait réuni les parrainages requis. Il déclare avoir appris sa suspension le matin même, ignorer les faits qui lui sont reprochés et n'avoir été entendu par aucune commission. Son recours en référé pour être réintégré a été rejeté le 23 septembre, le tribunal jugeant le bureau national compétent. Aucune décision de justice n'a été rendue sur le fond à ce jour.",
      sondage: { label: "< 0.5%", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },
    {
      slug: "emmanuel-maurel", nom: "Emmanuel Maurel", parti: "GRS", bloc: "gps", fiche: false,
      statut: "non_retenu",
      statutDetail: "5,92 % à la primaire du 11/10/2026",
      sondage: { label: "< 0.5%", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },
    {
      slug: "fabien-verdier", nom: "Fabien Verdier", parti: "Divers gauche", bloc: "gps", fiche: false,
      statut: "non_retenu",
      statutDetail: "faute de parrainages, 15/09/2026",
      note: "ℹ️",
      noteDetail: "Ancien secrétaire national du PS, qu'il a quitté vers 2017, et ancien maire de Châteaudun. N'a pas réuni les parrainages d'élus exigés avant la clôture du 15 septembre 2026 et ne figure pas parmi les cinq candidats retenus, comme en 2016, où il avait déjà échoué à ce stade.",
      sondage: { label: "< 0.5%", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },

    // ================= BLOC CENTRAL =================
    {
      slug: "edouard-philippe",
      programme_publie: { niveau: "partiel", detail: "Premier volume du programme présenté le 17 novembre 2026 et mis en ligne le lendemain sur le site de campagne, par thèmes (sécurité, justice, immigration, retraites, finances publiques, école, famille, énergie, etc.). Le volet santé a été ajouté le 26 novembre. Le logement, les outre-mer et le handicap y figurent aussi. D'autres volumes sont annoncés ; l'agriculture et la laïcité n'ont pas de page dédiée au 22 décembre 2026.", url: "https://www.edouardphilippe.fr/programme", verifie: "2026-12-22" },
      nom: "Édouard Philippe",
      parti: "Horizons",
      bloc: "centre",
      fiche: true,
      statut: "en_lice",
      sondage: { label: "~6%", niveau: "moyen", tendance: "baisse" },
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 14, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 16, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 13, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 13, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 11, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 12, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 11, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 8, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 9, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 8, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 8, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 8, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 7.5, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 6, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 7, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 7, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 6.5, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 7, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 6, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 6, source: "Toluna Harris Interactive" }],
      historique: [],
      idees: ["Règle d'or budgétaire", "Refonte école « post-Ferry »", "3 référendums", "Retraite par capitalisation"],
      age: "56 ans (né en 1970 à Rouen)",
      fonction_actuelle: "Maire du Havre (réélu le 28 mars 2026) et président-fondateur du parti Horizons",
      parcours: {
        formation: "Sciences Po Paris (1992), École nationale d'administration, promotion Marc Bloch (1995-1997)",
        mandats: [
          "Premier ministre (mai 2017 - juillet 2020)",
          "Maire du Havre depuis 2010 (réélu 2014, 2020, 2026)",
          "Député de Seine-Maritime (élu 2012)"
        ],
        faits_marquants: [
          "Passage au Conseil d'État puis directeur général de l'UMP (2002)",
          "Ancien salarié du groupe nucléaire AREVA",
          "Premier ministre le plus durable du 1er quinquennat Macron, marqué par la réforme SNCF, les Gilets jaunes et le début de la pandémie",
          "Fonde le parti Horizons en 2021, intégré à la coalition présidentielle",
          "Lance officiellement sa candidature 2027 le 5 juillet 2026 (meeting à l'Adidas Arena), première candidature à la présidentielle"
        ]
      },
      programme: {
        economie: ["Règle d'or budgétaire inscrite dans la Constitution par référendum dès le début du quinquennat, et déficit ramené sous 2,5 % du PIB à la fin du quinquennat (près de 150 Md€ d'économies)", "Aucun nouvel impôt pendant cinq ans ; 250 000 postes de fonctionnaires en moins sur le quinquennat"],
        social: ["Âge de départ porté progressivement à 65 ans et durée de cotisation à 45 ans, en moins de dix ans, avec des départs anticipés maintenus (santé, carrières longues)", "Capitalisation collective généralisée à tous les salariés, et indemnisation chômage limitée à 12 mois pour les moins de 50 ans"],
        ecologie: ["Mix énergétique fondé sur le nucléaire et les renouvelables", "Rénovation des logements, écoles, hôpitaux ; lutte contre les îlots de chaleur urbains"],
        securite: ["Rétablissement des peines planchers, peines de prison courtes dès la première infraction, 30 000 places de prison", "« État d'urgence narco » dans les zones les plus touchées par le trafic de drogue"],
        institutions: ["3 référendums : retraites/capitalisation, règle d'or budgétaire, habilitation à légiférer par ordonnances", "Refonte du système scolaire dite « post-Ferry »"],
        europe: ["Ancrage pro-européen général, sans doctrine détaillée et sourcée identifiée à ce stade"]
      },
      positions: {
        retraites:   { stance: "contre",  detail: "Porte progressivement l'âge légal à 65 ans et la durée de cotisation à 45 annuités en moins de dix ans, avec des départs anticipés maintenus pour environ un actif sur trois, et généralise une capitalisation collective." },
        immigration: { stance: "nuance",  detail: "Veut diviser par deux l'immigration légale, suspendre le regroupement familial pendant le quinquennat, dénoncer l'accord franco-algérien de 1968 et choisir l'immigration de travail par des quotas." },
        europe:      { stance: "pour",    detail: "Ancrage pro-européen dans la continuité de son passage à Matignon, sans détail doctrinal précis identifié." },
        nucleaire:   { stance: "pour",    detail: "Défend un mix articulé autour du nucléaire et des renouvelables ; ancien salarié d'AREVA." },
        dette:       { stance: "pour",    detail: "Règle d'or budgétaire inscrite dans la Constitution par référendum, et déficit ramené sous 2,5 % du PIB à la fin du quinquennat, soit près de 150 Md€ d'économies, sans nouvel impôt." },
      },
      sources: [
        "https://en.wikipedia.org/wiki/%C3%89douard_Philippe",
        "https://www.cnews.fr/france/2026-07-05/presidentielle-2027-refonte-de-lecole-justice-immigration-ce-quil-faut-retenir-du"
      ],
      changements_ligne: [
        { date: "2002", de: "Parti socialiste (soutien à Michel Rocard)", vers: "UMP (proche d'Alain Juppé)", contexte: "Militant au PS dans les années 1990 en soutenant Michel Rocard, il rallie la droite lors de la création de l'UMP en 2002 et devient directeur général des services de l'UMP jusqu'en 2004." },
        { date: "2017", de: "Les Républicains (ex-UMP)", vers: "Gouvernement Macron / bloc central", contexte: "Quitte Les Républicains pour devenir Premier ministre d'Emmanuel Macron, avant de fonder son propre parti Horizons en 2021." }
      ],
      promesses_bilan: [
        { promesse: "Réforme systémique des retraites (régime universel par points), engagement du programme Macron 2017", resultat: "non_tenu", detail: "Interrompue par la crise du Covid-19 au printemps 2020 après un long mouvement social fin 2019 ; jamais reprise sous cette forme." },
        { promesse: "Réforme de l'assurance-chômage (calcul et indemnisation)", resultat: "partiellement", detail: "Nouvelles modalités de calcul entrées en vigueur été 2019, mais les mesures les plus dures ont été suspendues par l'épidémie de Covid-19 en 2020." },
        { promesse: "Suppression progressive de la taxe d'habitation sur la résidence principale", resultat: "partiellement", detail: "Engagée dès le budget 2018 pour 80% des foyers, mais suppression totale achevée seulement en 2023, après son départ de Matignon." },
        { promesse: "Transformation de l'ISF en IFI et flat tax sur les revenus du capital", resultat: "tenu", detail: "Mesures figurant dans le budget 2018, premier budget préparé sous son autorité, appliquées dès 2018." },
        { promesse: "Réforme ferroviaire de la SNCF (fin du statut de cheminot, ouverture à la concurrence)", resultat: "tenu", detail: "Adoptée par ordonnances avant l'été 2018 malgré un mouvement de grève important." }
      ],
      fact_checks: [
        { affirmation: "Édouard Philippe propose de porter la capitalisation à 10-15% du financement des retraites en quinze ans pour aider à résorber le déficit du système par répartition.", quizAffirmation: "Un candidat propose de porter la capitalisation à 10-15% du financement des retraites en quinze ans pour aider à résorber le déficit du système par répartition.", verdict: "partiellement_vrai", explication: "Face aux déficits projetés par le Conseil d'orientation des retraites (6,6 Md€ en 2030, 15 Md€ en 2035), la proposition reste peu chiffrée sur son financement de transition, ce qui laisse une partie du problème budgétaire sans réponse précise.", mecanisme: "Objectif chiffré mis en avant sans détailler comment il serait concrètement financé.", sources: [{ nom: "Senioractu.com (à partir des projections du COR)", url: "https://www.senioractu.com/Retraites-la-mere-de-toutes-les-batailles-d-Edouard-Philippe-sera-financee-par-les-retraites_a27850.html" }], date: "6 juillet 2026" }
      ],
      fact_checks_note: "Aucun fact-check d'AFP Factuel, Les Décodeurs ou CheckNews trouvé sur Édouard Philippe pour 2025-2026. Élément factuel judiciaire notable à signaler pour la neutralité : le Parquet national financier a ouvert début mai 2026 une enquête visant Édouard Philippe pour détournement de fonds publics, favoritisme et prise illégale d'intérêts, concernant le financement (2,154 M€) d'une association gérant la « Cité numérique » du Havre ; faits contestés par l'intéressé, enquête en cours, sans mise en examen ni jugement à ce stade.",
      positions_10_sujets: {
        pouvoir_achat: { synthese: "Augmente le salaire net en redistribuant une partie des économies faites sur les retraites, le chômage et les arrêts maladie, et exonère d'impôt et de cotisations salariales les heures travaillées au-delà de 35 heures par semaine. Crée une allocation familiale unique de 350 € par mois dès le premier enfant, dégressive avec le revenu, et supprime l'impôt sur le revenu des classes moyennes pendant les trois premières années de l'enfant.", direction: "travail mieux payé, aide dès le premier enfant", source: { nom: "Programme d'Édouard Philippe, page Travail et salaires", url: "https://www.edouardphilippe.fr/programme/travail" } },
        retraites: { synthese: "Porte l'âge légal à 65 ans et la durée de cotisation à 45 annuités en moins de dix ans, avec un départ maintenu entre 60 et 64 ans pour environ un actif sur trois, et un fonds de capitalisation collectif obligatoire. Position annoncée le 29 septembre 2026 ; il défendait jusque-là le maintien à 64 ans et une capitalisation soumise à référendum.", direction: "65 ans, 45 annuités et capitalisation obligatoire", source: { nom: "Public Sénat, 29 septembre 2026", url: "https://www.publicsenat.fr/actualites/politique/retraites-edouard-philippe-sort-du-bois-et-propose-un-age-de-depart-a-65-ans" } },
        securite: { synthese: "Rétablit les peines planchers, prononce des peines de prison courtes dès la première infraction, supprime le juge d'application des peines et construit 30 000 places de prison. Crée un « état d'urgence narco » dans les zones les plus touchées, avec un usage ciblé de la reconnaissance faciale, et applique aux casseurs les mesures de prévention utilisées contre le terrorisme.", direction: "fermeté pénale", source: { nom: "Programme d'Édouard Philippe, page Sécurité", url: "https://www.edouardphilippe.fr/programme/securite" } },
        immigration: { synthese: "Divise par deux l'immigration légale, suspend le regroupement familial pendant le quinquennat, choisit l'immigration de travail par des quotas, dénonce l'accord franco-algérien de 1968, recourt à des « centres de retour » à l'étranger et rétablit la double peine.", direction: "réduction de moitié de l'immigration légale", source: { nom: "Programme d'Édouard Philippe, page Immigration", url: "https://www.edouardphilippe.fr/programme/immigration" } },
        sante: { synthese: "Impose à chaque médecin une « obligation de solidarité » d'au moins une semaine par an dans les zones qui manquent de soignants, et une régulation de l'installation si la négociation avec les médecins échoue. Forme 14 000 médecins par an, plafonne les dépassements d'honoraires et rend obligatoires la vaccination contre la grippe des soignants et des résidents d'Ehpad et celle contre les papillomavirus.", direction: "accès aux soins, régulation en dernier recours", source: { nom: "Programme d'Édouard Philippe, page Santé", url: "https://www.edouardphilippe.fr/programme/sante" } },
        ecologie: { synthese: "Mix nucléaire-renouvelables avec 6 à 8 nouveaux EPR et un plan de 80 Md€ sur 5 ans pour la rénovation thermique ; adaptation aux canicules au cœur du débat.", direction: "nucléaire et renouvelables", source: { nom: "Euronews, 9 octobre 2026", url: "https://fr.euronews.com/2026/10/09/presidentielle-2027-edouard-philippe-mise-sur-le-travail-et-la-reduction-des-depenses-publ" } },
        education: { synthese: "Augmente de 20 % en moyenne le salaire des enseignants sur le quinquennat, crée un statut d'école publique autonome pour les établissements volontaires, un soutien scolaire universel et recrée des écoles normales. Réduit la taille des classes en maternelle et en primaire, recentrée sur lire, écrire, compter, et interdit strictement le téléphone portable jusqu'au lycée.", direction: "autonomie des établissements, fondamentaux", source: { nom: "Programme d'Édouard Philippe, page École", url: "https://www.edouardphilippe.fr/programme/ecole" } },
        europe: { synthese: "Souveraineté européenne sur la technologie, la défense, l'énergie et la finance ; maintien plein dans l'OTAN plutôt qu'une armée européenne intégrée.", direction: "souveraineté européenne atlantiste" },
        dette: { synthese: "Fait adopter par référendum une règle d'or budgétaire inscrite dans la Constitution et ramène le déficit sous 2,5 % du PIB à la fin du quinquennat, soit près de 150 Md€ d'économies : moitié sur les dépenses sociales, un quart sur l'État et les collectivités, un quart attendu de la croissance. Aucun nouvel impôt pendant cinq ans, 250 000 postes de fonctionnaires en moins, trois jours de carence pour tous.", direction: "règle d'or et baisse de la dépense", source: { nom: "Programme d'Édouard Philippe, page Finances publiques", url: "https://www.edouardphilippe.fr/programme/comptes-publics" } },
        institutions: { synthese: "Dissolution de l'Assemblée dès son élection et trois référendums (retraites, règle d'or, habilitation à légiférer par ordonnances sur santé/éducation/justice).", direction: "référendums et dissolution" },
        laicite: { synthese: "Évoque une évolution du cadre de 1905 vers un « concordat » donnant à l'État un droit de regard sur l'organisation du culte musulman, une proposition contestée par des spécialistes de la laïcité comme s'écartant du principe de séparation.", direction: "révision du cadre de séparation, proposition controversée" },
        agriculture: { synthese: "Dénonce une tendance française à la « surtransposition » des réglementations européennes et défend un meilleur partage de la valeur pour que les agriculteurs vivent de leur travail, tout en maintenant des normes exigeantes dans les négociations commerciales.", direction: "allègement des surtranspositions, partage de la valeur" },
        numerique: { synthese: "Propose un « pacte européen de puissance numérique », veut faire de la France une championne de la puissance de calcul et former 100 000 ingénieurs par an ; l'intelligence artificielle doit aussi permettre de ne pas remplacer un fonctionnaire de bureau sur trois partant à la retraite.", direction: "puissance de calcul et formation d'ingénieurs", source: { nom: "Programme d'Édouard Philippe", url: "https://www.edouardphilippe.fr/programme" } },
        logement: { synthese: "Construire 4 millions de logements en dix ans, avec un moratoire de cinq ans sur les normes de construction. Supprime les « frais de notaire » pour le premier achat des moins de 35 ans, crée un prêt à taux zéro après une naissance et reverse aux maires la TVA sur les logements neufs construits dans leur commune.", direction: "choc de construction et aide au premier achat", source: { nom: "Programme d'Édouard Philippe, page Logement", url: "https://www.edouardphilippe.fr/programme/logement" } },
        defense: { synthese: "Propose une loi de programmation militaire de « massification » (plus de soldats, de munitions et de drones), le rétablissement d'un service national obligatoire et universel, avec le choix entre une option militaire et des options civiles, et 250 000 réservistes contre 45 000. Veut qu'au moins 1 % de la richesse nationale des pays de l'Union soit consacré à des armements fabriqués en Europe, soutient pleinement l'Ukraine, qui a selon lui vocation à intégrer l'OTAN, et modernise la dissuasion nucléaire.", direction: "massification des armées, service national obligatoire", source: { nom: "Programme d'Édouard Philippe, page Défense", url: "https://www.edouardphilippe.fr/programme/defense" } },
      },
      soutiens: [
        { nom: "Nathalie Kosciusko-Morizet", fonction: "Ancienne ministre (ex-UMP)", type: "officiel" },
        { nom: "Marc Ferracci", fonction: "Ministre / figure macroniste", type: "officiel" },
        { nom: "Sylvain Maillard", fonction: "Député", type: "officiel" },
        { nom: "Agnès Buzyn", fonction: "Ancienne ministre de la Santé", type: "officiel" },
        { nom: "François de Rugy", fonction: "Ancien ministre", type: "officiel" },
        { nom: "Laurent Wauquiez", fonction: "Président du groupe Droite Républicaine à l'Assemblée", type: "officiel" },
        { nom: "Maud Bregeon", fonction: "Porte-parole du gouvernement", type: "officiel" },
        { nom: "Gérald Darmanin", fonction: "Ministre de la Justice", type: "officiel" }
      ],
      engagements: [
        {
          date: "2026-11-26", label: "26 novembre 2026", theme: "sante",
          resume: "Impose à chaque médecin, généraliste ou spécialiste, au moins une semaine par an de consultations ou de gardes dans les zones qui manquent de soignants, une obligation assortie d'une sanction si elle n'est pas respectée. Si la négociation avec les médecins sur leur répartition échoue, l'installation dans les zones bien dotées sera conditionnée au départ d'un confrère. Forme 14 000 médecins par an et plafonne les dépassements d'honoraires.",
          contexte: "Présentation du volet santé de son programme, après une visite de l'Institut Curie",
          source: { nom: "Programme d'Édouard Philippe, page Santé", url: "https://www.edouardphilippe.fr/programme/sante" },
          statut: "pris"
        },
        {
          date: "2026-11-18", label: "18 novembre 2026", theme: "defense",
          resume: "Rétablit un service national obligatoire et universel, avec une option militaire et des options civiles, porte le nombre de réservistes de 45 000 à 250 000 et fait voter une loi de programmation militaire de « massification » des armées.",
          contexte: "Premier volume du programme, présenté le 17 novembre et mis en ligne le 18",
          source: { nom: "Programme d'Édouard Philippe, page Défense", url: "https://www.edouardphilippe.fr/programme/defense" },
          statut: "pris"
        },
        {
          date: "2026-11-18", label: "18 novembre 2026", theme: "pouvoir_achat",
          resume: "Exonère d'impôt et de cotisations salariales toutes les heures travaillées au-delà de 35 heures par semaine, et supprime l'impôt sur le revenu des classes moyennes pendant les trois premières années de chaque enfant.",
          contexte: "Premier volume du programme, présenté le 17 novembre et mis en ligne le 18",
          source: { nom: "Programme d'Édouard Philippe, page Travail et salaires", url: "https://www.edouardphilippe.fr/programme/travail" },
          divergence: { parRapportA: "2026-10-09", nature: "nuance", constat: "Le 9 octobre, selon Euronews, l'exonération de cotisations portait sur deux heures supplémentaires par semaine. Le programme mis en ligne l'étend à toutes les heures au-delà de 35 heures et y ajoute l'exonération d'impôt." },
          statut: "pris"
        },
        {
          date: "2026-11-18", label: "18 novembre 2026", theme: "securite",
          resume: "Rétablit les peines planchers, prononce des peines de prison courtes dès la première infraction, supprime le juge d'application des peines pour qu'une peine prononcée soit exécutée, construit 30 000 places de prison pour les peines courtes et interdit aux magistrats de se syndiquer.",
          contexte: "Premier volume du programme, présenté le 17 novembre et mis en ligne le 18",
          source: { nom: "Programme d'Édouard Philippe, page Justice", url: "https://www.edouardphilippe.fr/programme/justice" },
          statut: "pris"
        },
        {
          date: "2026-11-18", label: "18 novembre 2026", theme: "immigration",
          resume: "Suspend le regroupement familial pendant toute la durée du quinquennat, dénonce l'accord franco-algérien de 1968, rétablit la double peine pour les étrangers délinquants et recourt à des « centres de retour » à l'étranger pour exécuter les éloignements.",
          contexte: "Premier volume du programme, présenté le 17 novembre et mis en ligne le 18",
          source: { nom: "Programme d'Édouard Philippe, page Immigration", url: "https://www.edouardphilippe.fr/programme/immigration" },
          statut: "pris"
        },
        {
          date: "2026-11-18", label: "18 novembre 2026", theme: "education",
          resume: "Augmente de 20 % en moyenne le salaire des enseignants pendant le quinquennat, crée un statut d'école publique autonome pour les établissements volontaires et un soutien scolaire universel, et interdit strictement le téléphone portable à l'école, au collège et au lycée.",
          contexte: "Premier volume du programme, présenté le 17 novembre et mis en ligne le 18",
          source: { nom: "Programme d'Édouard Philippe, page École", url: "https://www.edouardphilippe.fr/programme/ecole" },
          statut: "pris"
        },
        {
          date: "2026-11-18", label: "18 novembre 2026", theme: "dette",
          resume: "Fait adopter par référendum une règle d'or budgétaire inscrite dans la Constitution, ramène le déficit sous 2,5 % du PIB à la fin du quinquennat, soit près de 150 Md€ d'économies, et s'engage à ne créer aucun nouvel impôt pendant cinq ans. Instaure trois jours de carence pour tous, dans le privé comme dans le public.",
          contexte: "Premier volume du programme, présenté le 17 novembre et mis en ligne le 18",
          source: { nom: "Programme d'Édouard Philippe, page Finances publiques", url: "https://www.edouardphilippe.fr/programme/comptes-publics" },
          statut: "pris"
        },
        {
          date: "2026-11-18", label: "18 novembre 2026", theme: "retraites",
          resume: "Ouvre un plan d'épargne retraite à chaque Français, avec un premier versement de 500 € par l'État dès le premier emploi, et confie la gestion du système de retraite aux partenaires sociaux une fois l'équilibre retrouvé.",
          contexte: "Premier volume du programme, présenté le 17 novembre et mis en ligne le 18",
          source: { nom: "Programme d'Édouard Philippe, page Retraites", url: "https://www.edouardphilippe.fr/programme/retraites" },
          statut: "pris"
        },
        {
          date: "2026-09-29", label: "29 septembre 2026", theme: "retraites",
          resume: "Porte l'âge légal à 65 ans et la durée de cotisation à 45 annuités, par étapes étalées sur moins de dix ans. Environ un actif sur trois pourrait continuer à partir entre 60 et 64 ans selon l'âge de début de carrière, la pénibilité ou l'état de santé. Y ajoute une dose de capitalisation obligatoire, via un fonds collectif alimenté par les excédents de l'Agirc-Arrco.",
          chiffrage: "30 Md€ par an selon son équipe, dont 10 pour le système de retraite et 20 pour les finances publiques",
          contexte: "Présentation de l'architecture de son projet de réforme des retraites",
          source: { nom: "Public Sénat", url: "https://www.publicsenat.fr/actualites/politique/retraites-edouard-philippe-sort-du-bois-et-propose-un-age-de-depart-a-65-ans" },
          statut: "pris"
        },
        {
          date: "2026-10-09", label: "9 octobre 2026", theme: "dette",
          resume: "Supprime environ 250 000 postes dans la fonction publique en cinq ans, en ne remplaçant qu'un départ à la retraite sur trois.",
          contexte: "Présentation de son programme",
          source: { nom: "Euronews", url: "https://fr.euronews.com/2026/10/09/presidentielle-2027-edouard-philippe-mise-sur-le-travail-et-la-reduction-des-depenses-publ" },
          statut: "pris"
        },
        {
          date: "2026-10-09", label: "9 octobre 2026", theme: "pouvoir_achat",
          resume: "Exonère de cotisations sociales deux heures supplémentaires par semaine, et remplace les allocations familiales actuelles par une allocation unique de 350 € par mois dès le premier enfant, dégressive selon l'impôt sur le revenu. Réduit par ailleurs la durée d'indemnisation du chômage de 18 à 12 mois pour les moins de 50 ans.",
          chiffrage: "Environ 1 000 € de gain annuel pour un salarié au SMIC",
          contexte: "Présentation de son programme",
          source: { nom: "Euronews", url: "https://fr.euronews.com/2026/10/09/presidentielle-2027-edouard-philippe-mise-sur-le-travail-et-la-reduction-des-depenses-publ" },
          statut: "pris"
        },
        {
          date: "2026-10-09", label: "9 octobre 2026", theme: "immigration",
          resume: "Divise par deux l'immigration légale, en visant un nombre de titres de séjour annuels « largement inférieur à 200 000 ».",
          contexte: "Présentation de son programme",
          source: { nom: "Euronews", url: "https://fr.euronews.com/2026/10/09/presidentielle-2027-edouard-philippe-mise-sur-le-travail-et-la-reduction-des-depenses-publ" },
          statut: "pris"
        },
        {
          date: "2026-10-09", label: "9 octobre 2026", theme: "ecologie",
          resume: "Crée un fonds d'adaptation au changement climatique doté de deux milliards d'euros par an.",
          contexte: "Présentation de son programme",
          source: { nom: "Euronews", url: "https://fr.euronews.com/2026/10/09/presidentielle-2027-edouard-philippe-mise-sur-le-travail-et-la-reduction-des-depenses-publ" },
          statut: "pris"
        }
      ],
      quizCompatScores: {
        europe_3: -2,
        retraites_3: 2,
        retraites_1: -2, retraites_2: 2, immigration_1: 1, immigration_2: 0, securite_1: 1, securite_2: -1,
        ecologie_1: 1, ecologie_2: 0, ecologie_3: 1, laicite_1: 1, agriculture_1: 1, numerique_1: 1, logement_1: -1, defense_1: 2, pouvoir_achat_1: -1, pouvoir_achat_2: 2, dette_1: 2,
        europe_1: -1, europe_2: 1, institutions_1: 2, institutions_2: -1, education_1: 1, education_2: 0, sante_1: 0
      }
    },
    {
      slug: "gabriel-attal",
      programme_publie: { niveau: "partiel", detail: "173 mesures annoncées et publiées sur le site de campagne, regroupées en quatre « chantiers capitaux » (école, travail et salaires, frontières, intelligence artificielle) et deux « dettes à résorber » (dette de l'État, dette écologique), chacune datée et rattachée à l'intervention où elle a été annoncée. Le site présente le programme comme encore en construction.", url: "https://attalpresident.fr/programme", verifie: "2026-11-29" },
      nom: "Gabriel Attal",
      parti: "Renaissance (EPR)",
      bloc: "centre",
      fiche: true,
      statut: "en_lice",
      sondage: { label: "~5%", niveau: "moyen", tendance: "stable" },
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 7.5, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 8, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 5, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 4, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 6, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 5.5, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 4, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 5, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 4, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 4, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 2.5, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 3, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 3, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 5, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 3, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 2, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 3, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 2, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 3, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 5, source: "Toluna Harris Interactive" }],
      historique: [],
      idees: ["« Droit au brut » / salaires", "Brevet obligatoire", "Quotas immigration", "Plan IA 20M salariés"],
      age: "37 ans (né le 16 mars 1989 à Clamart)",
      fonction_actuelle: "Président du parti Renaissance, chef de file des députés Renaissance à l'Assemblée, ancien Premier ministre (janvier-septembre 2024)",
      parcours: {
        formation: "École alsacienne (Paris), licence de droit à Assas (2010), master d'affaires publiques à Sciences Po Paris (2013)",
        mandats: [
          "Député de la 10e circonscription des Hauts-de-Seine (depuis 2017)",
          "Ministre de l'Éducation nationale et de la Jeunesse (2018-2024)",
          "Ministre des Comptes publics (2024)",
          "Premier ministre (janvier-septembre 2024)"
        ],
        faits_marquants: [
          "Plus jeune membre d'un gouvernement de la Ve République en 2018 (secrétaire d'État à 29 ans)",
          "Plus jeune Premier ministre de la Ve République, nommé en janvier 2024 à 34 ans",
          "Premier Premier ministre ouvertement homosexuel de France",
          "A porté le dossier du harcèlement scolaire et l'expérimentation de l'uniforme à l'Éducation nationale",
          "Officialise sa candidature 2027 le 22 mai 2026 et publie le livre « En homme libre » (avril 2026)"
        ]
      },
      programme: {
        economie: ["« Droit au brut » : environ 250 € nets de plus par mois au niveau du salaire médian", "150 Md€ d'économies, déficit sous 3 % avant 2032 et zéro déficit public en 2037, sans hausse d'impôts pendant cinq ans", "100 000 postes en moins dans l'État et les collectivités, sans licenciement"],
        social: ["Suppression de l'âge légal de départ au profit de la seule durée de cotisation, dans un système universel avec décote et surcote", "Un assistant médical d'intelligence artificielle pour chaque Français", "Comptes de la Sécurité sociale à l'équilibre en 2032"],
        ecologie: ["Plan « Messmer II » : part des énergies fossiles ramenée de près de 60 % à 30 % de la consommation en 2035", "Programme de 14 EPR sécurisé, avec l'objectif d'un réacteur construit par an"],
        securite: ["Excuse de minorité atténuée pour les actes les plus graves et les récidives", "Nouvelles places de prison construites par une loi d'exception, sur le modèle de Notre-Dame"],
        institutions: ["Réforme institutionnelle soumise à référendum : 350 députés et 200 sénateurs, suppression d'un échelon de collectivité", "Une journée référendaire par an sur les grands choix du pays"],
        europe: ["« États-Unis d'Europe » : fusion économique, technologique et écologique avec un noyau dur de pays volontaires", "Parapluie nucléaire français étendu pour protéger l'Europe, la dissuasion restant exclusivement française"]
      },
      positions: {
        retraites:   { stance: "nuance", detail: "Propose de supprimer la notion d'âge légal (64 ans) au profit d'un système basé sur la durée de cotisation, avec une part de capitalisation ajoutée." },
        immigration: { stance: "nuance", detail: "Quotas limitatifs par métier, origine géographique et nationalité, définis avec les partenaires sociaux puis votés par le Parlement tous les deux ans, et système à points inspiré du Canada. Veut durcir le regroupement familial." },
        europe:      { stance: "pour",   detail: "Veut bâtir des « États-Unis d'Europe » avec un noyau dur de pays volontaires, et étendre le parapluie nucléaire français pour protéger l'Europe." },
        nucleaire:   { stance: "pour",   detail: "Veut sécuriser le programme de 14 EPR avec l'objectif d'un réacteur construit par an, dans un plan « Messmer II » qui ramène les énergies fossiles à 30 % de la consommation en 2035." },
        dette:       { stance: "pour",   detail: "Effort de 150 Md€ d'économies, déficit sous 3 % avant 2032, zéro déficit en 2037, sans hausse d'impôts, et une règle d'or inscrite dans la Constitution." },
      },
      sources: [
        "https://en.wikipedia.org/wiki/Gabriel_Attal",
        "https://www.franceinfo.fr/politique/gabriel-attal/zero-deficit-en-2037-gabriel-attal-devoile-une-serie-de-mesures",
        "https://placement.meilleurtaux.com/retraite/actualites/2026-mai/plan-de-gabriel-attal-retraites-supprimer-age-legal.html"
      ],
      changements_ligne: [
        { date: "2006-2016", de: "Parti socialiste (adhérent à 17 ans, cabinet de Marisol Touraine 2012-2017)", vers: "En Marche! / Renaissance", contexte: "Identifié à l'aile réformatrice du PS avant de quitter le parti pour rejoindre En Marche! en 2016, à la veille de la présidentielle 2017." }
      ],
      promesses_bilan: [
        { promesse: "Expérimentation de l'uniforme scolaire annoncée comme ministre de l'Éducation", resultat: "partiellement", detail: "Testée uniquement dans des établissements volontaires (kit à ~200€), jamais généralisée à l'échelle nationale." },
        { promesse: "Décrets d'application de la loi immigration (dont délai de 15 jours pour l'édiction d'une OQTF)", resultat: "tenu", detail: "Décrets publiés juste avant la démission du gouvernement Attal fin août/début septembre 2024 ; l'exécution effective des OQTF reste distincte et faible." },
        { promesse: "Position sur la réduction du nombre de fonctionnaires", resultat: "retourne", detail: "Écart documenté par la presse entre sa ligne à Matignon et sa proposition de campagne 2026-2027 de supprimer 100 000 postes de fonctionnaires." },
        { promesse: "Conduire son gouvernement jusqu'à un terme normal", resultat: "non_tenu", detail: "Gouvernement mis fin par la dissolution de l'Assemblée annoncée par Emmanuel Macron le 9 juin 2024, décision pour laquelle Attal dit ne pas avoir été consulté." }
      ],
      fact_checks: [
        { affirmation: "Une campagne de promotion du livre de Gabriel Attal montrait des célébrités (Emma Watson, Cristiano Ronaldo, Rosalía) recommandant chaleureusement l'ouvrage.", quizAffirmation: "Une campagne de promotion du livre d'un candidat montrait des célébrités (Emma Watson, Cristiano Ronaldo, Rosalía) recommandant chaleureusement l'ouvrage.", verdict: "faux", explication: "Les visuels étaient entièrement générés par IA. L'équipe de campagne a reconnu une « erreur » après les critiques et retiré l'opération, expliquant qu'ils avaient été diffusés par erreur par un groupe de militants.", mecanisme: "Contenu entièrement fabriqué par IA présenté comme un témoignage réel.", sources: [{ nom: "Actualitté", url: "https://actualitte.com/article/130884/insolite/a-la-recherche-d-electeurs-gabriel-attal-soumet-la-lecture-de-son-livre-a-des-ia" }], date: "avril 2026" }
      ],
      fact_checks_note: "Aucun fact-check d'AFP Factuel, Les Décodeurs ou CheckNews trouvé sur Gabriel Attal pour 2025-2026. Une controverse adjacente distincte existe aussi sur des affirmations contestées concernant les finances locales (audition, février 2025).",
      positions_10_sujets: {
        pouvoir_achat: { synthese: "Propose un « droit au brut », présenté comme un treizième mois pour les classes moyennes qui travaillent : environ 250 € nets de plus par mois au niveau du salaire médian, financé selon lui à l'euro près. S'engage à n'augmenter aucun impôt pendant cinq ans.", direction: "hausse du salaire net", source: { nom: "Programme de Gabriel Attal, mesure « Droit au brut : un treizième mois pour les classes moyennes qui travaillent »", url: "https://attalpresident.fr/programme/mesures/droit-au-brut" } },
        retraites: { synthese: "Supprime l'âge légal de départ et ne garde que la durée de cotisation, dans un système universel avec décote et surcote : chacun choisit de partir plus tôt avec une pension moins élevée ou de travailler plus longtemps. Ajoute une part de capitalisation, fléchée vers l'innovation.", direction: "durée de cotisation, sans âge légal", source: { nom: "Programme de Gabriel Attal, mesure « Retraites : supprimer l'âge légal au profit de la durée de cotisation »", url: "https://attalpresident.fr/programme/mesures/retraite-duree-cotisation" } },
        securite: { synthese: "Atténue l'excuse de minorité pour les actes les plus graves et les récidives, prévoit la comparution immédiate des mineurs et fait construire de nouvelles places de prison par une loi d'exception, sur le modèle de celle qui a permis de reconstruire Notre-Dame.", direction: "fermeté pénale, y compris pour les mineurs", source: { nom: "Programme de Gabriel Attal, mesure « Fin de l'excuse de minorité pour les actes les plus graves »", url: "https://attalpresident.fr/programme/mesures/excuse-de-minorite-attenuee" } },
        immigration: { synthese: "Veut des quotas limitatifs par métier, origine géographique et nationalité, définis avec les partenaires sociaux puis votés par le Parlement tous les deux ans, un système à points inspiré du Canada et un regroupement familial durci. Propose d'inscrire une « préférence travail » dans la Constitution.", direction: "immigration choisie, quotas et système à points", source: { nom: "Programme de Gabriel Attal, mesure « Définir des quotas migratoires révisés tous les deux ans »", url: "https://attalpresident.fr/programme/mesures/quotas-migratoires-revises" } },
        sante: { synthese: "Propose un assistant médical d'intelligence artificielle pour chaque Français, en appui des médecins et non à leur place, et veut ramener les comptes de la Sécurité sociale à l'équilibre en 2032, notamment par un plan contre la dérive des arrêts maladie.", direction: "IA en appui des soins, équilibre des comptes", source: { nom: "Programme de Gabriel Attal, mesure « Un assistant médical IA pour chaque Français »", url: "https://attalpresident.fr/programme/mesures/assistant-medical-ia" } },
        ecologie: { synthese: "Plan « Messmer II » : la part des énergies fossiles, près de 60 % de la consommation, descendrait à 40 % en 2030 et à 30 % en 2035, avant la neutralité carbone en 2050. Sécurise le programme de 14 EPR et vise une électricité autour de 75 € le mégawattheure pour le nouveau nucléaire.", direction: "électrification et nucléaire", source: { nom: "Programme de Gabriel Attal, mesure « Réduire notre dépendance énergétique »", url: "https://attalpresident.fr/programme/mesures/plan-messmer-2" } },
        education: { synthese: "Veut rétablir les mesures du « Choc des savoirs », augmenter les enseignants de 200 € nets par mois dès 2027 et jusqu'à 500 € en milieu de carrière, et ramener les classes du primaire à moins de vingt élèves en moyenne d'ici cinq ans grâce à la baisse démographique.", direction: "exigence et revalorisation des enseignants", source: { nom: "Programme de Gabriel Attal, chantier capital « École »", url: "https://attalpresident.fr/programme/education" } },
        europe: { synthese: "Veut bâtir des « États-Unis d'Europe » : une fusion économique, technologique et écologique avec un noyau dur de pays volontaires, dès le premier jour.", direction: "intégration européenne renforcée", source: { nom: "Programme de Gabriel Attal, mesure « Bâtir les États-Unis d'Europe »", url: "https://attalpresident.fr/programme/mesures/etats-unis-d-europe" } },
        dette: { synthese: "Demande un effort de 150 Md€ d'économies : déficit sous 3 % avant 2032, comptes de la Sécurité sociale à l'équilibre en 2032 et zéro déficit public en 2037. Supprime 100 000 postes dans l'État et les collectivités sans licenciement, n'augmente aucun impôt pendant cinq ans et inscrit une règle d'or dans la Constitution.", direction: "zéro déficit en 2037", source: { nom: "Programme de Gabriel Attal, « dette à résorber » sur la dette de l'État", url: "https://attalpresident.fr/programme/dette-de-letat" } },
        institutions: { synthese: "Veut soumettre par référendum une réforme institutionnelle qu'il présente comme la plus importante depuis 1958 : 350 députés au lieu de 577, 200 sénateurs au lieu de 348, un échelon de collectivité supprimé, des recours administratifs limités à dix-huit mois. Instaure une journée référendaire par an.", direction: "réforme institutionnelle par référendum", source: { nom: "Programme de Gabriel Attal, mesure « Soumettre une réforme institutionnelle par référendum »", url: "https://attalpresident.fr/programme/mesures/reforme-institutionnelle-referendum" } },
        laicite: { synthese: "A interdit le port de l'abaya à l'école durant son passage au ministère de l'Éducation nationale au nom de la neutralité religieuse ; son parti a par ailleurs porté des propositions d'extension de l'interdiction du voile dans l'espace public pour les mineures.", direction: "laïcité stricte, favorable à des interdictions élargies" },
        agriculture: { synthese: "Veut des prix planchers indexés sur les coûts de production pour le lait, la viande et les céréales, avec une contractualisation pluriannuelle de trois à cinq ans, et refuse le traité avec le Mercosur.", direction: "prix planchers et protection des filières", source: { nom: "Programme de Gabriel Attal, mesure « Des prix planchers indexés sur les coûts de production »", url: "https://attalpresident.fr/programme/mesures/prix-planchers-agricoles" } },
        numerique: { synthese: "Veut faire de la France la première puissance européenne de l'intelligence artificielle, former tous les Français à l'IA, de l'école primaire à la reconversion, comme « une nouvelle forme d'alphabétisation », et garantir la stabilité des prix de l'électricité pendant cinq ans pour attirer les centres de calcul.", direction: "formation universelle à l'IA", source: { nom: "Programme de Gabriel Attal, mesure « Former tous les Français à l'intelligence artificielle »", url: "https://attalpresident.fr/programme/mesures/former-tous-francais-ia" } },
        logement: { synthese: "Propose une loi de programmation pour le logement sur cinq ans, d'abord pour la rénovation énergétique, avec trois objectifs : relancer la construction, rénover durablement et former les artisans du bâtiment.", direction: "loi de programmation sur cinq ans", source: { nom: "Programme de Gabriel Attal, mesure « Une loi de programmation pour le logement sur cinq ans »", url: "https://attalpresident.fr/programme/mesures/loi-programmation-logement" } },
        defense: { synthese: "Veut étendre le parapluie nucléaire français pour protéger l'Europe, la dissuasion restant exclusivement française, créer un « dôme de fer » européen contre les missiles et les drones, et sanctuariser les budgets et les effectifs du régalien.", direction: "dissuasion étendue à l'Europe", source: { nom: "Programme de Gabriel Attal, mesure « Étendre le parapluie nucléaire français pour protéger l'Europe »", url: "https://attalpresident.fr/programme/mesures/bouclier-antimissile-parapluie-nucleaire" } },
      },
      soutiens: [
        { nom: "Conseil national de Renaissance", fonction: "Instance du parti (motion votée à 91% appelant Attal à se déclarer candidat)", type: "officiel" },
        { nom: "Prisca Thévenot", fonction: "Cadre du parti Renaissance", type: "officiel" },
        { nom: "Franck Riester", fonction: "Député, initiateur d'une tribune de ~500 élus locaux", type: "officiel" },
        { nom: "François Bayrou", fonction: "Président du MoDem, ex-Premier ministre, ne s'est positionné pour aucun des deux candidats du bloc central", type: "presume" }
      ],
      soutiens_note: "Gérald Darmanin, un temps cité comme indécis entre Gabriel Attal et Édouard Philippe, a officialisé son soutien à ce dernier le 17 août 2026, il ne figure donc pas parmi les soutiens d'Attal.",
      engagements: [
        { date: "2026-12-02", label: "2 décembre 2026", theme: "logement", resume: "Étend à tous les locataires la garantie de l'État : en cas d'impayé, l'État paie le propriétaire, puis se charge de recouvrer la dette.", contexte: "Mesure publiée sur son site de campagne", source: { nom: "Site de campagne de Gabriel Attal, garantie universelle des loyers", url: "https://attalpresident.fr/programme/mesures/garantie-universelle-des-loyers" }, statut: "pris" },
        { date: "2026-12-02", label: "2 décembre 2026", theme: "defense", resume: "Porte le budget de la défense à 3 % du PIB d'ici 2032, puis à 3,5 % en 2035.", contexte: "Mesure publiée sur son site de campagne", source: { nom: "Site de campagne de Gabriel Attal, effort de défense", url: "https://attalpresident.fr/programme/mesures/effort-de-defense-3-pour-cent-2032-3-5-pour-cent-2035" }, statut: "pris" },
        { date: "2026-08-02", label: "2 août 2026", theme: "securite", resume: "Supprime les remises de peine, ainsi que les aménagements de peine pour les multirécidivistes.", contexte: "Mesure publiée sur son site de campagne", source: { nom: "Site de campagne de Gabriel Attal, remises de peine", url: "https://attalpresident.fr/programme/mesures/supprimer-juge-application-peines" }, statut: "pris" },
        {
          date: "2026-09-24", label: "24 septembre 2026", theme: "sante",
          resume: "Propose un assistant médical d'intelligence artificielle pour chaque Français, en appui des médecins et sans les remplacer, pour obtenir un premier conseil et être mieux orienté dans le parcours de soins.",
          contexte: "Entretien à Politico",
          source: { nom: "Programme de Gabriel Attal, mesure « Un assistant médical IA pour chaque Français »", url: "https://attalpresident.fr/programme/mesures/assistant-medical-ia" },
          statut: "pris"
        },
        {
          date: "2026-09-23", label: "23 septembre 2026", theme: "ecologie",
          resume: "Présente un plan « Messmer II » : part des énergies fossiles ramenée de près de 60 % à 40 % de la consommation en 2030 et à 30 % en 2035, programme de 14 EPR sécurisé avec l'objectif d'un réacteur construit par an.",
          contexte: "Conférence avec des économistes",
          source: { nom: "Programme de Gabriel Attal, mesure « Réduire notre dépendance énergétique »", url: "https://attalpresident.fr/programme/mesures/plan-messmer-2" },
          statut: "pris"
        },
        {
          date: "2026-09-17", label: "17 septembre 2026", theme: "europe",
          resume: "Veut bâtir des « États-Unis d'Europe » par une fusion économique, technologique et écologique avec un noyau dur de pays européens volontaires.",
          contexte: "Discours de Reims",
          source: { nom: "Programme de Gabriel Attal, mesure « Bâtir les États-Unis d'Europe »", url: "https://attalpresident.fr/programme/mesures/etats-unis-d-europe" },
          statut: "pris"
        },
        {
          date: "2026-09-06", label: "6 septembre 2026", theme: "immigration",
          resume: "Propose des quotas migratoires limitatifs, par métier, origine géographique et nationalité, définis avec les partenaires sociaux puis votés par le Parlement et révisés tous les deux ans.",
          contexte: "Sur BFMTV",
          source: { nom: "Programme de Gabriel Attal, mesure « Définir des quotas migratoires révisés tous les deux ans »", url: "https://attalpresident.fr/programme/mesures/quotas-migratoires-revises" },
          statut: "pris"
        },
        {
          date: "2026-09-01", label: "1er septembre 2026", theme: "education",
          resume: "Augmente les enseignants de 200 € nets par mois dès la rentrée 2027, jusqu'à 500 € nets en milieu de carrière.",
          contexte: "Sur France 2",
          source: { nom: "Programme de Gabriel Attal, mesure « 200 à 500 euros nets de plus par mois pour les enseignants »", url: "https://attalpresident.fr/programme/mesures/revalorisation-salaires-professeurs" },
          statut: "pris"
        },
        {
          date: "2026-08-02", label: "2 août 2026", theme: "institutions",
          resume: "Soumettra par référendum une réforme institutionnelle qu'il présente comme la plus importante depuis 1958, avec 350 députés au lieu de 577 et 200 sénateurs au lieu de 348, et instaurera une journée référendaire par an.",
          contexte: "Entretien au JDD",
          source: { nom: "Programme de Gabriel Attal, mesure « Soumettre une réforme institutionnelle par référendum »", url: "https://attalpresident.fr/programme/mesures/reforme-institutionnelle-referendum" },
          statut: "pris"
        },
        {
          date: "2026-07-22", label: "22 juillet 2026", theme: "pouvoir_achat",
          resume: "Propose un « droit au brut » : environ 250 € nets de plus par mois au niveau du salaire médian, l'équivalent d'un treizième mois pour les classes moyennes qui travaillent.",
          contexte: "Entretien au Télégramme",
          source: { nom: "Programme de Gabriel Attal, mesure « Droit au brut : un treizième mois pour les classes moyennes qui travaillent »", url: "https://attalpresident.fr/programme/mesures/droit-au-brut" },
          statut: "pris"
        },
        {
          date: "2026-07-03", label: "3 juillet 2026", theme: "dette",
          resume: "Demande un effort de 150 Md€ d'économies et supprime 100 000 postes dans l'État et les collectivités, par départs volontaires et non-remplacement, sans licenciement. Vise l'équilibre de la Sécurité sociale en 2032 et zéro déficit public en 2037.",
          contexte: "Entretien au Parisien",
          source: { nom: "Programme de Gabriel Attal, mesure « Cent mille postes en moins dans l'État et les collectivités »", url: "https://attalpresident.fr/programme/mesures/cent-mille-postes-en-moins" },
          statut: "pris"
        },
        {
          date: "2026-08-27", label: "27 août 2026", theme: "retraites",
          resume: "Propose un « nouveau système universel » fondé sur la durée de cotisation plutôt que sur un âge légal.",
          contexte: "Premier débat de la campagne, organisé par le Medef et diffusé sur LCI",
          source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/dette-publique-retraites-reindustrialisation-ce-qu-il-faut-retenir-du-premier-debat-des-principaux-candidats-a-la-presidentielle_8165342.html" },
          statut: "pris"
        },
      ],
      quizCompatScores: {
        europe_3: -2,
        retraites_3: -2,
        retraites_1: -1, retraites_2: 2, immigration_1: 0, immigration_2: -1, securite_1: 0, securite_2: 0,
        ecologie_1: 2, ecologie_2: -1, ecologie_3: 1, laicite_1: 2, agriculture_1: 1, numerique_1: 2, logement_1: -1, defense_1: 1, pouvoir_achat_1: -1, pouvoir_achat_2: 1, dette_1: 2,
        europe_1: -2, europe_2: 1, institutions_1: 0, institutions_2: -1, education_1: 1, education_2: 0, sante_1: -1
      }
    },

    // ================= DROITE =================
    {
      slug: "bruno-retailleau",
      programme_publie: { niveau: "partiel", detail: "Projet de 133 mesures publié sur le site de campagne, classé par thèmes (institutions, éducation, travail, retraites, immigration, électricité, agriculture, logement, intelligence artificielle, comptes publics, etc.), avec un chiffrage détaillé et des livrets thématiques.", url: "https://www.avecretailleau.fr/projet", verifie: "2026-11-29" },
      nom: "Bruno Retailleau",
      parti: "Les Républicains",
      bloc: "droite",
      fiche: true,
      statut: "en_lice",
      sondage: { label: "~3%", niveau: "faible", tendance: "stable" },
      parrainagesPromesses: [
        { date: "2026-12-29", label: "29 décembre 2026", valeur: 1000, libelle: "plus de 1 000", origine: "declaration", source: "l'entourage du candidat, à France Inter", url: "https://www.franceinfo.fr/elections/presidentielle/candidats/l-equipe-de-campagne-de-raphael-glucksmann-annonce-avoir-enregistre-1-000-intentions-de-parrainage-en-vue-de-la-presidentielle_8348381.html" }
      ],
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 8.5, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 7, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 7, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 7.5, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 7, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 6, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 4, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 6, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 4, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 4, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 5, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 3, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 3, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 4, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 2, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 3, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 2.5, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 3, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 2.5, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 3, source: "Toluna Harris Interactive" }],
      historique: [],
      idees: ["Fermeté sécuritaire", "1M logements en 5 ans", "Suppression ZAN", "Immigration restrictive"],
      age: "66 ans (né le 20 novembre 1960 à Cholet)",
      fonction_actuelle: "Sénateur de la Vendée et président des Républicains depuis mai 2025",
      parcours: {
        formation: "Institut d'études politiques de Paris (Sciences Po Paris)",
        mandats: [
          "Conseiller général de la Vendée (1988-2015)",
          "Sénateur de la Vendée (depuis 2004)",
          "Président du conseil général de la Vendée (2010-2015) puis du conseil régional des Pays de la Loire (2016-2017)",
          "Ministre d'État, ministre de l'Intérieur (septembre 2024 - octobre 2025)"
        ],
        faits_marquants: [
          "Longtemps proche de Philippe de Villiers avant de rejoindre l'UMP puis LR",
          "Nommé ministre de l'Intérieur en septembre 2024, ligne très ferme sur l'immigration et l'ordre public",
          "Élu président de LR en mai 2025",
          "Désigné candidat officiel de LR pour 2027 avec 73,8% des voix des adhérents (avril 2026)"
        ]
      },
      programme: {
        economie: ["197 Md€ d'économies en 2032, dont 146 Md€ pour réduire le déficit (2,2 % du PIB en 2032) et 51 Md€ rendus aux ménages et aux entreprises", "Baisse des cotisations de 30 Md€ par an, dont environ 500 € nets par an pour un salarié au salaire médian"],
        social: ["Départ possible dès 63 ans avec une décote, taux plein à 65 ans pour tous, et suppression du « couperet » des 67 ans", "Capitalisation pour tous les salariés, financée par une cotisation dédiée de 1 %"],
        ecologie: ["Suppression du dispositif ZAN (zéro artificialisation nette)", "Soutien à la relance du nucléaire civil"],
        securite: ["Ligne de fermeté sécuritaire portée depuis son passage à l'Intérieur", "Révision constitutionnelle envisagée pour faciliter les expulsions"],
        institutions: ["Référendum ouvert à toute la matière législative, et « dernier mot » au peuple quand une loi est censurée", "Prestations sociales non contributives conditionnées à cinq ans de séjour régulier et de travail, inscrites dans la Constitution"],
        europe: ["Défense de l'autonomie de décision française en matière de dissuasion nucléaire, non partagée avec l'UE"]
      },
      positions: {
        retraites:   { stance: "contre",  detail: "Deux âges : départ possible dès 63 ans avec une décote de 7 % par année manquante, taux plein à 65 ans pour tous, indexé sur l'espérance de vie, et suppression du « couperet » des 67 ans. Ajoute une capitalisation pour tous les salariés." },
        immigration: { stance: "contre",  detail: "Veut supprimer le droit du sol et l'AME, rendre l'immigration familiale exceptionnelle, faire fixer des quotas migratoires par la loi, examiner l'asile hors des frontières et conditionner les prestations sociales à cinq ans de séjour régulier et de travail." },
        europe:      { stance: "nuance",  detail: "Ne remet pas en cause l'appartenance à l'UE mais insiste sur la souveraineté nationale, notamment en matière de défense." },
        nucleaire:   { stance: "pour",    detail: "Défend une dissuasion nucléaire strictement française et soutient la relance du nucléaire civil." },
        dette:       { stance: "pour",    detail: "197 Md€ d'économies en 2032, dont 146 Md€ affectés au déficit, ramené sous 3 % du PIB en 2031 et à 2,2 % en 2032 selon son chiffrage." },
      },
      sources: [
        "https://en.wikipedia.org/wiki/Bruno_Retailleau",
        "https://www.rts.ch/info/monde/2026/article/bruno-retailleau-candidat-lr-a-la-presidentielle-francaise-2027",
        "https://www.lejdd.fr/politique/bruno-retailleau-la-dissuasion-nucleaire-francaise-ne-se-partage-pas-167502"
      ],
      changements_ligne: [
        { date: "décembre 2009 - avril 2010", de: "Dauphin pressenti de Philippe de Villiers (Puy du Fou, Mouvement pour la France, souverainiste)", vers: "Non-inscrit puis rapprochement avec la majorité présidentielle", contexte: "Écarté de la direction du Puy du Fou fin 2009 ; démissionne du MPF en avril 2010, jugeant le parti trop radicalisé." },
        { date: "2012", de: "Non-inscrit / ex-MPF", vers: "UMP (devenue LR en 2015)", contexte: "Adhésion formelle à l'UMP, structure jugée plus en phase avec ses ambitions électorales et sa ligne régalienne." }
      ],
      promesses_bilan: [
        { promesse: "Augmenter fortement les expulsions d'étrangers en situation irrégulière et l'exécution des OQTF", resultat: "partiellement", detail: "Hausse de 15,9% des reconduites à la frontière et de 22,6% des départs forcés en 2025 ; mais seulement ~15% des OQTF prononcées ont abouti à une expulsion effective dans l'année." },
        { promesse: "Durcir l'accès à la naturalisation et aux régularisations exceptionnelles", resultat: "tenu", detail: "Circulaire du 2 mai 2025 : naturalisations en baisse de 8,4% au 1er semestre 2025 (-17% depuis octobre 2025), admissions exceptionnelles au séjour en baisse de 34%." },
        { promesse: "Faire adopter et appliquer une loi contre le narcotrafic", resultat: "partiellement", detail: "Loi entrée en vigueur le 13 juin 2025 : 47 commerces fermés, 29 expulsions de locataires ; mais les indicateurs SSMSI 2025 montrent une hausse persistante du trafic (+8%) et de l'usage (+6%)." },
        { promesse: "Faire reculer la délinquance globale", resultat: "partiellement", detail: "SSMSI 2025 : baisse des cambriolages et vols de véhicules, mais hausse des violences physiques/sexuelles et des escroqueries (+8%)." },
        { promesse: "Justifier le lien entre immigration irrégulière et délinquance pour fonder sa politique sécuritaire", resultat: "retourne", detail: "Contesté publiquement dans « Complément d'enquête » (23 janvier 2025) : le CEPII avance l'absence d'impact statistique de l'immigration sur la délinquance globale ; Retailleau a répliqué avec des chiffres eux-mêmes débattus." }
      ],
      fact_checks: [
        { affirmation: "Bruno Retailleau a affirmé que les étrangers, environ 7% de la population française, représentent 38% des mis en cause pour cambriolage et 40% pour vol de véhicule.", quizAffirmation: "Un candidat a affirmé que les étrangers, environ 7% de la population française, représentent 38% des mis en cause pour cambriolage et 40% pour vol de véhicule.", verdict: "partiellement_vrai", explication: "Ces chiffres sur les mis en cause proviennent de statistiques policières et ne sont pas inventés, mais la conclusion qu'il en tire (un lien de causalité entre immigration et délinquance) est contestée par une note du CEPII selon laquelle les études ne montrent pas d'impact statistique de l'immigration sur la délinquance.", mecanisme: "Chiffres réels utilisés pour affirmer un lien de cause à effet que les études citées ne confirment pas, corrélation présentée comme causalité.", sources: [{ nom: "Atlantico (décryptage du débat CEPII / « Complément d'enquête »)", url: "https://atlantico.fr/article/decryptage/les-etudes-concluent-unanimement-a-labsence-dimpact-de-limmigration-sur-la-delinquance-disent-le-cepii-et-les-opposants-a-bruno-retailleau-vraiment-complement-enquete-patrick-stefanini-eric-delbecque" }], date: "23 janvier 2025" }
      ],
      fact_checks_note: "Aucun fact-check d'AFP Factuel, Les Décodeurs ou CheckNews trouvé sur Bruno Retailleau ; l'item ci-dessus provient d'un décryptage journalistique équivalent (Atlantico).",
      positions_10_sujets: {
        pouvoir_achat: { synthese: "Baisse les cotisations de 30 Md€ par an : la moitié pour les salariés, soit environ 500 € nets par an au salaire médian, l'autre moitié pour les entreprises. Le financement viendrait de la réforme de l'assurance chômage, d'un compte social unique plafonnant les aides et d'un revenu d'incitation à l'activité.", direction: "baisse des cotisations sur le travail", source: { nom: "Projet de Bruno Retailleau, mesure « Rendre 500 euros par an à tous les salariés »", url: "https://www.avecretailleau.fr/projet/mesure/rendre-30-milliards-d-euros-aux-salaries-et-aux-entreprises" } },
        retraites: { synthese: "Instaure deux âges : départ possible dès 63 ans avec une décote de 7 % par année manquante, taux plein à 65 ans pour tous, indexé sur l'espérance de vie. Supprime le « couperet » des 67 ans, traite la pénibilité métier par métier et donne à chaque salarié un capital retraite, financé par une cotisation dédiée de 1 %.", direction: "63 ans avec décote, taux plein à 65 ans", source: { nom: "Projet de Bruno Retailleau, thème Retraites", url: "https://www.avecretailleau.fr/projet/theme/retraites" } },
        securite: { synthese: "Renforcement des moyens policiers, justice plus sévère, loi anti-narcotrafic.", direction: "fermeté" },
        immigration: { synthese: "Supprime le droit du sol et l'AME, rend l'immigration familiale exceptionnelle, fait fixer des quotas migratoires par la loi, examine l'asile hors des frontières, ouvre des centres de retour dans des pays tiers et conditionne les prestations non contributives à cinq ans de séjour régulier et de travail.", direction: "restriction forte, par révision constitutionnelle", source: { nom: "Projet de Bruno Retailleau, thème Immigration", url: "https://www.avecretailleau.fr/projet/theme/immigration" } },
        sante: { synthese: "Mise sur la régulation de l'installation des médecins là où l'offre manque, la revalorisation des carrières hospitalières et le soutien aux maisons de santé pluriprofessionnelles.", direction: "régulation de l'installation là où l'offre manque", source: { nom: "Projet de Bruno Retailleau, questions fréquentes", url: "https://www.avecretailleau.fr/projet/faq" } },
        ecologie: { synthese: "Prolonge les centrales nucléaires jusqu'à 80 ans, construit les EPR2, prépare la quatrième génération et développe l'hydroélectricité. Cesse de subventionner les éoliennes, qu'il accuse de faire monter la facture, et veut revoir le DPE.", direction: "nucléaire, fin des subventions à l'éolien", source: { nom: "Projet de Bruno Retailleau, thème Électricité", url: "https://www.avecretailleau.fr/projet/theme/electricite" } },
        education: { synthese: "Rend aux familles la liberté de choisir l'école, crée mille écoles autonomes dans l'enseignement public, tourne la page du collège unique, rétablit les notes chiffrées, crée des internats disciplinaires et veut mieux payer les professeurs, sans montant précisé.", direction: "autorité, exigence, liberté de choix", source: { nom: "Projet de Bruno Retailleau, thème Éducation", url: "https://www.avecretailleau.fr/projet/theme/education" } },
        europe: { synthese: "Veut écarter le droit européen lorsqu'il excède ses compétences et protéger les lois françaises des interprétations des cours que la France n'a « jamais acceptées », par une révision constitutionnelle soumise à référendum.", direction: "primauté de la souveraineté nationale", source: { nom: "Projet de Bruno Retailleau, thème Institutions", url: "https://www.avecretailleau.fr/projet/theme/institutions" } },
        dette: { synthese: "Chiffre 197 Md€ d'économies en 2032, dont 146 Md€ pour réduire le déficit et 51 Md€ rendus aux ménages et aux entreprises. Le déficit passerait sous 3 % du PIB en 2031 et à 2,2 % en 2032. Prévoit 400 000 départs en retraite non remplacés dans la fonction publique sur le quinquennat, sans licenciement, et la suppression ou le rapatriement des agences de l'État.", direction: "197 Md€ d'économies en 2032", source: { nom: "Projet de Bruno Retailleau, fiches presse sur les comptes publics (11 octobre 2026)", url: "https://www.avecretailleau.fr/api/media/file/20261011_Fiches_presse_comptes_publics_mise_en_page%20(1).pdf" } },
        institutions: { synthese: "Ouvre le référendum à toute la matière législative, donne le « dernier mot » au peuple quand une loi est censurée, abaisse le seuil du référendum d'initiative partagée et inscrit dans la Constitution le droit à la sécurité, la laïcité et « nos racines judéo-chrétiennes ».", direction: "référendum et révision constitutionnelle", source: { nom: "Projet de Bruno Retailleau, thème Institutions", url: "https://www.avecretailleau.fr/projet/theme/institutions" } },
        laicite: { synthese: "Veut inscrire la laïcité et « nos racines judéo-chrétiennes » dans la Constitution.", direction: "laïcité constitutionnalisée", source: { nom: "Projet de Bruno Retailleau, thème Institutions", url: "https://www.avecretailleau.fr/projet/theme/institutions" } },
        agriculture: { synthese: "Veut protéger l'agriculture dans la Constitution, supprimer le principe de précaution par référendum et l'Office français de la biodiversité, aligner les règles agricoles sur les règles européennes, permettre aux agriculteurs de stocker l'eau et interdire les subventions aux associations qu'il accuse d'agribashing.", direction: "fin des surtranspositions, moins de normes", source: { nom: "Projet de Bruno Retailleau, thème Agriculture", url: "https://www.avecretailleau.fr/projet/theme/agriculture" } },
        numerique: { synthese: "Veut former des millions d'actifs à l'intelligence artificielle en deux ans, construire des centres de données souverains, garder les données sensibles sous juridiction européenne, créer « Marianne », un assistant administratif pour chaque Français, et multiplier par cinq les moyens de l'IA de défense.", direction: "IA souveraine et formation massive", source: { nom: "Projet de Bruno Retailleau, thème IA", url: "https://www.avecretailleau.fr/projet/theme/l-ia" } },
        logement: { synthese: "Supprime l'encadrement des loyers, les quotas de la loi SRU et le ZAN, gèle les normes de construction pendant dix ans, lève les interdictions de louer liées au DPE et permet aux locataires HLM qui le souhaitent d'acheter leur logement.", direction: "libéralisation de l'offre", source: { nom: "Projet de Bruno Retailleau, thème Logement", url: "https://www.avecretailleau.fr/projet/theme/logement" } },
        defense: { synthese: "Défend une dissuasion nucléaire strictement souveraine, sans partage de la définition des intérêts vitaux ni de la chaîne de commandement, avec un arsenal renforcé. Accepte un épaulement conventionnel européen à condition qu'il n'altère pas la doctrine française, et privilégie l'achat de matériel français et européen.", direction: "dissuasion souveraine non partagée, arsenal renforcé" }
      },
      soutiens: [
        { nom: "François-Xavier Bellamy", fonction: "Numéro deux des Républicains, eurodéputé", type: "officiel" },
        { nom: "Jean-Jacques Panunzi", fonction: "Sénateur LR de Corse-du-Sud", type: "officiel" },
        { nom: "François-Xavier Ceccoli", fonction: "Député LR de Haute-Corse", type: "officiel" }
      ],
      soutiens_note: "Contrairement à une idée reçue, Laurent Wauquiez n'est PAS un soutien : il s'est opposé à la tenue du vote interne LR, a publiquement invité Retailleau à « savoir se retirer » si sa candidature ne décolle pas, et penche plutôt vers Édouard Philippe. Xavier Bertrand et Michel Barnier ne sont pas non plus des soutiens confirmés.",
      engagements: [
        { date: "2026-09-22", label: "22 septembre 2026", theme: "retraites", resume: "Fixe l'âge minimal de départ à 63 ans, avec une décote de 7 % par an, et le taux plein automatique à 65 ans, un âge lié ensuite à l'espérance de vie. Introduit une part de capitalisation pour les jeunes.", contexte: "Présentation de sa réforme sur LCI", source: { nom: "LCP", url: "https://lcp.fr/actualites/retraites-bruno-retailleau-veut-un-age-minimal-de-depart-a-63-ans-et-un-taux-plein-a-65" }, statut: "pris" },
        { date: "2026-09-11", label: "11 septembre 2026", theme: "institutions", resume: "Ouvre le référendum à tous les sujets relevant de la loi, sans exception. Une loi adoptée ainsi ne pourra plus être remise en cause par un juge.", contexte: "Mesure publiée sur son site de campagne", source: { nom: "Projet de Bruno Retailleau, référendum", url: "https://www.avecretailleau.fr/projet/mesure/elargir-le-referendum-a-toute-la-matiere-legislative-et" }, statut: "pris" },
        { date: "2026-09-11", label: "11 septembre 2026", theme: "securite", resume: "Inscrit dans la Constitution le droit à la sécurité, à égalité avec les libertés fondamentales.", contexte: "Mesure publiée sur son site de campagne", source: { nom: "Projet de Bruno Retailleau, droit à la sécurité", url: "https://www.avecretailleau.fr/projet/mesure/inscrire-le-droit-a-la-securite-dans-la-constitution" }, statut: "pris" },
        { date: "2026-09-10", label: "10 septembre 2026", theme: "education", resume: "Crée 1 000 établissements publics autonomes d'ici 2032, libres de recruter leurs professeurs, de choisir leurs méthodes et de déroger aux programmes. Ils perdront ce statut s'ils échouent aux évaluations.", contexte: "Mesure publiée sur son site de campagne", source: { nom: "Projet de Bruno Retailleau, mille écoles autonomes", url: "https://www.avecretailleau.fr/projet/mesure/reconstruire-la-formation-et-le-recrutement-des-maitres" }, statut: "pris" },
        { date: "2026-09-01", label: "1er septembre 2026", theme: "ecologie", resume: "Prolonge les centrales nucléaires jusqu'à 80 ans, sous le contrôle de l'autorité de sûreté tous les dix ans.", contexte: "Mesure publiée sur son site de campagne", source: { nom: "Projet de Bruno Retailleau, centrales nucléaires", url: "https://www.avecretailleau.fr/projet/mesure/prolonger-les-centrales-nucleaires-jusqu-a-80-ans" }, statut: "pris" },
        { date: "2026-09-01", label: "1er septembre 2026", theme: "logement", resume: "Supprime l'encadrement des loyers : le loyer est fixé librement entre le bailleur et le locataire à la signature du bail.", contexte: "Mesure publiée sur son site de campagne", source: { nom: "Projet de Bruno Retailleau, encadrement des loyers", url: "https://www.avecretailleau.fr/projet/mesure/supprimer-l-encadrement-des-loyers" }, statut: "pris" },
        { date: "2026-09-01", label: "1er septembre 2026", theme: "agriculture", resume: "Reconnaît le stockage d'eau agricole comme un intérêt général majeur, avec des délais d'instruction stricts : le silence de l'administration vaudra acceptation.", contexte: "Mesure publiée sur son site de campagne", source: { nom: "Projet de Bruno Retailleau, stockage de l'eau", url: "https://www.avecretailleau.fr/projet/mesure/permettre-aux-agriculteurs-de-stocker-l-eau" }, statut: "pris" },
        {
          date: "2026-11-12", label: "12 novembre 2026", theme: "immigration",
          resume: "Supprime l'aide médicale d'État, en gardant les urgences vitales, la prévention des épidémies et les soins aux enfants. Impose un délai de cinq ans de séjour régulier et de travail pour les allocations familiales, les aides au logement et le RSA, avec des critères identiques quelle que soit la nationalité, et ferme les droits sociaux en cas de départ durable de France.",
          contexte: "Mesure publiée sur son site de campagne, avec le livret « Reprendre le contrôle de l'immigration »",
          source: { nom: "Projet de Bruno Retailleau, mesure « Réduire les aides sociales accessibles aux étrangers »", url: "https://www.avecretailleau.fr/projet/mesure/reduire-les-aides-sociales-accessibles-aux-etrangers" },
          statut: "pris"
        },
        {
          date: "2026-10-11", label: "11 octobre 2026", theme: "dette",
          resume: "Chiffre son projet à 197 Md€ d'économies en 2032, dont 146 Md€ pour réduire le déficit, ramené à 2,2 % du PIB en 2032, et 51 Md€ rendus aux ménages et aux entreprises. Ne remplace pas 400 000 départs en retraite dans la fonction publique sur le quinquennat, sans licenciement.",
          contexte: "Fiches presse sur le redressement des comptes publics",
          source: { nom: "Projet de Bruno Retailleau, fiches presse sur les comptes publics", url: "https://www.avecretailleau.fr/api/media/file/20261011_Fiches_presse_comptes_publics_mise_en_page%20(1).pdf" },
          statut: "pris"
        },
        {
          date: "2026-09-11", label: "11 septembre 2026", theme: "pouvoir_achat",
          resume: "Baisse les cotisations de 30 Md€ par an, dont la moitié pour les salariés, soit environ 500 € nets par an au salaire médian, et l'autre moitié pour les entreprises.",
          contexte: "Mesure publiée sur son site de campagne",
          source: { nom: "Projet de Bruno Retailleau, mesure « Rendre 500 euros par an à tous les salariés »", url: "https://www.avecretailleau.fr/projet/mesure/rendre-30-milliards-d-euros-aux-salaries-et-aux-entreprises" },
          statut: "pris"
        },
      ],
      quizCompatScores: {
        europe_3: -2,
        retraites_3: 2,
        retraites_1: -2, retraites_2: 1, immigration_1: 2, immigration_2: -2, securite_1: 2, securite_2: -2,
        ecologie_1: 2, ecologie_2: -2, ecologie_3: -1, laicite_1: 2, agriculture_1: 2, logement_1: -2, defense_1: 2, pouvoir_achat_1: -1, pouvoir_achat_2: 2, dette_1: 2,
        europe_1: 1, europe_2: -2, institutions_1: 1, institutions_2: -1, education_1: 0, education_2: 0, sante_1: -1
      }
    },
    {
      slug: "xavier-bertrand", nom: "Xavier Bertrand", parti: "Nous France", bloc: "droite", fiche: false,
      note: "ℹ️",
      noteDetail: "Président de la région Hauts-de-France. Pas encore officiellement candidat : le 27 août 2026, il a répondu « je le serai », puis précisé « le moment n'est pas venu ». Il annonce une déclaration officielle « à la fin de l'année », en candidat indépendant des Républicains, dont Bruno Retailleau est le candidat désigné, et refuse une primaire de la droite et du centre. Aucune déclaration officielle n'a été trouvée au 22 décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: []
    },
    {
      slug: "david-lisnard",
      programme_publie: { niveau: "complet", detail: "Programme de Nouvelle Énergie pour 2027, structuré en trois axes et décliné par thèmes sur le site du mouvement.", url: "https://www.unenouvelleenergie.fr/notre-programme/", verifie: "2026-12-22" },
      nom: "David Lisnard",
      parti: "Nouvelle Énergie",
      bloc: "droite",
      fiche: true,
      statut: "en_lice",
      age: "57 ans (né le 2 février 1969 à Limoges)",
      fonction_actuelle: "Maire de Cannes depuis 2014 et président de l'Association des maires de France depuis 2021",
      sondage: { label: "~17%", niveau: "fort", tendance: "hausse" },
      sondageHistorique: [{ date: "2026-11-16", label: "16 nov.", valeur: 9, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 9, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 11, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 12, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 10, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 15, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 13.5, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 16, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 17, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 16, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 14.5, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 18, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 17, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 17, source: "Toluna Harris Interactive" }],
      idees: ["Baisse massive de la dépense publique", "Décentralisation en provinces", "Retraite à 65 ans et capitalisation", "Immigration divisée par huit"],
      parcours: {
        formation: "Études à Limoges puis à Cannes, avant l'Institut d'études politiques de Bordeaux (promotion 1992).",
        mandats: [
          "Chef de cabinet et attaché parlementaire de Jacques Pélissard, député-maire de Lons-le-Saunier (1996)",
          "Conseiller municipal de Cannes à partir de 2001",
          "Maire de Cannes depuis 2014, réélu en 2020 et en 2026",
          "Président de l'Association des maires de France depuis novembre 2021, réélu le 25 novembre 2026 avec 72,06 % des voix",
          "Fondateur du mouvement Nouvelle Énergie en juin 2021"
        ],
        faits_marquants: [
          "Se définit comme libéral et anti-bureaucratique, une orientation peu représentée dans la vie politique française",
          "Revendique une baisse de 76,6 M€ de la dette de Cannes et 56 M€ d'économies de fonctionnement pendant ses mandats",
          "Arrêtés municipaux interdisant le burkini à Cannes en 2016, annulés en référé par le Conseil d'État",
          "A quitté Les Républicains en annonçant sa candidature le 31 mars 2026, tout en se disant favorable à une primaire ouverte à droite",
          "Annonce le 2 septembre 2026 avoir réuni 500 promesses de parrainages, qui devront être confirmées en février 2027"
        ]
      },
      programme: {
        economie: [
          "Réduction de la dépense publique sous 50 % du PIB en dix ans, avec une « règle d'or » plafonnant les déficits de fonctionnement sans contraindre l'investissement",
          "Suppression de la C3S et de la CVAE pour ramener les impôts de production de 2 % à 1 % du PIB",
          "Contrat de travail unique fusionnant CDI et CDD, avec indemnités de rupture progressives",
          "Division par deux des contraintes administratives imposées aux entreprises et aux citoyens"
        ],
        social: [
          "Âge légal de la retraite porté à 65 ans, présenté comme un préalable financier à toute réforme de fond",
          "Passage progressif à un système combinant répartition et capitalisation, en huit tranches, jusqu'à 116 Md€ capitalisés, environ 40 % du montant total des retraites",
          "Doublement du nombre d'étudiants en médecine d'ici 2030 et suppression de Parcoursup",
          "Suppression des ARS et retour de la présidence des conseils d'administration hospitaliers aux élus locaux"
        ],
        ecologie: [
          "Nucléaire, EPR de nouvelle génération et petits réacteurs modulaires, comme socle de la politique énergétique",
          "Rejet d'une écologie qu'il qualifie de punitive, au profit de solutions technologiques : capture du CO₂, hydrogène par électrolyse, piles à combustible au méthanol",
          "Fin de la surtransposition française des normes environnementales agricoles et clauses miroirs sur les produits importés"
        ],
        securite: [
          "« Une infraction, une sanction » : fin des réductions de peine automatiques, rétablissement des peines planchers pour les récidivistes",
          "Abaissement de la majorité pénale de 18 à 16 ans et inversion de l'excuse de minorité dès 13 ans",
          "50 % au moins des effectifs de police sur le terrain, contre 37 % aujourd'hui",
          "Division par huit de la délivrance des titres de séjour, rétention administrative portée à 24 mois, fin du droit du sol automatique et suppression de l'AME"
        ],
        institutions: [
          "Découpage en 40 à 50 provinces fusionnant départements et régions, validé par référendum constitutionnel",
          "Renforcement du contrôle du gouvernement par le Parlement et recentrage du Président sur ses fonctions constitutionnelles",
          "Redéploiement de 450 000 fonctionnaires des bureaux vers le terrain"
        ],
        europe: [
          "Démocratisation des institutions européennes, Commission, Cour de justice, BCE",
          "Redéfinition des compétences de l'Union selon le principe de subsidiarité",
          "Coopération renforcée sur le spatial, le numérique et l'énergie décarbonée",
          "Inscription dans la Constitution de la primauté du droit national en matière migratoire"
        ]
      },
      positions_10_sujets: {
        pouvoir_achat: { synthese: "Mise sur la baisse des prélèvements pesant sur le travail et les entreprises plutôt que sur une hausse des salaires imposée : suppression de la C3S et de la CVAE, impôts de production ramenés de 2 % à 1 % du PIB.", direction: "baisse des prélèvements plutôt que hausse des salaires", source: { nom: "Nouvelle Énergie, nouvelle ambition française", url: "https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/" } },
        retraites: { synthese: "Porte l'âge légal à 65 ans, qu'il présente comme un impératif financier urgent, puis fait basculer une part du système vers la capitalisation, environ 40 % du montant total des retraites, en huit tranches. Une pension minimale reste garantie par répartition.", direction: "65 ans, puis capitalisation partielle", source: { nom: "Nouvelle Énergie, nouvelle ambition française", url: "https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/" } },
        securite: { synthese: "Défend une réponse pénale systématique : fin des réductions de peine automatiques, peines planchers pour les récidivistes, majorité pénale abaissée à 16 ans et inversion de l'excuse de minorité dès 13 ans.", direction: "fermeté pénale, y compris pour les mineurs", source: { nom: "Nouvelle Énergie, programme sécurité", url: "https://www.unenouvelleenergie.fr/notre-programme/securite/" } },
        immigration: { synthese: "Propose de diviser par huit la délivrance de titres de séjour, de porter la rétention administrative à 24 mois, de supprimer l'AME et le droit du sol automatique, et d'inscrire la primauté du droit national en matière migratoire dans la Constitution.", direction: "restriction forte", source: { nom: "Nouvelle Énergie, programme immigration", url: "https://www.unenouvelleenergie.fr/notre-programme/immigration/" } },
        sante: { synthese: "Attribue la crise à un problème d'organisation plutôt que de moyens, la France dépensant selon lui plus que ses voisins. Veut doubler le nombre d'étudiants en médecine d'ici 2030, supprimer les ARS et rendre aux maires la présidence des conseils d'administration hospitaliers.", direction: "réorganisation et décentralisation plutôt que hausse des dépenses", source: { nom: "Nouvelle Énergie, programme santé", url: "https://www.unenouvelleenergie.fr/notre-programme/sante/" } },
        ecologie: { synthese: "Fait du nucléaire, EPR de nouvelle génération et petits réacteurs modulaires, le socle de la politique énergétique, et rejette une écologie qu'il qualifie de punitive au profit de solutions technologiques comme la capture du CO₂ et l'hydrogène.", direction: "nucléaire et technologies, contre l'écologie contraignante", source: { nom: "Nouvelle Énergie, renouveau civique", url: "https://www.unenouvelleenergie.fr/notre-programme/generer-un-renouveau-civique/" } },
        education: { synthese: "Veut donner aux chefs d'établissement la liberté de recruter leur équipe et de gérer leur budget, supprimer la carte scolaire et instaurer un « chèque-éducation » utilisable dans le public comme dans le privé. Prévoit +20 % de rémunération enseignante sur cinq ans, en contrepartie d'évaluations régulières.", direction: "autonomie des établissements et libre choix", source: { nom: "Nouvelle Énergie, programme éducation", url: "https://www.unenouvelleenergie.fr/notre-programme/education/" } },
        europe: { synthese: "Veut une Europe recentrée par la subsidiarité et des institutions démocratisées, avec une coopération renforcée sur le spatial, le numérique et l'énergie décarbonée. Refuse tout transfert de souveraineté fiscale et veut inscrire la primauté du droit national en matière migratoire.", direction: "coopération sur projets, souveraineté nationale préservée", source: { nom: "Nouvelle Énergie, être maître de notre destin", url: "https://www.unenouvelleenergie.fr/notre-programme/etre-maitre-de-notre-destin/" } },
        dette: { synthese: "En fait le cœur de son projet : ramener la dépense publique sous 50 % du PIB en dix ans, instaurer une « règle d'or » plafonnant les déficits de fonctionnement, et viser de l'ordre de 200 Md€ d'économies.", direction: "priorité absolue à la réduction de la dépense", source: { nom: "Nouvelle Énergie, être maître de notre destin", url: "https://www.unenouvelleenergie.fr/notre-programme/etre-maitre-de-notre-destin/" } },
        institutions: { synthese: "Propose un schéma à trois niveaux, État, provinces, bloc communal, avec 40 à 50 provinces issues de la fusion des départements et des régions, validé par référendum constitutionnel. Veut renforcer le contrôle parlementaire et recentrer le Président sur ses fonctions constitutionnelles.", direction: "décentralisation profonde et rééquilibrage vers le Parlement", source: { nom: "Nouvelle Énergie, renouveau civique", url: "https://www.unenouvelleenergie.fr/notre-programme/generer-un-renouveau-civique/" } },
        laicite: { synthese: "Dit combattre « la dynamique de l'islamisme » et voit dans le voile une forme de patriarcat, mais rejette la proposition du RN de sanctionner financièrement les femmes voilées, qu'il juge inapplicable et relevant de la « politique politicienne ». Propose d'interdire les tenues qu'il qualifie d'uniformes islamistes et le voile pour les accompagnants scolaires.", direction: "fermeté sur l'islamisme, opposé à une sanction financière généralisée", source: { nom: "Europe 1, 3 septembre 2026", url: "https://www.europe1.fr/politique/il-faut-casser-les-ressorts-de-lislamisme-david-lisnard-reagit-a-la-proposition-du-rn-de-sanctionner-le-port-du-voile-dans-lespace-public-1052360" } },
        agriculture: { synthese: "Veut mettre fin à la surtransposition française des normes européennes et imposer des clauses miroirs aux produits importés. Propose de réorienter la PAC de l'environnement vers la souveraineté alimentaire et de rémunérer les services environnementaux rendus par les agriculteurs.", direction: "allègement des normes, souveraineté alimentaire", source: { nom: "Nouvelle Énergie, programme agriculture", url: "https://www.unenouvelleenergie.fr/notre-programme/agriculture/" } },
        numerique: { synthese: "Inscrit l'intelligence artificielle, la cybersécurité, la robotique et les data sciences parmi les secteurs stratégiques à soutenir, en reliant recherche, formation universitaire et investissement industriel, en lien avec Bruxelles.", direction: "soutien aux filières stratégiques", source: { nom: "Nouvelle Énergie, nouvelle ambition française", url: "https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/" } },
        logement: { synthese: "Propose de supprimer l'article 55 de la loi SRU, qui impose aux communes 20 %, bientôt 25 %, de logements sociaux, estimant qu'il n'a pas fait progresser la mixité sociale. Veut une politique du logement qui ne repose plus sur le seul logement social.", direction: "fin des quotas de logements sociaux", source: { nom: "Nouvelle Énergie, nouvelle ambition française", url: "https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/" } },
        defense: { synthese: "Range la défense parmi les missions régaliennes à restaurer en priorité et relève que les dépenses régaliennes traditionnelles ne représentent plus qu'un cinquième du budget de l'État. Son programme publié ne fixe pas de cible budgétaire chiffrée.", direction: "priorité régalienne, sans chiffrage publié", source: { nom: "Nouvelle Énergie, être maître de notre destin", url: "https://www.unenouvelleenergie.fr/notre-programme/etre-maitre-de-notre-destin/" } }
      },
      sources: [
        "https://www.unenouvelleenergie.fr/notre-programme/",
        "https://www.unenouvelleenergie.fr/notre-programme/etre-maitre-de-notre-destin/",
        "https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/",
        "https://www.unenouvelleenergie.fr/notre-programme/generer-un-renouveau-civique/",
        "https://www.unenouvelleenergie.fr/notre-programme/immigration/",
        "https://www.unenouvelleenergie.fr/notre-programme/securite/",
        "https://www.unenouvelleenergie.fr/notre-programme/sante/",
        "https://www.unenouvelleenergie.fr/notre-programme/education/",
        "https://www.unenouvelleenergie.fr/notre-programme/agriculture/",
        "https://www.europe1.fr/politique/il-faut-casser-les-ressorts-de-lislamisme-david-lisnard-reagit-a-la-proposition-du-rn-de-sanctionner-le-port-du-voile-dans-lespace-public-1052360",
        "https://www.epochtimes.fr/presidentielle-david-lisnard-affiche-500-promesses-de-parrainages-et-vise-plus-de-notoriete-3339118.html"
      ],
      fact_checks: [
        { affirmation: "Un élu, cité anonymement sur France Inter le 27 novembre 2026, jugeait « suspect » le succès de David Lisnard sur les réseaux sociaux et y voyait « forcément une puissance économique ou étrangère ».", quizAffirmation: "Un élu, cité anonymement à la radio, affirmait que le succès d'un candidat sur les réseaux sociaux cachait « forcément une puissance économique ou étrangère ».", verdict: "trompeur", explication: "France 24 a analysé plus de 100 000 publications sur X et rencontré de vrais militants : bien qu'organisé, ce succès « paraît authentique ». La rédaction précise qu'on ne peut pas totalement exclure qu'une partie du trafic ait été générée par des robots.", mecanisme: "Un soupçon présenté comme une certitude, sans élément pour l'étayer.", sources: [{ nom: "France 24, Les Observateurs", url: "https://www.france24.com/fr/france/20261204-enqu%C3%AAte-100-000-posts-analys%C3%A9s-perc%C3%A9e-david-lisnard-r%C3%A9seaux-est-elle-authentique-presidentielle" }], date: "4 décembre 2026" }
      ],
      fact_checks_note: "Une seule vérification est reprise à ce stade. D'autres rédactions en ont publié, qui n'ont pas pu être consultées à la source.",
      soutiens_note: "Il revendique le soutien de plus de 6 000 élus (LCP, 13 décembre 2026), un chiffre qu'aucune source indépendante ne confirme. Aucune liste nominative n'est reprise ici : être présent à un meeting ne vaut pas soutien.",
      engagements: [
        { date: "2026-12-28", label: "28 décembre 2026", theme: "institutions", resume: "Rétablit le septennat, renouvelable une fois, gouverne « largement par ordonnances » dès l'été 2027 et révise la Constitution pour que toute loi ordinaire puisse être soumise à référendum.", contexte: "Entretien au Grand Continent sur sa conception du pouvoir", source: { nom: "Le Grand Continent, entretien", url: "https://legrandcontinent.eu/fr/2026/12/28/comment-david-lisnard-veut-presider-la-france-entretien-exclusif/" }, statut: "pris" },
        { date: "2026-12-10", label: "10 décembre 2026", theme: "retraites", resume: "Associe répartition et capitalisation, avec des droits proportionnels aux cotisations versées. Envisage de désindexer en partie, et provisoirement, les pensions supérieures à 2 200 €.", contexte: "Émission « L'Heure de vérité » sur France 2", source: { nom: "Nouvelle Énergie, compte rendu de l'émission", url: "https://www.unenouvelleenergie.fr/lheure-de-verite-sortir-des-impasses-retrouver-la-maitrise-de-notre-destin/" }, statut: "pris" },
        { date: "2026-12-10", label: "10 décembre 2026", theme: "education", resume: "Supprime la carte scolaire en milieu urbain et maintient des écoles publiques de qualité dans les anciens chefs-lieux de canton.", contexte: "Émission « L'Heure de vérité » sur France 2", source: { nom: "Nouvelle Énergie, compte rendu de l'émission", url: "https://www.unenouvelleenergie.fr/lheure-de-verite-sortir-des-impasses-retrouver-la-maitrise-de-notre-destin/" }, statut: "pris" },
        { date: "2026-12-10", label: "10 décembre 2026", theme: "sante", resume: "Organise des communautés de soins autour des médecins, pharmaciens et kinésithérapeutes encore présents dans les anciens chefs-lieux de canton.", contexte: "Émission « L'Heure de vérité » sur France 2", source: { nom: "Nouvelle Énergie, compte rendu de l'émission", url: "https://www.unenouvelleenergie.fr/lheure-de-verite-sortir-des-impasses-retrouver-la-maitrise-de-notre-destin/" }, statut: "pris" },
        { date: "2026-12-13", label: "13 décembre 2026", theme: "pouvoir_achat", resume: "Diminue la CSG payée par les actifs, sort « du carcan rigide des 35 heures », instaure un contrat de travail unique et supprime pendant douze mois les cotisations sociales des jeunes entrepreneurs.", contexte: "Premier grand meeting de campagne, à Eurexpo près de Lyon", source: { nom: "LCP", url: "https://lcp.fr/actualites/a-lyon-david-lisnard-fait-le-plein-et-veut-faire-voler-en-eclats-le-scenario-d-un-duel" }, statut: "pris" },
        { date: "2026-12-13", label: "13 décembre 2026", theme: "institutions", resume: "Inscrit dans la Constitution le principe de subsidiarité : ce que les familles, les entreprises, les associations et les collectivités locales savent faire ne relève plus de l'État.", contexte: "Premier grand meeting de campagne, à Eurexpo près de Lyon", source: { nom: "franceinfo", url: "https://www.franceinfo.fr/politique/david-lisnard/david-lisnard-se-presente-en-candidat-du-bon-sens-et-se-voit-deja-au-second-tour-de-la-presidentielle-devant-jean-luc-melenchon-lors-de-son-premier-meeting-de-campagne-a-lyon_8327898.html" }, statut: "pris" },
        {
          date: "2026-11-26", label: "26 novembre 2026", theme: "immigration",
          resume: "Veut ramener les titres de séjour délivrés sous 100 000 par an, contre 380 000 l'an dernier selon lui, en créant une « green card » à la française dont il ne précise pas les modalités. Veut un référendum sur l'immigration en élargissant le champ de l'article 11 de la Constitution, et tester l'examen des demandes d'asile et des centres de rétention à l'étranger.",
          contexte: "Entretien au Figaro Magazine, au lendemain de sa réélection à la présidence de l'Association des maires de France",
          source: { nom: "Le Figaro Magazine, entretien", url: "https://www.lefigaro.fr/elections/presidentielles/programmes/securite-immigration-david-lisnard-revele-son-programme-presidentiel-au-figaro-magazine-20261126" },
          statut: "pris"
        },
        {
          date: "2026-11-26", label: "26 novembre 2026", theme: "securite",
          resume: "Ramène l'atténuation de peine liée à l'excuse de minorité à 20 % au maximum et l'âge de responsabilité pénale à 16 ans, crée un réseau d'établissements disciplinaires pour jeunes délinquants et un délit de pillage. En attendant de construire des places de prison, propose de faire incarcérer des détenus dangereux dans des pays partenaires, comme les Pays-Bas, pour moins de 130 € par jour et par place.",
          contexte: "Entretien au Figaro Magazine, au lendemain de sa réélection à la présidence de l'Association des maires de France",
          source: { nom: "Le Figaro Magazine, entretien", url: "https://www.lefigaro.fr/elections/presidentielles/programmes/securite-immigration-david-lisnard-revele-son-programme-presidentiel-au-figaro-magazine-20261126" },
          statut: "pris"
        },
        {
          date: "2026-11-26", label: "26 novembre 2026", theme: "institutions",
          resume: "Demande le retour de l'anonymat des parrainages d'élus nécessaires pour se présenter à la présidentielle, afin d'« enlever la pression sur les maires ».",
          contexte: "Entretien sur ICI, au lendemain de sa réélection à la présidence de l'Association des maires de France",
          source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle-2027-david-lisnard-reclame-l-anonymat-des-parrainages-pour-enlever-la-pression-sur-les-maires_8301468.html" },
          statut: "pris"
        },
        {
          date: "2026-11-18", label: "18 novembre 2026", theme: "dette",
          resume: "Annonce une baisse de 400 000 du nombre de fonctionnaires, au moins 12 % des effectifs selon lui, en précisant que toutes ces réductions ne seraient pas des suppressions de postes : une partie des agents serait redéployée des bureaux vers le terrain (justice, police, soins).",
          contexte: "Invité de TF1",
          source: { nom: "Le Figaro", url: "https://www.lefigaro.fr/elections/presidentielles/programmes/presidentielle-2027-pour-reduire-la-dette-david-lisnard-veut-supprimer-400-000-postes-de-fonctionnaires-20261118" },
          statut: "pris"
        },
        {
          date: "2026-11-03", label: "3 novembre 2026", theme: "institutions",
          resume: "Nommera dès son élection un « gouvernement commando », resserré, chargé de lancer les grandes réformes économiques dans les 200 premiers jours, avec une session extraordinaire du Parlement à l'été 2027. Les ministres qui n'auront pas engagé leurs réformes au bout de 200 jours seront remplacés.",
          contexte: "Invité de BFMTV",
          source: { nom: "France 24 (AFP)", url: "https://www.france24.com/fr/info-en-continu/20261103-pr%C3%A9sidentielle-s-il-est-%C3%A9lu-david-lisnard-promet-un-gouvernement-commando" },
          statut: "pris"
        }
      ],
      quizCompatScores: {
        europe_3: -2,
        retraites_3: 2,
        retraites_1: -2, retraites_2: 2,
        immigration_1: 2, immigration_2: -2,
        securite_1: 2, securite_2: -1,
        ecologie_1: 2, ecologie_2: -1, ecologie_3: -1,
        laicite_1: 1,
        agriculture_1: 2,
        numerique_1: 1,
        logement_1: -2,
        defense_1: 1,
        pouvoir_achat_1: -1, pouvoir_achat_2: 2,
        dette_1: 2,
        europe_1: 2, europe_2: -1,
        institutions_1: 1, institutions_2: 1,
        education_1: 2, education_2: 1,
        sante_1: 0
      },
      parrainagesPromesses: [
        { date: "2026-09-02", label: "2 septembre 2026", valeur: 500, libelle: "500", origine: "declaration", source: "David Lisnard, à l'AFP", url: "https://www.epochtimes.fr/presidentielle-david-lisnard-affiche-500-promesses-de-parrainages-et-vise-plus-de-notoriete-3339118.html" }
      ],
      historique: [], idees: []
    },

    // ================= EXTRÊME DROITE =================
    {
      slug: "marine-le-pen",
      programme_publie: { niveau: "aucun", detail: "Aucun programme présidentiel complet publié à ce jour. Le Rassemblement national présente son projet par volets lors de conférences de presse : contre-budget le 6 octobre 2026, réforme des retraites le 17 novembre, outre-mer le 27 novembre 2026.", verifie: "2026-12-22" },
      nom: "Marine Le Pen",
      parti: "Rassemblement National",
      bloc: "exdroite",
      fiche: true,
      statut: "en_lice",
      note: "⚖️",
      noteDetail: "Condamnée en appel le 7 juillet 2026, elle a formé un pourvoi, qui suspend la peine. La Cour de cassation a refusé le 16 décembre de transmettre ses questions au Conseil constitutionnel et examinera le pourvoi le 4 mars 2027. Décision attendue environ un mois plus tard, avant le premier tour. Campagne en « binôme » avec J. Bardella.",
      sondage: { label: "~31%", niveau: "fort", tendance: "stable" },
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 35, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 32, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 35, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 33.5, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 36, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 33, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 34, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 32, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 31, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 33, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 28.5, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 34, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 29.5, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 31, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 31, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 34, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 30, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 32, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 31.5, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 31, source: "Toluna Harris Interactive" }],
      parrainagesPromesses: [
        { date: "2026-09-02", label: "2 septembre 2026", valeur: 400, libelle: "plus de 400", origine: "declaration", source: "Louis Aliot (RN), sur BFMTV", url: "https://www.shango.media/bfm-tv-presidentielle-2027-louis-aliot-affirme-que-le-rn-a-deja-plus-de-400-parrainages-delus-mais-deplore-un-systeme-tres-imparfait-11798914" }
      ],
      historique: [
        { annee: 2012, resultat: "17.9%" },
        { annee: 2017, resultat: "21.3%" },
        { annee: 2022, resultat: "23.2%" }
      ],
      idees: ["Priorité nationale (référendum)", "Pouvoir d'achat / TVA réduite", "Retraite 60–62 ans"],
      age: "58 ans (née le 5 août 1968)",
      fonction_actuelle: "Députée du Pas-de-Calais et présidente du groupe Rassemblement National à l'Assemblée nationale depuis juin 2022",
      parcours: {
        formation: "Maîtrise de droit à Panthéon-Assas (1990), DEA de droit pénal (1991), avocate inscrite au barreau de Paris (1992-1998)",
        mandats: [
          "Conseillère régionale du Nord-Pas-de-Calais à partir de 1998",
          "Présidente du Front National puis Rassemblement National (2011-2021)",
          "Députée du Pas-de-Calais depuis 2017 (réélue 2022, 2024)",
          "Présidente du groupe RN à l'Assemblée nationale (depuis 2022)"
        ],
        faits_marquants: [
          "Prend la présidence du FN en 2011 en engageant une stratégie de « dédiabolisation »",
          "Trois candidatures à la présidentielle : 2012 (17,9%), 2017 (21,3%, finaliste), 2022 (23,2%, finaliste)",
          "Cède la présidence du parti à Jordan Bardella en 2021 pour se concentrer sur 2022",
          "Condamnée en appel le 7 juillet 2026 dans l'affaire des assistants parlementaires du FN au Parlement européen ; pourvoi en cassation suspensif déposé, lui permettant de rester candidate",
          "La Cour de cassation annonce le 8 juillet 2026 qu'elle statuera au plus tard début avril 2027, après la date limite de dépôt des candidatures fin mars, laissant son éligibilité définitive incertaine jusqu'en pleine campagne"
        ]
      },
      programme: {
        economie: ["TVA ramenée de 20% à 5,5% sur carburants, électricité, gaz et fioul domestique", "Priorité nationale à l'emploi et au logement social"],
        social: ["Minimum vieillesse revalorisé à 1 000 €/mois, réindexation des retraites sur l'inflation", "Certaines prestations sociales réservées sous condition de 5 ans de travail en France"],
        ecologie: ["Relance du nucléaire : construction de 6 EPR, hydroélectricité, hydrogène", "Moratoire puis démantèlement progressif de l'éolien et du solaire"],
        securite: ["Expulsion systématique des étrangers clandestins ou délinquants", "Fin de l'immigration dite « de peuplement » et du regroupement familial"],
        institutions: ["« Priorité nationale » inscrite dans la Constitution via référendum", "Révision des traités européens"],
        europe: ["Maintien dans l'UE et l'euro (le RN a abandonné le Frexit officiellement depuis 2019), mais réforme profonde de la gouvernance européenne"]
      },
      positions: {
        retraites:   { stance: "pour",   detail: "Refuse tout report de l'âge légal, veut le maintenir/ramener à 60-62 ans ; des divergences internes existent avec J. Bardella sur les modalités précises." },
        immigration: { stance: "contre", detail: "Fin de l'immigration de peuplement, suppression du droit du sol, traitement de l'asile à l'étranger, expulsions systématiques des étrangers délinquants." },
        europe:      { stance: "nuance", detail: "N'est plus favorable à une sortie de l'UE ni de l'euro (Frexit abandonné depuis 2019) ; défend une réforme profonde des institutions européennes." },
        nucleaire:   { stance: "pour",   detail: "Relance forte du nucléaire (6 EPR), hostile à l'éolien et au solaire qu'elle veut voir démantelés." },
        dette:       { stance: "nuance", detail: "Pas de position chiffrée précise identifiée ; le programme met l'accent sur la réorientation des dépenses plutôt qu'un objectif explicite de désendettement." }
      },
      sources: [
        "https://en.wikipedia.org/wiki/Marine_Le_Pen",
        "https://www.touteleurope.eu/vie-politique-des-etats-membres/proces-des-assistants-du-rn-marine-le-pen-condamnee-en-appel-mais-eligible-a-l-election-presidentielle-2027/",
        "https://www.publicsenat.fr/actualites/politique/au-rn-la-reforme-des-retraites-divise-jordan-bardella-et-marine-le-pen"
      ],
      changements_ligne: [
        { date: "15 avril 2019", de: "Sortie de l'Union européenne (« Frexit ») et sortie de l'euro, ligne portée en 2017", vers: "Abandon officiel de la sortie de l'euro et de l'UE au profit d'une réforme « de l'intérieur » et d'une « alliance des nations » européenne", contexte: "Annoncé à Strasbourg lors de la présentation des 25 propositions RN pour les européennes, avec Jordan Bardella. Repositionnement après l'échec de la proposition de retour au franc en 2017, jugée anxiogène pour épargnants et retraités." }
      ],
      promesses_bilan: [],
      fact_checks: [
        { affirmation: "Après sa condamnation confirmée en appel, Marine Le Pen affirme rester présumée innocente tant que son pourvoi en cassation n'a pas été jugé.", quizAffirmation: "Après une condamnation confirmée en appel, un candidat affirme rester présumé innocent tant que son pourvoi en cassation n'a pas été jugé.", verdict: "vrai", explication: "Un pourvoi en cassation suspend les effets pénaux d'une décision d'appel : la personne reste présumée innocente jusqu'à un arrêt définitif, confirment plusieurs magistrats dont le procureur général près la Cour de cassation.", sources: [{ nom: "franceinfo (« Vrai ou Faux »)", url: "https://www.franceinfo.fr/politique/front-national/affaire-des-assistants-fn-au-parlement-europeen/vrai-ou-faux-condamnee-en-appel-marine-le-pen-est-elle-presumee-innocente-apres-son-pourvoi-en-cassation_8099321.html" }], date: "9 juillet 2026" },
        { affirmation: "Sur TF1, Marine Le Pen a comparé sa condamnation à l'issue judiciaire des dossiers de Jean-Luc Mélenchon (non-lieu) et François Bayrou (relaxe), présentés comme portant sur des faits similaires.", quizAffirmation: "Sur un plateau de télévision, un candidat a comparé sa condamnation à l'issue judiciaire des dossiers de Jean-Luc Mélenchon (non-lieu) et François Bayrou (relaxe), présentés comme portant sur des faits similaires.", verdict: "trompeur", explication: "Les trois dossiers présentent des différences factuelles importantes : le dossier RN porte sur un système organisé de plusieurs millions d'euros, le dossier Bayrou/MoDem sur des montants bien moindres, et l'enquête visant Mélenchon a été close faute de preuve de son implication personnelle.", mecanisme: "Des dossiers aux faits très différents mis sur le même plan pour suggérer une équivalence qui n'existe pas.", sources: [{ nom: "Telos / Public Sénat", url: "https://www.telos-eu.com/fr/politique-francaise-et-internationale/le-pen-bayrou-et-melenchon-face-aux-juges-trois-destins-differents-une-meme-motivation.html" }], date: "9 juillet 2026" }
      ],
      fact_checks_note: "Recherche approfondie (une quinzaine de requêtes ciblées AFP Factuel, Les Décodeurs, CheckNews) : aucun fact-check de ces trois médias précis n'a pu être identifié pour Marine Le Pen ; les deux items ci-dessus proviennent de vérifications journalistiques équivalentes.",
      positions_10_sujets: {
        pouvoir_achat: { synthese: "« Prime de Pouvoir d'Achat » de 80€/mois pour bas revenus et petites retraites (jusqu'à 1500€/mois), financée par une contribution de 3% sur les importations ; incitation des entreprises à augmenter les salaires de 10% (jusqu'à 3 SMIC).", direction: "primes ciblées et protectionnisme" },
        retraites: { synthese: "Abroge la réforme de 2023 au 1er janvier 2028. Âge légal ramené à 62 ans avec 42 annuités, et à 60 ans avec 40 annuités pour ceux qui ont commencé à travailler avant 20 ans. Crée un pilier de capitalisation obligatoire et durcit la validation des trimestres et la décote. Réforme présentée le 17 novembre 2026.", direction: "retour à 62 ans, 60 ans pour les carrières précoces", source: { nom: "France 24, 17 novembre 2026", url: "https://www.france24.com/fr/france/20261117-france-presidentielle-2027-reforme-des-retraites-marine-le-pen-depart-a-60-ou-62-ans-capitalisation-conditions-durcies" } },
        securite: { synthese: "Loi de programmation sécurité-justice (+7,7 Md€ sur 5 ans), +7000 policiers et gendarmes, présomption de légitime défense pour les forces de l'ordre.", direction: "renforcement des moyens et de l'autorité" },
        immigration: { synthese: "Fin de l'immigration de peuplement, suppression du droit du sol, traitement de l'asile à l'étranger, expulsions systématiques des étrangers délinquants.", direction: "fin de l'immigration de peuplement" },
        sante: { synthese: "20 Md€ pour le système de santé, suppression des ARS au profit des préfets, moratoire sur la fermeture de lits, +10% de salaires pour le personnel soignant.", direction: "renationalisation de la gouvernance hospitalière" },
        ecologie: { synthese: "Priorité au nucléaire (objectif 75% du mix énergétique), moratoire sur l'éolien et le solaire, développement hydroélectricité/géothermie.", direction: "priorité au nucléaire" },
        education: { synthese: "Uniforme du primaire au collège, journée d'école allongée d'une heure, vidéosurveillance généralisée, retour des filières S/L/ES au bac.", direction: "école plus disciplinée, retour aux filières traditionnelles" },
        europe: { synthese: "N'est plus favorable à une sortie de l'UE ni de l'euro (Frexit abandonné depuis 2019) ; défend une réforme profonde des institutions européennes.", direction: "réforme des institutions, Frexit abandonné" },
        dette: { synthese: "Objectif de ramener le déficit public sous 3% du PIB et de stabiliser la dette publique durant le quinquennat.", direction: "stabilisation de la dette" },
        institutions: { synthese: "Abaissement du seuil du RIC à 500 000 signatures, mandat présidentiel unique de 7 ans non renouvelable, référendum obligatoire pour les traités touchant à la souveraineté.", direction: "renforcement du référendum et de la démocratie directe" },
        laicite: { synthese: "Souhaite l'interdiction du port de signes religieux (voile, kippa) dans l'intégralité de l'espace public, y compris dans la rue, une position jugée par plusieurs spécialistes de la laïcité comme allant au-delà du cadre de la loi de 1905.", direction: "interdiction maximale des signes religieux dans l'espace public" },
        agriculture: { synthese: "Propose d'assouplir les normes sanitaires et environnementales nationales et européennes pour améliorer la compétitivité des agriculteurs français, combiné à des mesures protectionnistes.", direction: "assouplissement des normes, protectionnisme" },
        numerique: { synthese: "Défend une souveraineté numérique : données des Français traitées en Europe et sous droit européen, réduction de l'emprise des GAFAM par la norme et la fiscalité, fonds souverain pour faire émerger des acteurs français, contrôle des rachats étrangers dans les secteurs numériques stratégiques.", direction: "souveraineté numérique, réduction de l'emprise des GAFAM" },
        logement: { synthese: "Propose la construction de 100 000 logements sociaux par an, dont 20 000 réservés aux étudiants et jeunes travailleurs, dans le cadre plus large d'une priorité nationale au logement.", direction: "construction de logements sociaux, priorité nationale" },
        defense: { synthese: "Propose de porter le budget de la défense à 55 milliards d'euros par an d'ici 2027, soit une hausse significative par rapport à la trajectoire actuelle.", direction: "hausse marquée du budget de défense" }
      },
      soutiens: [
        { nom: "Jordan Bardella", fonction: "Président du Rassemblement National", type: "officiel" },
        { nom: "Éric Ciotti", fonction: "Président de l'Union des droites pour la République (UDR)", type: "officiel" },
        { nom: "Marion Maréchal", fonction: "Députée européenne, présidente d'Identité-Libertés", type: "presume" }
      ],
      soutiens_note: "La divergence Bardella/Le Pen sur les retraites (mai-juillet 2026) est le principal point de tension interne identifié.",
      engagements: [
        { date: "2026-10-06", label: "6 octobre 2026", theme: "pouvoir_achat", resume: "Baisse la TVA sur les énergies, carburants compris, ramène la taxe sur les carburants à son niveau de 2017 et supprime la TVA sur 100 produits de première nécessité.", contexte: "Contre-budget 2027 du groupe Rassemblement national", source: { nom: "Groupe RN, dossier du contre-budget 2027", url: "https://back.deputes-rn.fr/wp-content/uploads/2026/10/GRN-CONTRE-BUDGET-2027-DOSSIER.pdf" }, statut: "pris" },
        { date: "2026-10-06", label: "6 octobre 2026", theme: "immigration", resume: "Réserve les prestations de solidarité aux étrangers ayant travaillé au moins cinq ans en France et les allocations familiales aux foyers dont un parent est français. Remplace l'aide médicale d'État par une aide limitée à l'urgence.", contexte: "Contre-budget 2027 du groupe Rassemblement national", source: { nom: "Groupe RN, dossier du contre-budget 2027", url: "https://back.deputes-rn.fr/wp-content/uploads/2026/10/GRN-CONTRE-BUDGET-2027-DOSSIER.pdf" }, statut: "pris" },
        { date: "2026-10-06", label: "6 octobre 2026", theme: "dette", resume: "Supprime trois impôts sur les entreprises (CFE, CVAE et C3S), remplace l'impôt sur la fortune immobilière par un impôt sur la fortune financière et taxe les rachats d'actions.", contexte: "Contre-budget 2027 du groupe Rassemblement national", source: { nom: "Groupe RN, dossier du contre-budget 2027", url: "https://back.deputes-rn.fr/wp-content/uploads/2026/10/GRN-CONTRE-BUDGET-2027-DOSSIER.pdf" }, statut: "pris" },
        { date: "2026-10-06", label: "6 octobre 2026", theme: "securite", resume: "Finance la construction de 30 000 places de prison.", contexte: "Contre-budget 2027 du groupe Rassemblement national", source: { nom: "Groupe RN, dossier du contre-budget 2027", url: "https://back.deputes-rn.fr/wp-content/uploads/2026/10/GRN-CONTRE-BUDGET-2027-DOSSIER.pdf" }, statut: "pris" },
        { date: "2026-10-06", label: "6 octobre 2026", theme: "europe", resume: "Réduit la contribution de la France au budget de l'Union européenne, de 8,9 Md€ selon son propre chiffrage.", contexte: "Contre-budget 2027 du groupe Rassemblement national", source: { nom: "Groupe RN, dossier du contre-budget 2027", url: "https://back.deputes-rn.fr/wp-content/uploads/2026/10/GRN-CONTRE-BUDGET-2027-DOSSIER.pdf" }, statut: "pris" },
        { date: "2026-11-27", label: "27 novembre 2026", theme: "autre", resume: "Outre-mer : fait voter dès les premiers mois une loi de programmation sur douze ans, relève de 10 % l'effort de l'État, soit près de 3 Md€ sur le quinquennat, réforme l'octroi de mer, garantit à chaque résident un aller-retour annuel vers l'Hexagone à prix encadré et crée un ministère d'État dédié.", contexte: "Conférence de presse avec Jordan Bardella", source: { nom: "LCP", url: "https://lcp.fr/actualites/pouvoir-d-achat-securite-aller-retour-dans-l-hexagone-ce-que-promet-marine-le-pen-aux" }, statut: "pris" },
        {
          date: "2026-11-17", label: "17 novembre 2026", theme: "retraites",
          resume: "Abroge la réforme de 2023 au 1er janvier 2028. Ramène l'âge légal à 62 ans avec 42 annuités, et à 60 ans avec 40 annuités pour ceux qui ont commencé à travailler avant 20 ans, avec des paliers intermédiaires selon l'âge du premier emploi stable. Crée un pilier de capitalisation obligatoire, d'abord financé par le Fonds de réserve pour les retraites, et durcit la validation des trimestres ainsi que la décote pour carrière incomplète.",
          contexte: "Conférence de presse de présentation de la réforme, avec Jordan Bardella et Jean-Philippe Tanguy",
          source: { nom: "France 24", url: "https://www.france24.com/fr/france/20261117-france-presidentielle-2027-reforme-des-retraites-marine-le-pen-depart-a-60-ou-62-ans-capitalisation-conditions-durcies" },
          statut: "pris"
        },
        {
          date: "2026-08-27", label: "27 août 2026", theme: "retraites",
          resume: "Ouvre un départ à 60 ans à ceux qui ont commencé à travailler avant 20 ans, avec un objectif de 42 annuités de cotisation, et fixe l'âge légal à 62 ans pour les autres.",
          chiffrage: "Environ 9 Md€ par an selon elle ; l'Institut Montaigne chiffre la mesure à 26,5 Md€",
          contexte: "Premier débat de la campagne, organisé par le Medef et diffusé sur LCI",
          source: { nom: "franceinfo", url: "https://www.franceinfo.fr/elections/presidentielle/dette-publique-retraites-reindustrialisation-ce-qu-il-faut-retenir-du-premier-debat-des-principaux-candidats-a-la-presidentielle_8165342.html" },
          statut: "pris"
        },
      ],
      quizCompatScores: {
        europe_3: -2,
        retraites_3: 2,
        retraites_1: 1, retraites_2: 2, immigration_1: 2, immigration_2: -2, securite_1: 2, securite_2: -2,
        ecologie_1: 2, ecologie_2: -1, ecologie_3: -2, laicite_1: 2, agriculture_1: 2, numerique_1: 2, defense_1: 2, pouvoir_achat_1: 0, pouvoir_achat_2: 1, dette_1: 0,
        europe_1: 2, europe_2: -2, institutions_1: 2, institutions_2: -1, education_1: -1, education_2: 0, sante_1: 1
      }
    },
    {
      slug: "nicolas-dupont-aignan",
      nom: "Nicolas Dupont-Aignan",
      parti: "Debout la France",
      bloc: "exdroite",
      fiche: true,
      statut: "en_lice",
      sondage: { label: "~1%", niveau: "faible", tendance: "stable" },
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 1.5, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 1, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 2, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 1.5, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 2, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 3, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 1.5, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 2, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 2, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 2, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 1.5, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 2, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 1.5, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 1, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 3, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 1, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 1, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 1, source: "Toluna Harris Interactive" }],
      historique: [
        { annee: 2012, resultat: "1.8%" },
        { annee: 2017, resultat: "4.7%" },
        { annee: 2022, resultat: "2.1%" }
      ],
      idees: ["Souveraineté / Frexit progressif", "RIC", "Réindustrialisation"],
      age: "65 ans (né le 7 mars 1961)",
      fonction_actuelle: "Maire de Yerres (Essonne, réélu en 2026) et président du parti Debout la France",
      parcours: {
        formation: "Sciences Po Paris (1982) puis ENA, promotion Liberté-Égalité-Fraternité (1987-1989)",
        mandats: [
          "Maire de Yerres (1995-2017 puis depuis 2026)",
          "Député de l'Essonne (1997-2024)",
          "Président du parti Debout la France (depuis 2008)"
        ],
        faits_marquants: [
          "Haut fonctionnaire dans les cabinets de François Bayrou puis Michel Barnier (1993-1995)",
          "Élu maire de Yerres en 1995 à 34 ans ; désendettement de la commune (de 45 à 26 M€ en 20 ans)",
          "Quitte l'UMP en 2007 en désaccord avec la candidature de Nicolas Sarkozy",
          "Fonde et préside Debout la France depuis 2008",
          "Quatrième candidature à la présidentielle après 2012, 2017 et 2022"
        ]
      },
      programme: {
        economie: ["Sortie de l'euro et retour au franc avec dévaluation contrôlée", "Taxes douanières de 10 à 15% sur les produits importés", "75% des marchés publics réservés aux produits fabriqués en France"],
        social: ["Âge de départ à 62 ans et neuf mois, avec un minimum de retraite par capitalisation", "Pension minimale garantie de 1 200 €/mois"],
        ecologie: ["Écologie « raisonnée » centrée sur le nucléaire plutôt que sur les renouvelables intermittents", "10 nouveaux EPR d'ici 2040, maintien du nucléaire à au moins 70% de la production électrique"],
        securite: ["Rétablissement des frontières nationales", "Primauté du droit national sur le droit européen en matière d'immigration"],
        institutions: ["Référendum d'initiative citoyenne (RIC)"],
        europe: ["Sortie de l'Union européenne (Frexit)", "Renégociation ou sortie de la CEDH et de la Charte des droits fondamentaux de l'UE sur les questions migratoires"]
      },
      positions: {
        retraites:   { stance: "pour",   detail: "Âge de départ à 62 ans et neuf mois et minimum de retraite par capitalisation, annoncés le 19 septembre 2026. Il défendait auparavant un retour à 62 ans." },
        immigration: { stance: "contre", detail: "Rétablissement des frontières nationales et primauté du droit français sur le droit européen en matière d'expulsions." },
        europe:      { stance: "contre", detail: "Défend une sortie de l'UE (Frexit), position durcie ces derniers mois par rapport à son ancienne ligne d'une « Europe des nations »." },
        nucleaire:   { stance: "pour",   detail: "Relance massive : 10 nouveaux EPR d'ici 2040, nucléaire maintenu à au moins 70% de la production électrique." },
        dette:       { stance: "nuance", detail: "Dénonce l'aggravation de la dette depuis 2017 (+1000 Md€) ; a évoqué par le passé une monétisation partielle de la dette." }
      },
      sources: [
        "https://en.wikipedia.org/wiki/Nicolas_Dupont-Aignan",
        "https://www.debout-la-france.fr/actualite/presidentielle-2027-jusqua-45-dintentions-de-vote-pour-nicolas-dupont-aignan/",
        "https://www.parlons-politique.fr/elections/sortie-de-lue-ce-que-promet-nicolas-dupont-aignan"
      ],
      changements_ligne: [
        { date: "13 janvier 2007", de: "Membre de l'UMP", vers: "Départ de l'UMP et candidature indépendante", contexte: "Quitte l'UMP la veille de l'investiture de Nicolas Sarkozy comme candidat du parti, lui reprochant d'étouffer les débats internes." },
        { date: "23 novembre 2008", de: "Sans parti après la rupture avec l'UMP", vers: "Fondation de Debout la France", contexte: "Crée ce mouvement avec l'ambition d'un troisième parti gaulliste et souverainiste." },
        { date: "2016-2026", de: "« Europe des nations » réformée de l'intérieur, prudent sur le Frexit", vers: "Frexit explicite « le plus vite possible » (3 mai 2026, plan en 3 étapes)", contexte: "Trajectoire graduelle : en 2016 pas favorable à un Frexit immédiat ; en 2017 dit avoir « évolué » sur l'euro sans vouloir en sortir purement ; 2023-2024 promeut le concept de « Bruxit » (sortie collective) ; décembre 2025 qualifie l'UE de « liberticide » ; le 3 mai 2026 (Grand Rendez-vous CNews/Europe1/Les Échos) appelle au Frexit avec un plan en 3 étapes (arrêt de la contribution nette, rétablissement des frontières, primauté du droit français)." }
      ],
      promesses_bilan: [],
      fact_checks: [
        { affirmation: "Nicolas Dupont-Aignan présente la contribution nette de la France à l'Union européenne comme une lourde charge de plusieurs milliards d'euros par an.", quizAffirmation: "Un candidat présente la contribution nette de la France à l'Union européenne comme une lourde charge de plusieurs milliards d'euros par an.", verdict: "trompeur", explication: "L'ordre de grandeur des montants bruts est globalement correct, mais la présentation est jugée trompeuse : le coût net réel représente environ 1% du PIB français, loin de l'image d'une charge écrasante.", mecanisme: "Chiffre brut isolé de son contexte (montant net, part du PIB) pour paraître plus impressionnant qu'il ne l'est.", sources: [{ nom: "franceinfo (« Le Vrai du Faux »)", url: "https://www.franceinfo.fr/replay-radio/le-vrai-du-faux/l-europe-coute-t-elle-une-fortune-a-la-france_7275042.html" }], date: "9 mai 2025" }
      ],
      fact_checks_note: "Aucun fact-check d'AFP Factuel, Les Décodeurs ou CheckNews trouvé sur Nicolas Dupont-Aignan pour 2025-2026 ; l'item ci-dessus provient d'une vérification journalistique équivalente.",
      positions_10_sujets: {
        pouvoir_achat: { synthese: "Attribue la hausse des prix à l'appartenance à l'UE ; propose un protectionnisme « intelligent » (droits de douane ciblés, 50 à 75% de la commande publique réservée à la production française).", direction: "protectionnisme et sortie UE" },
        retraites: { synthese: "Âge de départ à 62 ans et neuf mois, sans désindexation des pensions, avec un minimum de retraite par capitalisation et un fonds souverain. Il défendait auparavant un retour à 62 ans.", direction: "62 ans et neuf mois, part de capitalisation", source: { nom: "Europe 1, 19 septembre 2026", url: "https://www.europe1.fr/politique/presidentielle-2027-nicolas-dupont-aignan-promet-de-decoloniser-la-france-en-sortant-de-lue-1089125" } },
        securite: { synthese: "Appelle l'État à « reprendre en main » l'autorité, notamment la protection des enfants ; ligne de fermeté et de restauration de l'autorité publique.", direction: "durcissement / fermeté" },
        immigration: { synthese: "Rétablissement des frontières nationales et primauté du droit français sur le droit européen en matière d'expulsions.", direction: "rétablissement des frontières nationales" },
        sante: { synthese: "10 Md€/an pour l'hôpital public, titularisation des contractuels, suppression des ARS, un établissement de santé par département, doublement des effectifs de médecine scolaire.", direction: "renforcement du service public hospitalier" },
        ecologie: { synthese: "Écologie « raisonnée » opposée aux « excès punitifs » des Verts ; relocalisation, économie circulaire ; relance du nucléaire avec 10 nouveaux EPR d'ici 2040.", direction: "écologie pragmatique pro-nucléaire" },
        education: { synthese: "Hausse de 20% du salaire des enseignants, recentrage sur les savoirs fondamentaux, autorité et mérite.", direction: "revalorisation salariale, retour aux fondamentaux" },
        europe: { synthese: "Durcissement récent : appel explicite au Frexit « le plus vite possible » depuis mai 2026 (voir changements_ligne).", direction: "sortie de l'UE (Frexit)" },
        dette: { synthese: "Dénonce l'aggravation de la dette depuis 2017 (+1000 Md€) ; a évoqué par le passé une monétisation partielle de la dette.", direction: "dénonce l'aggravation depuis 2017" },
        institutions: { synthese: "Refondation démocratique dans l'esprit de la Ve République originelle, suppression de l'article 49.3, référendum d'initiative citoyenne à partir de 500 000 signatures.", direction: "renforcement de la démocratie directe" },
        laicite: { synthese: "Favorable à l'interdiction des signes religieux dans les services publics, hôpitaux et universités, mais juge qu'une interdiction dans la rue « n'a pas de sens » et relève de la liberté individuelle.", direction: "interdiction dans les services publics, pas dans la rue" },
        agriculture: { synthese: "Priorité à la sortie des accords de libre-échange (Mercosur inclus) et au retour à une PAC fondée sur la préférence communautaire, les prix garantis et des quotas ; interdiction des OGM tels que créés actuellement.", direction: "protectionnisme commercial, souveraineté alimentaire" },
        numerique: { synthese: "Défend un numérique souverain : cloud souverain français, espace numérique citoyen alternatif aux GAFA, taxe forfaitaire sur l'exploitation commerciale des données personnelles, et investissement massif dans l'intelligence artificielle pour créer un champion numérique européen.", direction: "souveraineté numérique, taxation des GAFAM" },
        logement: { synthese: "Vise 800 000 nouveaux propriétaires par an, la simplification des normes de construction et un doublement du budget MaPrimeRénov'.", direction: "accession à la propriété, simplification des normes" },
        defense: { synthese: "Propose la sortie du commandement militaire intégré de l'OTAN pour une pleine autonomie de défense nationale, tout en limitant la dissuasion nucléaire française au seul territoire national.", direction: "autonomie de défense, sortie du commandement intégré de l'OTAN" }
      },
      soutiens: [
        { nom: "Cécile Bayle de Jessé", fonction: "Vice-présidente de Debout la France", type: "officiel" },
        { nom: "Frédéric Guyard", fonction: "Secrétaire général de Debout la France", type: "officiel" },
        { nom: "Alexis Villepelet", fonction: "Porte-parole de Debout la France", type: "officiel" },
        { nom: "François Guillaume", fonction: "Membre d'honneur de Debout la France, ancien ministre", type: "officiel" }
      ],
      soutiens_note: "A publiquement appelé Florian Philippot et François Asselineau à le rejoindre pour unifier le camp souverainiste, mais aucun ralliement officiel n'est confirmé à ce jour.",
      engagements: [
        { date: "2026-09-19", label: "19 septembre 2026", theme: "europe", resume: "Fait sortir la France de l'Union européenne, une étape qu'il présente comme la condition de tout son programme.", contexte: "Discours de rentrée à Yerres", source: { nom: "Europe 1", url: "https://www.europe1.fr/politique/presidentielle-2027-nicolas-dupont-aignan-promet-de-decoloniser-la-france-en-sortant-de-lue-1089125" }, statut: "pris" },
        { date: "2026-09-19", label: "19 septembre 2026", theme: "retraites", resume: "Porte l'âge de départ à 62 ans et neuf mois, sans désindexer les pensions. Crée un minimum de retraite par capitalisation et un fonds souverain investi dans des entreprises françaises.", contexte: "Discours de rentrée à Yerres", source: { nom: "Europe 1", url: "https://www.europe1.fr/politique/presidentielle-2027-nicolas-dupont-aignan-promet-de-decoloniser-la-france-en-sortant-de-lue-1089125" }, statut: "pris" },
        { date: "2026-09-19", label: "19 septembre 2026", theme: "pouvoir_achat", resume: "Défiscalise les heures supplémentaires, supprime les frais de succession sur la résidence principale et plafonne le cumul des aides sociales sous le SMIC.", contexte: "Discours de rentrée à Yerres", source: { nom: "Europe 1", url: "https://www.europe1.fr/politique/presidentielle-2027-nicolas-dupont-aignan-promet-de-decoloniser-la-france-en-sortant-de-lue-1089125" }, statut: "pris" },
        { date: "2026-09-19", label: "19 septembre 2026", theme: "institutions", resume: "Instaure le référendum d'initiative citoyenne.", contexte: "Discours de rentrée à Yerres", source: { nom: "Europe 1", url: "https://www.europe1.fr/politique/presidentielle-2027-nicolas-dupont-aignan-promet-de-decoloniser-la-france-en-sortant-de-lue-1089125" }, statut: "pris" },
        { date: "2026-09-19", label: "19 septembre 2026", theme: "autre", resume: "Mène une politique protectionniste et cesse de subventionner les entreprises qui délocalisent, avec l'objectif de relocaliser deux millions d'emplois.", contexte: "Discours de rentrée à Yerres", source: { nom: "Europe 1", url: "https://www.europe1.fr/politique/presidentielle-2027-nicolas-dupont-aignan-promet-de-decoloniser-la-france-en-sortant-de-lue-1089125" }, statut: "pris" }
      ],
      quizCompatScores: {
        europe_3: 2,
        retraites_3: 2,
        retraites_1: -1, retraites_2: 1, immigration_1: 2, immigration_2: -2, securite_1: 1, securite_2: -1,
        ecologie_1: 2, ecologie_2: -1, ecologie_3: -1, laicite_1: 1, agriculture_1: 0, numerique_1: 2, logement_1: -1, pouvoir_achat_1: 0, pouvoir_achat_2: 0, dette_1: -1,
        europe_1: 2, europe_2: -2, institutions_1: 2, institutions_2: 1, education_1: -1, education_2: 2, sante_1: 1
      }
    },
    {
      slug: "eric-zemmour", nom: "Éric Zemmour", parti: "Reconquête", bloc: "exdroite", fiche: false,
      note: "ℹ️",
      noteDetail: "Président de Reconquête. A officialisé sa candidature le 10 novembre 2026, après l'avoir annoncée une première fois le 17 septembre. Il revendique 350 promesses de parrainages (LCP, 30 décembre 2026), un chiffre déclaratif.",
      sondage: { label: "~3%", niveau: "faible", tendance: "stable" },
      sondageHistorique: [{ date: "2026-07-11", label: "11 juillet", valeur: 3, source: "Elabe" }, { date: "2026-09-29", label: "29 sept.", valeur: 4, source: "IFOP" }, { date: "2026-10-08", label: "8 oct.", valeur: 5, source: "Toluna Harris Interactive" }, { date: "2026-10-22", label: "22 oct.", valeur: 4.5, source: "Ipsos bva" }, { date: "2026-11-05", label: "5 nov.", valeur: 4, source: "Toluna Harris Interactive" }, { date: "2026-11-13", label: "13 nov.", valeur: 4, source: "Elabe" }, { date: "2026-11-16", label: "16 nov.", valeur: 3, source: "IFOP" }, { date: "2026-11-17", label: "17 nov.", valeur: 3, source: "YouGov" }, { date: "2026-11-19", label: "19 nov.", valeur: 3, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 3, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 2, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 2, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 3, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 5, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 3, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 3, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 3, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 2, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 2.5, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 3, source: "Toluna Harris Interactive" }],
      historique: [{ annee: 2022, resultat: "7.07%" }], idees: ["Référendum sur la politique migratoire", "Deux millions d'immigrés en moins en cinq ans", "Expulsion des étrangers au chômage depuis plus de six mois"],
    },
    {
      slug: "florian-philippot", nom: "Florian Philippot", parti: "Les Patriotes", bloc: "exdroite", fiche: false,
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },

    {
      slug: "philippe-petit", nom: "Philippe Petit", parti: "Udem (Martinique)", bloc: "centre", fiche: false,
      note: "ℹ️",
      noteDetail: "Pharmacien à la retraite, président de l'Union des démocrates et écologistes de Martinique et de la fédération martiniquaise de l'UDI. Cherche ses parrainages depuis 2023. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Égalité entre l'outre-mer et l'Hexagone","Pouvoirs accrus pour les régions","Revenu minimum universel de 650 euros"]
    },
    {
      slug: "olivier-becht", nom: "Olivier Becht", parti: "Sans étiquette", bloc: "centre", fiche: false,
      note: "ℹ️",
      noteDetail: "Député du Haut-Rhin, ancien ministre délégué chargé du Commerce extérieur (2022-2024). A annoncé sa candidature le 24 septembre 2026 dans Paris Match, sans étiquette, bien qu'il siège dans le groupe de Gabriel Attal. Porte un « Projet France ». Disait le 22 décembre avoir « entre 200 et 250 » promesses de parrainages (franceinfo, cité par LCP), un chiffre déclaratif. Aucune position détaillée n'est reprise ici à ce stade.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: []
    },
    {
      slug: "gilles-platret", nom: "Gilles Platret", parti: "Divers droite", bloc: "droite", fiche: false,
      note: "ℹ️",
      noteDetail: "Maire de Chalon-sur-Saône et ancien vice-président des Républicains (2019-2023). S'est engagé « résolument vers 2027 » le 8 octobre 2026 en refusant pour le moment de prononcer le mot de candidat, et revendique une candidature indépendante des partis. Doit encore réunir les 500 parrainages.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Suppression des 35 heures", "Rétablissement des frontières nationales", "Interdiction des Frères musulmans en France", "Dette ramenée sous 100 % du PIB"]
    },

    // ================= INCLASSABLES =================
    {
      slug: "teddy-riner",
      programme_publie: { niveau: "aucun", detail: "Candidat déclaré le 9 novembre 2026. Il indique travailler son programme avec une équipe d'une vingtaine de personnes.", verifie: "2026-11-09" }, nom: "Teddy Riner", parti: "Sans étiquette", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Judoka, quintuple champion olympique et onze fois champion du monde, né à Pointe-à-Pitre. A annoncé sa candidature le 9 novembre 2026 sur X et dans Le Parisien, en se disant « ni de droite ni de gauche » et en visant le rôle de « président qui fédère ». Son programme est en cours d'élaboration avec une équipe d'une vingtaine de personnes : il a publié le 15 décembre un texte de priorités, « La France qu'on veut » (jeunesse, santé, environnement, simplification), sans mesures chiffrées. Lors de son premier meeting, le 26 décembre en Guadeloupe, il a annoncé un plan de cinq ans pour l'eau dans les outre-mer et un plafonnement négocié du prix de dix produits essentiels (LCP). Il dit vouloir poursuivre sa carrière sportive jusqu'aux Jeux de 2028. Fin novembre, il disait avoir dépassé la centaine de promesses de parrainages (LCP), un chiffre déclaratif.",
      sondage: { label: "~1%", niveau: "faible", tendance: "baisse" },
      sondageHistorique: [{ date: "2026-11-19", label: "19 nov.", valeur: 4, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 2, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 2, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 1.5, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 1.5, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 1.5, source: "IFOP" }, { date: "2026-12-11", label: "11 déc.", valeur: 1.5, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 1, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 1, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 1, source: "Toluna Harris Interactive" }],
      historique: [], idees: ["Réforme des retraites jugée indispensable", "Réduction des dépenses publiques", "Rapprochement du salaire net et du salaire brut par allègement de charges", "Lutte contre le racisme", "Plan de cinq ans pour l'eau dans les outre-mer", "Prix plafonnés pour dix produits essentiels outre-mer"]
    },
    {
      slug: "dominique-de-villepin", nom: "Dominique de Villepin", parti: "La France humaniste", bloc: "inclassable", fiche: false,
      statut: "en_lice",
      note: "ℹ️",
      noteDetail: "Ancien Premier ministre de Jacques Chirac, président du mouvement La France humaniste. A officialisé sa candidature le 20 novembre 2026 en conférence de presse à Paris, en se présentant comme une alternative au macronisme, à La France insoumise et au Rassemblement national. A présenté ses premières mesures le 23 novembre sur franceinfo. Il disait fin octobre avoir dépassé 300 promesses de parrainages (LCP), un chiffre déclaratif.",
      sondage: { label: "~2%", niveau: "faible", tendance: "stable" },
      sondageHistorique: [{ date: "2026-11-19", label: "19 nov.", valeur: 1, source: "Toluna Harris Interactive" }, { date: "2026-11-26", label: "26 nov.", valeur: 2, source: "OpinionWay" }, { date: "2026-11-26", label: "26 nov.", valeur: 3, source: "Cluster17" }, { date: "2026-11-30", label: "30 nov.", valeur: 2, source: "IFOP" }, { date: "2026-12-03", label: "3 déc.", valeur: 2.5, source: "Ipsos bva" }, { date: "2026-12-03", label: "3 déc.", valeur: 2, source: "Toluna Harris Interactive" }, { date: "2026-12-09", label: "9 déc.", valeur: 1.5, source: "IFOP" }, { date: "2026-12-09", label: "9 déc.", valeur: 1, source: "OpinionWay" }, { date: "2026-12-11", label: "11 déc.", valeur: 2, source: "Elabe" }, { date: "2026-12-15", label: "15 déc.", valeur: 2, source: "OpinionWay" }, { date: "2026-12-16", label: "16 déc.", valeur: 1.5, source: "IFOP" }, { date: "2026-12-17", label: "17 déc.", valeur: 2, source: "Toluna Harris Interactive" }],
      historique: [], idees: ["Retraite à points", "Fin des droits de succession sous un million d'euros, taux de 50 à 60 % au-delà", "Réexamen annuel des niches fiscales", "Déficit sous 3 % en un mandat"]
    },
    {
      slug: "natacha-polony", nom: "Natacha Polony", parti: "Sans étiquette", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Essayiste et journaliste, ancienne directrice de Marianne. A annoncé sa candidature le 14 octobre 2026 sur France Inter, sous le slogan « Nous sommes la France », en se présentant comme une candidature de rassemblement distincte des forces qui divisent et des responsables déjà passés au pouvoir. Revendique plus de 320 promesses de parrainages (France Inter, 29 décembre 2026), un chiffre déclaratif.",
      sondage: { label: "~1,5%", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Reconstruction de la puissance industrielle", "Souveraineté énergétique", "Restauration de l'autorité de l'école", "Lutte contre la corruption"]
    },
    {
      slug: "francois-asselineau", nom: "François Asselineau", parti: "UPR", bloc: "inclassable", fiche: false,
      sondage: { label: "~1,5%", niveau: "faible", tendance: "stable" },
      historique: [{ annee: 2017, resultat: "0.9%" }], idees: []
    },
    {
      slug: "clara-egger", nom: "Clara Egger", parti: "Solution Démocratique", bloc: "inclassable", fiche: false,
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },
    {
      slug: "antoine-mikolajczak", nom: "Antoine Mikolajczak", parti: "Équinoxe", bloc: "inclassable", fiche: false,
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },
    {
      slug: "mira-markovic", nom: "Mira Markovic", parti: "Parti animaliste", bloc: "inclassable", fiche: false,
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: []
    },
    {
      slug: "francis-lalanne", nom: "Francis Lalanne", parti: "France Libre", bloc: "inclassable", fiche: false,
      note: "⚖️",
      noteDetail: "Déclaré inéligible par le Conseil d'État jusqu'en octobre 2026 pour défaut de dépôt de son compte de campagne des européennes 2024, inéligibilité expirant avant la présidentielle 2027. Campagne soutenue par Dieudonné, déjà candidat à ses côtés aux européennes 2024 (liste à 0,04%).",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" }, historique: [], idees: []
    },
    {
      slug: "jean-lassalle", nom: "Jean Lassalle", parti: "Résistons", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Ancien député des Pyrénées-Atlantiques (2002-2022) et ancien maire de Lourdios-Ichère. Déjà candidat en 2017 et en 2022. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [{ annee: 2017, resultat: "1.21%" }, { annee: 2022, resultat: "3.13%" }], idees: ["Soutien financier aux conjoints d'agriculteurs"]
    },
    {
      slug: "augustin-billetdoux", nom: "Augustin Billetdoux", parti: "Sans étiquette", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Romancier et cadre dans une ONG. S'est déclaré en septembre 2025, pour une candidature « résolument à gauche », sans parti. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["« Capitalisme de service public »"]
    },
    {
      slug: "joel-cheve", nom: "Joël Chevé", parti: "La France adulte", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Masseur-kinésithérapeute dans la Manche, fondateur de l'association La France adulte. Candidature qui se veut apolitique. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Mécanisme de « remontées citoyennes »"]
    },
    {
      slug: "christian-collovati", nom: "Christian Collovati", parti: "Sans étiquette", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Ancien officier de marine, salarié du secteur privé à Brest. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["État d'urgence de six mois et couvre-feu","Réduction du nombre de parlementaires","Expulsion des étrangers en situation irrégulière"]
    },
    {
      slug: "sylvain-pierre-durif", nom: "Sylvain Pierre Durif", parti: "Sans étiquette", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "A annoncé sa candidature fin août 2026 et noué un partenariat avec Francis Lalanne et Dieudonné. N'avait pas pu se présenter en 2017. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Monarchie absolue de droit divin"]
    },
    {
      slug: "jean-francois-legendre", nom: "Jean-François Legendre", parti: "À nous maintenant", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Ancien chef d'entreprise des Alpes-de-Haute-Provence, se présente comme « une alternative citoyenne ». Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Démocratie participative","Pouvoirs accrus pour les maires","Réduction de la dette"]
    },
    {
      slug: "benoit-mathieu", nom: "Benoît Mathieu", parti: "Sans étiquette", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Ingénieur de formation. Parcourt la France à vélo depuis mars 2026 pour réunir les 500 parrainages. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Démocratie plus directe, citoyens davantage consultés"]
    },
    {
      slug: "manolo-mlekuz", nom: "Manolo Mlekuz", parti: "Trajectoire", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Âgé de 20 ans, parcourt la France en van à la recherche des 500 parrainages. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Assemblée constituante pour écrire une nouvelle Constitution"]
    },
    {
      slug: "erwan-rohou", nom: "Erwan Rohou", parti: "Mouvement écologiste indépendant", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Ingénieur, dirige la maintenance du tramway de Luxembourg. Son mouvement a été fondé en 1994 par Antoine Waechter. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Écologie « ni de droite ni de gauche »"]
    },
    {
      slug: "serge-tinland", nom: "Serge Tinland", parti: "Sans étiquette", bloc: "inclassable", fiche: false,
      note: "ℹ️",
      noteDetail: "Cadre de l'aéronautique, dans le Var. N'avait pas réuni les 500 parrainages en 2017 et en 2022. Source : franceinfo, liste des candidats déclarés, décembre 2026.",
      sondage: { label: "non testé", niveau: "faible", tendance: "stable" },
      historique: [], idees: ["Sortie du nucléaire","Abrogation du 49.3","Revenu universel"]
    }
  ]
};
