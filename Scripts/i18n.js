(function () {
  var LANG_KEY = 'site_lang';

  var T = {
    en: {
      /* --- Navigation --- */
      'nav.about': 'About',
      'nav.education': 'Education',
      'nav.experience': 'Experience',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.travel': 'Travel',
      'nav.contact': 'Contact',
      'nav.skip': 'Skip to content',
      'nav.menu': 'Menu',
      'nav.main_label': 'Main navigation',
      'nav.footer_label': 'Footer navigation',
      'page.title': 'Alexandre Bredillot — Data products and applied AI',
      'nav.dark': 'Dark mode',
      'nav.cmd': 'Open command menu',

      /* --- Hero (index) --- */
      'hero.now': 'Data Analytics Engineer · L’Oréal Beauty Tech',
      'hero.lead': 'Data products & applied AI',
      'hero.desc': 'I built n3gh, an independent supplement comparison tool. At L’Oréal, I developed Find Your Customer to bring customer data together.',
      'hero.magnify': 'Magnify the ASCII archangel',
      'hero.btn_projects': 'View my projects',
      'projects.n3gh.img': 'Images/n3gh-preview-en.webp',

      /* --- About --- */
      'about.title': 'How I work',
      'about.body': 'At La Banque Postale, I worked with the payments team to turn recurring checks into dashboards. At L’Oréal, I use the same starting point for a data product. What does someone need to find, check or decide in their day-to-day work?',

      'about.headline': 'Working with customer and payment data',
      'about.based': 'Based in Paris, France — mobile and open to relocation',
      'about.now_label': 'Currently',
      'about.now_body': 'Data Analytics Engineer in the Global Commerce Data Domain — built <strong>“Find Your Customer”</strong>, a React app on GCP, and formalising data contracts for priority Commerce data flows.',
      'about.stat.customers': 'customers searchable in “Find Your Customer”, the web app I designed — 100+ daily active users',
      'about.stat.mae': 'lower five-day forecast error across the six small-cap stocks in my MSc study',
      'about.stat.certs': 'certifications — IBM, Anthropic, Bloomberg & SAFe',
      'about.stat.langs': 'languages — French, English, Spanish, Russian, Romanian',
      'about.beyond_label': 'Beyond work',
      'about.travel_title': 'Travel blog',
      'about.travel_body': 'Photos, route maps and notes from my travels, starting with Vietnam.',

      /* --- Education --- */
      'edu.title': 'Education',
      'edu.edhec.period': 'Since 2025 — Lille, France',
      'edu.edhec.desc': 'Ranked #4 Business School in France. Focus on applied data science and AI for business.',
      'edu.edhec.core': '<strong>Core:</strong> Python for data analysis; statistical modeling &amp; inference; data mining &amp; machine learning (clustering/PCA, classification, ensembles), model validation &amp; interpretability.',
      'edu.edhec.advanced': '<strong>Advanced:</strong> Deep learning (Keras), NLP (topic modeling, embeddings, sentiment + intro to LLMs), time series forecasting (ARIMA/SARIMA + ML), scalable data management &amp; analytics engineering (SQL/cloud pipelines, production considerations).',
      'edu.edhec.applied': '<strong>Applied analytics:</strong> Web analytics stack (GA4/GTM, BigQuery SQL, Looker Studio) and business projects translating data into decision-ready dashboards and recommendations.',
      'edu.essca.period': '2022 — 2025 — Paris, France',
      'edu.essca.desc': 'Studied international management with coursework in finance and analytics.',
      'edu.essca.business': '<strong>Business, strategy &amp; project delivery:</strong> project management, strategy, organisational behaviour, cross-cultural management, business simulation.',
      'edu.essca.marketing': '<strong>Marketing, negotiation &amp; communication:</strong> marketing project, negotiation, market research, multimedia communication (campaigns &amp; stakeholder comms).',
      'edu.essca.finance': '<strong>Finance, economics &amp; governance:</strong> finance for managers, economics, political economy, international trade, intro to law &amp; international relations.',

      /* --- Experience --- */
      'exp.title': 'Professional Experience',
      'exp.current': 'Current',
      'exp.ongoing': 'Ongoing',
      'exp.more': 'Show {n} more',
      'exp.less': 'Show less',
      'exp.tag.treasury': 'Treasury',
      'exp.tag.reporting': 'Financial reporting',
      'exp.tag.ap': 'Accounts payable',
      'exp.tag.vat': 'VAT',
      'exp.tag.po': 'Product Ownership',
      'exp.tag.market': 'Market analysis',
      'exp.tag.campaigns': 'Email campaigns',
      'exp.tag.ads': 'Digital advertising',
      'exp.army.period': 'Since December 2022 · Fontevraud L\'Abbaye, France',
      'exp.army.role': 'Reserve Soldier',
      'exp.army.li1': 'Reserve soldier in the 6th squadron of a cavalry regiment specialized in NRBC.',
      'exp.army.li2': 'Trained and equipped to operate in and respond to Nuclear, Radiological, Biological, and Chemical (NRBC) threat environments.',
      'exp.army.li3': 'Experience in high-discipline operational settings, teamwork, and readiness for time-constrained missions.',
      'exp.loreal.period': 'July – December 2026 · Clichy, France',
      'exp.loreal.role': 'Data Analytics Engineer – Global Commerce Data Domain',
      'exp.loreal.li1': '<strong>Data Product Build (React &amp; GCP):</strong> Designed and deployed "Find Your Customer", a user-centered React web app on GCP (versioned on GitHub) that lets business and data teams search for a customer, view key information and easily access the underlying data from many sources that were previously scattered and unstructured.',
      'exp.loreal.li2': '<strong>Data Contracts &amp; SLAs:</strong> Contributing to the implementation or formalization of data contracts for the priority data flows of the Commerce scope, defining quality rules, alerting and expected service levels.',
      'exp.loreal.li3': '<strong>Master Data Harmonization:</strong> Structuring massive volumes of complex Master Data (10M customers, 40k+ points of sale, 10k sales reps in the Sales Force Structure) from the SAP ECC and TIBCO EBX source systems into scalable, business-ready assets.',
      'exp.loreal.li4': '<strong>Data Quality &amp; Remediation:</strong> Identifying and prioritizing personal data quality gaps on the Commerce scope, then steering the corrective actions with the IT teams.',
      'exp.loreal.li5': '<strong>Run &amp; Operational Continuity:</strong> Handling requests and incidents on the assigned scope within agreed timeframes, keeping transparent follow-up on open topics and maintaining up-to-date documentation for recurring processes.',
      'exp.loreal.li6': '<strong>Cross-Functional Collaboration:</strong> Working daily with Data Product Owners and Data Engineers on the Global Commerce Transformation strategy, building a structured understanding of Commerce and Data dynamics to become an identified point of contact and share an actionable synthesis with the SDDS Commerce team.',
      'exp.loreal.manager': 'Manager: Mr. Luc Bochet, Lead Data Product Owner',
      'exp.lbp.period': 'January – July 2025 · Paris, France',
      'exp.lbp.role': 'Data Analyst',
      'exp.lbp.li1': '<strong>Data flow governance:</strong> supervised and optimized payment flow processes with focus on SEPA/DSP2/IP compliance.',
      'exp.lbp.li2': '<strong>Business needs analysis &amp; implementation:</strong> partnered with stakeholders to understand needs, analyze processes, and deliver tailored reporting automation and KPI tracking improvements.',
      'exp.lbp.li3': '<strong>Automation &amp; reporting:</strong> built dashboards and monitoring tools (QlikSense, Dataiku, SQL, Python) and automated recurring reporting to reduce manual workload and improve real-time visibility.',
      'exp.lbp.li4': '<strong>XML file mapping:</strong> mapped and structured XML files to improve traceability, usability, and downstream integration.',
      'exp.lbp.li5': '<strong>Data flow optimization:</strong> identified anomalies, improved processes, and supported operational reliability for payment workflows.',
      'exp.lbp.li6': '<strong>Data quality management:</strong> implemented validation rules and automated error-detection mechanisms to increase accuracy and consistency of financial data.',
      'exp.lbp.li7': '<strong>Process improvement:</strong> identified bottlenecks in data workflows and delivered optimizations improving processing time and operational efficiency.',
      'exp.lbp.manager': 'Manager: Mr. Hervé Harvoire, Payment Hub Manager',
      'exp.sienna.period': 'January – July 2024 · Luxembourg',
      'exp.sienna.role': 'Accounts Payable',
      'exp.sienna.li1': '<strong>Treasury management &amp; reporting:</strong> executed daily treasury tasks, reconciled bank statements, and produced liquidity/cash reports; contributed to cash projections and month/year-end processes.',
      'exp.sienna.li2': '<strong>Management reporting &amp; analysis:</strong> supported reporting and performed financial analysis to help monitor portfolios and operational performance.',
      'exp.sienna.li3': '<strong>Accounting &amp; invoicing:</strong> processed and verified supplier invoices; managed sales invoices and maintained accounts payable/receivable; resolved discrepancies with vendors.',
      'exp.sienna.li4': '<strong>Regulatory compliance:</strong> supported VAT and Income Tax preparation and ensured adherence to internal policies and accounting standards.',
      'exp.sienna.li5': '<strong>Documentation &amp; payments:</strong> maintained audit-ready records and supported payment processing (checks, ACH, wire transfers); reconciled employee expense reports.',
      'exp.sienna.manager': 'Manager: Ms. Aija Livca, Account Payable Manager',
      'exp.easy.period': 'April – July 2023 · Issy-les-Moulineaux, France',
      'exp.easy.role': 'Business Development Assistant',
      'exp.easy.li1': 'Conducted market and sales performance analysis to identify trends and opportunities.',
      'exp.easy.li2': 'Coordinated incentive programs, email campaigns, and digital advertising to support client engagement.',
      'exp.easy.li3': 'Supported commercial activity by preparing quotations and assisting with business offers.',

      /* --- Skills --- */
      'skills.title': 'Skills',
      'skills.programming': 'Programming & Data',
      'skills.analytics': 'Analytics & BI Platforms',
      'skills.methods': 'Methods & Soft Skills',
      'skills.languages': 'Languages',
      'skills.lang.name_fr': 'French',
      'skills.lang.name_en': 'English',
      'skills.lang.name_es': 'Spanish',
      'skills.lang.name_ru': 'Russian',
      'skills.lang.name_ro': 'Romanian',
      'skills.lang.fr': 'Native',
      'skills.lang.en_level': 'Advanced (C1)',
      'skills.lang.es': 'Intermediate (B2)',
      'skills.lang.ru': 'Elementary (A2)',
      'skills.lang.ro': 'Beginner (A1)',
      'skills.certs': 'Certifications',
      'skills.interests': 'Interests',
      'skills.interest.finance': 'Finance & investing',
      'skills.interest.calisthenics': 'Calisthenics',
      'skills.interest.running': 'Running',
      'skills.interest.travel': 'Travelling',
      'skills.interest.motorsport': 'Motorsports',
      'skills.interest.games': 'Video games',

      /* --- Projects --- */
      'projects.title': 'Selected projects',
      'projects.thesis.kicker': 'MSc thesis · EDHEC, 2026',
      'projects.pipeline': 'Five-phase reproducible pipeline',
      'projects.p1': 'Feasibility audit',
      'projects.p2': 'Data engineering',
      'projects.p3': 'FinBERT sentiment scoring',
      'projects.p4': 'LSTM · chronological hold-out',
      'projects.p5': 'SHAP explainability',
      'projects.stat.mae': 'lower five-day forecast error',
      'projects.stat.articles': 'news articles',
      'projects.stat.days': 'daily stock observations',
      'projects.stat.tickers': 'stocks in the full dataset',
      'projects.thesis.title': 'Can the news help forecast nuclear stock returns?',
      'projects.thesis.desc': 'I tested whether news sentiment improves forecasts for six small-cap nuclear stocks. Adding FinBERT scores lowered the mean absolute error by <strong>5.18% on average at five days</strong>. The reduction was statistically significant for four of the six stocks. At one day, the model showed no overall improvement.',
      'projects.thesis.btn_dl': 'Read the thesis (PDF)',
      'projects.thesis.btn_code': 'Explore the analysis',
      'projects.tradbot.title': 'TRAD_BOT · Trading strategy research',
      'projects.tradbot.desc': 'I built a Python testbed for trading signals on Binance and Interactive Brokers. One experiment scores crypto news with FinBERT and a language model, then tests signals in a paper-trading account with position and loss limits.',
      'projects.tradbot.btn_view': 'Explore the experiments',
      'projects.folio.title': 'Folio · Portfolio dashboard',
      'projects.folio.desc': 'Folio shows how much of a position’s return comes from the stock and how much comes from exchange rates. I use it to track holdings in euros and compare three scenarios for the next year.',
      'projects.folio.btn_app': 'Open the app',
      'projects.folio.btn_code': 'Source Code',
      'projects.n3gh.kicker': 'Independent web app · FR / EN',
      'projects.n3gh.title': 'n3gh · Supplement comparison',
      'projects.n3gh.desc': 'Supplement labels use different doses and pack sizes. I built a bilingual comparison tool that shows the price per unit of active ingredient alongside the scoring method. Shoppers can check the catalogue offline in store.',
      'projects.n3gh.url': 'https://n3gh.com/compare/en/',
      'projects.n3gh.btn_view': 'Try the comparator',
      'projects.n3gh.btn_code': 'Source Code',
      'projects.dailynews.title': 'Dailynews · A morning edition for Kindle',
      'projects.dailynews.desc': 'I wanted to read the morning news on my Kindle. A scheduled Python workflow gathers articles on my interests, merges duplicate stories and sends one EPUB with a clickable front page.',
      'projects.dailynews.btn_view': 'See how it works',
      'projects.github': 'Browse all repositories',

      /* --- Contact --- */
      'contact.linkedin': 'LinkedIn',
      'contact.github_label': 'GitHub',
      'contact.open': 'Open to opportunities in data science, AI strategy, and data governance roles. Feel free to reach out!',
      'contact.cv': 'Download CV',
      'contact.banner_title': 'Let\'s work together',
      'contact.banner_body': 'Send me a message — I usually reply within a day.',
      'contact.copy': 'Copy',
      'contact.copy_label': 'Copy email address',
      'contact.copied': 'Email address copied to clipboard',

      /* --- Footer --- */
      'footer.rights': 'All rights reserved.',
      'footer.top': 'Back to top',

      /* --- Command palette (index) --- */
      'cmd.title': 'Command menu',
      'cmd.placeholder': 'Type a command or search…',
      'cmd.nav': 'Navigate',
      'cmd.actions': 'Actions',
      'cmd.copy': 'Copy email address',
      'cmd.thesis': 'Read the MSc thesis (PDF)',
      'cmd.linkedin': 'Open LinkedIn profile',
      'cmd.github': 'Open GitHub profile',
      'cmd.travel': 'Open the travel blog',
      'cmd.lang': 'Passer en français',
      'cmd.empty': 'No results',
      'cmd.hint_nav': 'navigate',
      'cmd.hint_run': 'select',
      'cmd.hint_close': 'close',

      /* --- Travel hero --- */
      'travel.hero.title': 'Travel Blog',
      'travel.hero.subtitle': 'Notes, photographs and impressions from the road',
      'travel.hero.desc': 'A personal log of places that have shaped my perspective — cities, mountains, and quiet streets, told through short stories and field notes.',
      'travel.hero.btn_browse': 'Browse Trips',
      'travel.hero.btn_globe': 'Open Globe',

      /* --- Travel intro --- */
      'travel.intro.title': 'About this blog',
      'travel.intro.body': 'Beyond data and finance, travelling has always been the most reliable way I know to learn faster. This page collects short pieces from recent trips — what I saw, what surprised me, and the little practical things worth remembering. Posts are added gradually whenever a destination is worth writing about.',

      /* --- Travel destinations --- */
      'travel.dest.title': 'Destinations',
      'travel.dest.subtitle': 'Click any trip to fly there on the globe below.',
      'travel.dest.recent': 'Recent trips',
      'travel.dest.by_continent': 'More trips by continent',
      'travel.dest.wishlist': 'Wishlist',

      /* --- Travel globe HUD --- */
      'travel.globe.idle': 'Drag to spin · Click a destination above to take off',
      'travel.globe.plotting': 'Plotting course to ',
      'travel.globe.landing': 'Landing in ',
      'travel.globe.soon_suffix': ' — story coming soon',

      /* --- Travel card dynamic text --- */
      'travel.card.soon': 'Soon',
      'travel.card.coming_soon': 'Coming soon',
      'travel.card.trip': 'trip',
      'travel.card.trips': 'trips',

      /* --- Travel CTA --- */
      'travel.cta.title': 'Want to talk travel?',
      'travel.cta.body': 'Recommendations, route ideas, or just sharing photos — happy to chat.',
      'travel.cta.btn_email': 'Send a message',
      'travel.cta.btn_back': 'Back to portfolio'
    },

    fr: {
      /* --- Navigation --- */
      'nav.about': 'À propos',
      'nav.education': 'Formation',
      'nav.experience': 'Expérience',
      'nav.skills': 'Compétences',
      'nav.projects': 'Projets',
      'nav.travel': 'Voyages',
      'nav.contact': 'Contact',
      'nav.skip': 'Aller au contenu',
      'nav.menu': 'Menu',
      'nav.main_label': 'Navigation principale',
      'nav.footer_label': 'Navigation de pied de page',
      'page.title': 'Alexandre Bredillot — Produits data et IA appliquée',
      'nav.dark': 'Mode sombre',
      'nav.cmd': 'Ouvrir le menu de commandes',

      /* --- Hero (index) --- */
      'hero.now': 'Data Analytics Engineer · L’Oréal Beauty Tech',
      'hero.lead': 'Produits data et IA appliquée',
      'hero.desc': 'J’ai créé n3gh, un comparateur indépendant de compléments alimentaires. Chez L’Oréal, j’ai développé Find Your Customer pour réunir les données clients.',
      'hero.magnify': 'Agrandir l’archange en ASCII',
      'hero.btn_projects': 'Voir mes projets',
      'projects.n3gh.img': 'Images/n3gh-preview-fr.webp',

      /* --- About --- */
      'about.title': 'Mon approche',
      'about.body': 'À La Banque Postale, j’ai travaillé avec l’équipe paiements pour automatiser des contrôles récurrents dans des tableaux de bord. Chez L’Oréal, je pars de la même question pour concevoir un produit data. Qu’est-ce qu’une personne a besoin de retrouver, de vérifier ou de décider au quotidien ?',

      'about.headline': 'Des données de paiement aux données clients',
      'about.based': 'Basé à Paris, France — mobile et ouvert à la relocalisation',
      'about.now_label': 'Actuellement',
      'about.now_body': 'Data Analytics Engineer au sein du Global Commerce Data Domain — j’ai développé <strong>« Find Your Customer »</strong>, une application React sur GCP, et formalise les data contracts des flux de données Commerce prioritaires.',
      'about.stat.customers': 'clients consultables dans « Find Your Customer », l’application web que j’ai conçue — plus de 100 utilisateurs actifs par jour',
      'about.stat.mae': 'de baisse moyenne de l’erreur de prévision à cinq jours sur les six petites capitalisations de mon mémoire',
      'about.stat.certs': 'certifications — IBM, Anthropic, Bloomberg & SAFe',
      'about.stat.langs': 'langues — français, anglais, espagnol, russe, roumain',
      'about.beyond_label': 'En dehors du travail',
      'about.travel_title': 'Blog voyage',
      'about.travel_body': 'Photos, itinéraires et carnets de voyage, en commençant par le Vietnam.',

      /* --- Education --- */
      'edu.title': 'Formation',
      'edu.edhec.period': 'Depuis 2025 — Lille, France',
      'edu.edhec.desc': 'Classée #4 parmi les grandes écoles de commerce en France. Spécialisation en data science appliquée et IA pour les entreprises.',
      'edu.edhec.core': '<strong>Tronc commun :</strong> Python pour l\'analyse de données ; modélisation statistique et inférence ; data mining et machine learning (clustering/ACP, classification, ensembles), validation de modèles et interprétabilité.',
      'edu.edhec.advanced': '<strong>Avancé :</strong> Deep learning (Keras), NLP (modélisation thématique, embeddings, sentiment + intro aux LLMs), prévision de séries temporelles (ARIMA/SARIMA + ML), gestion des données à grande échelle &amp; analytics engineering (SQL/pipelines cloud, aspects de mise en production).',
      'edu.edhec.applied': '<strong>Analytics appliqués :</strong> Stack web analytics (GA4/GTM, BigQuery SQL, Looker Studio) et projets business traduisant les données en tableaux de bord et recommandations décisionnels.',
      'edu.essca.period': '2022 — 2025 — Paris, France',
      'edu.essca.desc': 'Études en management international avec des cours de finance et d\'analyse.',
      'edu.essca.business': '<strong>Business, stratégie &amp; gestion de projet :</strong> gestion de projet, stratégie, comportement organisationnel, management interculturel, simulation d\'entreprise.',
      'edu.essca.marketing': '<strong>Marketing, négociation &amp; communication :</strong> projet marketing, négociation, étude de marché, communication multimédia (campagnes &amp; communication parties prenantes).',
      'edu.essca.finance': '<strong>Finance, économie &amp; gouvernance :</strong> finance pour managers, économie, économie politique, commerce international, introduction au droit &amp; relations internationales.',

      /* --- Experience --- */
      'exp.title': 'Expérience professionnelle',
      'exp.current': 'En cours',
      'exp.ongoing': 'En parallèle',
      'exp.more': 'Voir {n} de plus',
      'exp.less': 'Voir moins',
      'exp.tag.treasury': 'Trésorerie',
      'exp.tag.reporting': 'Reporting financier',
      'exp.tag.ap': 'Comptabilité fournisseurs',
      'exp.tag.vat': 'TVA',
      'exp.tag.po': 'Product Ownership',
      'exp.tag.market': 'Analyse de marché',
      'exp.tag.campaigns': 'Campagnes e-mail',
      'exp.tag.ads': 'Publicité digitale',
      'exp.army.period': 'Depuis décembre 2022 · Fontevraud L\'Abbaye, France',
      'exp.army.role': 'Soldat de réserve',
      'exp.army.li1': 'Soldat de réserve au 6e escadron d\'un régiment de cavalerie spécialisé NRBC.',
      'exp.army.li2': 'Formé et équipé pour opérer dans des environnements de menace Nucléaire, Radiologique, Biologique et Chimique (NRBC).',
      'exp.army.li3': 'Expérience dans des environnements opérationnels à haute discipline, travail en équipe et réactivité pour des missions sous contrainte de temps.',
      'exp.loreal.period': 'Juillet – Décembre 2026 · Clichy, France',
      'exp.loreal.role': 'Data Analytics Engineer – Global Commerce Data Domain',
      'exp.loreal.li1': '<strong>Développement d\'un produit data (React &amp; GCP) :</strong> conception et déploiement de "Find Your Customer", application web React centrée sur les besoins des utilisateurs, hébergée sur GCP et versionnée sur GitHub, qui permet aux équipes métier et data de rechercher un client, de visualiser ses informations clés et d\'accéder facilement aux données sous-jacentes, issues de nombreuses sources auparavant dispersées et non structurées.',
      'exp.loreal.li2': '<strong>Data contracts &amp; niveaux de service :</strong> contribution à la mise en place ou à la formalisation de data contracts sur les flux de données prioritaires du périmètre Commerce, avec définition des règles de qualité, des alertes et des niveaux de service attendus.',
      'exp.loreal.li3': '<strong>Harmonisation des Master Data :</strong> structuration de volumes massifs de Master Data complexes (10 M de clients, plus de 40 000 points de vente, 10 000 commerciaux dans la Structure de la Force de Vente) en actifs scalables et exploitables, à partir des systèmes sources SAP ECC et TIBCO EBX.',
      'exp.loreal.li4': '<strong>Qualité &amp; fiabilisation des données :</strong> identification et priorisation des écarts de qualité sur les données personnelles du périmètre Commerce, puis pilotage des actions correctrices avec les équipes IT.',
      'exp.loreal.li5': '<strong>Run &amp; continuité opérationnelle :</strong> traitement, dans les délais convenus, des demandes et des incidents sur le périmètre attribué ; suivi transparent des sujets ouverts et maintien d\'une documentation à jour pour les processus récurrents.',
      'exp.loreal.li6': '<strong>Collaboration inter-équipes :</strong> travail quotidien avec les Data Product Owners et les Data Engineers sur la stratégie Global Commerce Transformation, et développement d\'une compréhension structurée des dynamiques Commerce et Data pour devenir un interlocuteur identifié sur ces sujets et partager une synthèse directement exploitable avec l\'équipe SDDS Commerce.',
      'exp.loreal.manager': 'Manager : M. Luc Bochet, Lead Data Product Owner',
      'exp.lbp.period': 'Janvier – Juillet 2025 · Paris, France',
      'exp.lbp.role': 'Data Analyst',
      'exp.lbp.li1': '<strong>Gouvernance des flux de données :</strong> supervision et optimisation des processus de flux de paiements avec un focus sur la conformité SEPA/DSP2/IP.',
      'exp.lbp.li2': '<strong>Analyse des besoins métier &amp; mise en œuvre :</strong> collaboration avec les parties prenantes pour comprendre les besoins, analyser les processus et livrer des améliorations d\'automatisation de reporting et de suivi de KPIs sur mesure.',
      'exp.lbp.li3': '<strong>Automatisation &amp; reporting :</strong> création de tableaux de bord et d\'outils de monitoring (QlikSense, Dataiku, SQL, Python) et automatisation du reporting récurrent pour réduire la charge manuelle et améliorer la visibilité en temps réel.',
      'exp.lbp.li4': '<strong>Cartographie de fichiers XML :</strong> cartographie et structuration de fichiers XML pour améliorer la traçabilité, l\'utilisabilité et l\'intégration en aval.',
      'exp.lbp.li5': '<strong>Optimisation des flux de données :</strong> identification des anomalies, amélioration des processus et soutien à la fiabilité opérationnelle des flux de paiements.',
      'exp.lbp.li6': '<strong>Gestion de la qualité des données :</strong> mise en place de règles de validation et de mécanismes automatisés de détection d\'erreurs pour améliorer la précision et la cohérence des données financières.',
      'exp.lbp.li7': '<strong>Amélioration des processus :</strong> identification des goulots d\'étranglement dans les flux de données et livraison d\'optimisations améliorant les temps de traitement et l\'efficacité opérationnelle.',
      'exp.lbp.manager': 'Manager : M. Hervé Harvoire, Responsable Payment Hub',
      'exp.sienna.period': 'Janvier – Juillet 2024 · Luxembourg',
      'exp.sienna.role': 'Comptabilité Fournisseurs',
      'exp.sienna.li1': '<strong>Gestion de trésorerie &amp; reporting :</strong> exécution des tâches de trésorerie quotidiennes, rapprochement des relevés bancaires et production de rapports de liquidité/trésorerie ; contribution aux projections de trésorerie et aux clôtures mensuelles/annuelles.',
      'exp.sienna.li2': '<strong>Reporting de gestion &amp; analyse :</strong> soutien au reporting et réalisation d\'analyses financières pour le suivi des portefeuilles et de la performance opérationnelle.',
      'exp.sienna.li3': '<strong>Comptabilité &amp; facturation :</strong> traitement et vérification des factures fournisseurs ; gestion des factures de vente et tenue des comptes fournisseurs/clients ; résolution des litiges avec les prestataires.',
      'exp.sienna.li4': '<strong>Conformité réglementaire :</strong> soutien à la préparation de la TVA et de l\'impôt sur le revenu, et garantie du respect des politiques internes et des normes comptables.',
      'exp.sienna.li5': '<strong>Documentation &amp; paiements :</strong> tenue de registres prêts pour audit et soutien au traitement des paiements (chèques, virements) ; rapprochement des notes de frais des employés.',
      'exp.sienna.manager': 'Manager : Mme Aija Livca, Responsable Comptabilité Fournisseurs',
      'exp.easy.period': 'Avril – Juillet 2023 · Issy-les-Moulineaux, France',
      'exp.easy.role': 'Assistant Développement Commercial',
      'exp.easy.li1': 'Réalisation d\'analyses de marché et de performance commerciale pour identifier les tendances et opportunités.',
      'exp.easy.li2': 'Coordination de programmes d\'incentives, de campagnes email et de publicité digitale pour soutenir l\'engagement client.',
      'exp.easy.li3': 'Soutien à l\'activité commerciale par la préparation de devis et l\'aide à la rédaction d\'offres commerciales.',

      /* --- Skills --- */
      'skills.title': 'Compétences',
      'skills.programming': 'Programmation & Data',
      'skills.analytics': 'Plateformes Analytics & BI',
      'skills.methods': 'Méthodes & Savoir-être',
      'skills.languages': 'Langues',
      'skills.lang.name_fr': 'Français',
      'skills.lang.name_en': 'Anglais',
      'skills.lang.name_es': 'Espagnol',
      'skills.lang.name_ru': 'Russe',
      'skills.lang.name_ro': 'Roumain',
      'skills.lang.fr': 'Natif',
      'skills.lang.en_level': 'Avancé (C1)',
      'skills.lang.es': 'Intermédiaire (B2)',
      'skills.lang.ru': 'Élémentaire (A2)',
      'skills.lang.ro': 'Débutant (A1)',
      'skills.certs': 'Certifications',
      'skills.interests': 'Centres d\'intérêt',
      'skills.interest.finance': 'Finance & investissement',
      'skills.interest.calisthenics': 'Callisthénie',
      'skills.interest.running': 'Course à pied',
      'skills.interest.travel': 'Voyages',
      'skills.interest.motorsport': 'Sports mécaniques',
      'skills.interest.games': 'Jeux vidéo',

      /* --- Projects --- */
      'projects.title': 'Projets sélectionnés',
      'projects.thesis.kicker': 'Mémoire de MSc · EDHEC, 2026',
      'projects.pipeline': 'Pipeline reproductible en cinq phases',
      'projects.p1': 'Audit de faisabilité',
      'projects.p2': 'Ingénierie des données',
      'projects.p3': 'Scoring de sentiment FinBERT',
      'projects.p4': 'LSTM · validation chronologique',
      'projects.p5': 'Explicabilité SHAP',
      'projects.stat.mae': 'de baisse de l’erreur à cinq jours',
      'projects.stat.articles': 'articles d’actualité',
      'projects.stat.days': 'observations (un titre sur une journée)',
      'projects.stat.tickers': 'titres dans le jeu de données',
      'projects.thesis.title': 'Les actualités aident-elles à prévoir les rendements boursiers du nucléaire ?',
      'projects.thesis.desc': 'J’ai testé si le ton des actualités améliore les prévisions pour six petites capitalisations du nucléaire. À cinq jours, l’ajout des scores de FinBERT réduit de <strong>5,18 %</strong> l’erreur absolue moyenne sur ce groupe. La baisse est statistiquement significative pour quatre des six titres. À un jour, le modèle ne montre aucun gain global.',
      'projects.thesis.btn_dl': 'Lire le mémoire (PDF)',
      'projects.thesis.btn_code': 'Explorer l’analyse',
      'projects.tradbot.title': 'TRAD_BOT · Évaluation de stratégies de trading',
      'projects.tradbot.desc': 'J’ai développé en Python un outil pour tester des signaux de trading sur Binance et Interactive Brokers. Une expérience analyse les actualités crypto avec FinBERT et un modèle de langage, puis simule les prises de position avec des plafonds d’exposition et de perte.',
      'projects.tradbot.btn_view': 'Explorer les expériences',
      'projects.folio.title': 'Folio · Suivi de portefeuille',
      'projects.folio.desc': 'Folio distingue la variation du cours d’une action de l’effet du taux de change. Je m’en sers pour suivre mes positions en euros et comparer trois scénarios sur douze mois.',
      'projects.folio.btn_app': 'Ouvrir l’app',
      'projects.folio.btn_code': 'Code source',
      'projects.n3gh.kicker': 'Application indépendante · FR / EN',
      'projects.n3gh.title': 'n3gh · Comparateur de compléments alimentaires',
      'projects.n3gh.desc': 'Les dosages et les formats varient d’une marque à l’autre. J’ai créé un comparateur bilingue qui affiche le prix par quantité de principe actif et détaille la méthode de notation. En magasin, le catalogue se consulte aussi hors ligne.',
      'projects.n3gh.url': 'https://n3gh.com/compare/fr/',
      'projects.n3gh.btn_view': 'Essayer le comparateur',
      'projects.n3gh.btn_code': 'Code source',
      'projects.dailynews.title': 'Dailynews · Un journal du matin pour Kindle',
      'projects.dailynews.desc': 'Je voulais lire les nouvelles du matin sur ma liseuse. Chaque jour, un programme Python sélectionne des articles sur les sujets que je suis, regroupe les doublons et envoie à ma Kindle un EPUB avec un sommaire cliquable.',
      'projects.dailynews.btn_view': 'Voir le fonctionnement',
      'projects.github': 'Voir tous mes dépôts GitHub',

      /* --- Contact --- */
      'contact.linkedin': 'LinkedIn',
      'contact.github_label': 'GitHub',
      'contact.open': 'Disponible pour des opportunités en data science, stratégie IA et gouvernance des données. N\'hésitez pas à me contacter !',
      'contact.cv': 'Télécharger le CV',
      'contact.banner_title': 'Travaillons ensemble',
      'contact.banner_body': 'Envoyez-moi un message — je réponds généralement sous 24 h.',
      'contact.copy': 'Copier',
      'contact.copy_label': 'Copier l’adresse e-mail',
      'contact.copied': 'Adresse e-mail copiée dans le presse-papiers',

      /* --- Footer --- */
      'footer.rights': 'Tous droits réservés.',
      'footer.top': 'Retour en haut',

      /* --- Command palette (index) --- */
      'cmd.title': 'Menu de commandes',
      'cmd.placeholder': 'Tapez une commande ou recherchez…',
      'cmd.nav': 'Naviguer',
      'cmd.actions': 'Actions',
      'cmd.copy': 'Copier l’adresse e-mail',
      'cmd.thesis': 'Lire la thèse de MSc (PDF)',
      'cmd.linkedin': 'Ouvrir le profil LinkedIn',
      'cmd.github': 'Ouvrir le profil GitHub',
      'cmd.travel': 'Ouvrir le blog voyage',
      'cmd.lang': 'Switch to English',
      'cmd.empty': 'Aucun résultat',
      'cmd.hint_nav': 'naviguer',
      'cmd.hint_run': 'valider',
      'cmd.hint_close': 'fermer',

      /* --- Travel hero --- */
      'travel.hero.title': 'Blog Voyage',
      'travel.hero.subtitle': 'Notes, photos et impressions du voyage',
      'travel.hero.desc': 'Un journal personnel des lieux qui ont façonné ma perspective — villes, montagnes et ruelles tranquilles, racontés à travers de courts récits et des notes de terrain.',
      'travel.hero.btn_browse': 'Explorer les destinations',
      'travel.hero.btn_globe': 'Ouvrir le globe',

      /* --- Travel intro --- */
      'travel.intro.title': 'À propos de ce blog',
      'travel.intro.body': 'Au-delà des données et de la finance, voyager a toujours été pour moi le moyen le plus fiable d\'apprendre plus vite. Cette page rassemble de courts textes issus de voyages récents — ce que j\'ai vu, ce qui m\'a surpris, et les petites choses pratiques qui méritent d\'être retenues. Les articles sont ajoutés progressivement dès qu\'une destination mérite d\'être racontée.',

      /* --- Travel destinations --- */
      'travel.dest.title': 'Destinations',
      'travel.dest.subtitle': 'Cliquez sur un voyage pour le visualiser sur le globe ci-dessous.',
      'travel.dest.recent': 'Voyages récents',
      'travel.dest.by_continent': 'Plus de voyages par continent',
      'travel.dest.wishlist': 'Liste de souhaits',

      /* --- Travel globe HUD --- */
      'travel.globe.idle': 'Faites glisser pour tourner · Cliquez sur une destination pour décoller',
      'travel.globe.plotting': 'Calcul du trajet vers ',
      'travel.globe.landing': 'Atterrissage à ',
      'travel.globe.soon_suffix': ' — récit à venir',

      /* --- Travel card dynamic text --- */
      'travel.card.soon': 'Bientôt',
      'travel.card.coming_soon': 'Bientôt disponible',
      'travel.card.trip': 'voyage',
      'travel.card.trips': 'voyages',

      /* --- Travel CTA --- */
      'travel.cta.title': 'Envie de parler voyages ?',
      'travel.cta.body': 'Recommandations, idées d\'itinéraires ou simple échange de photos — avec plaisir.',
      'travel.cta.btn_email': 'Envoyer un message',
      'travel.cta.btn_back': 'Retour au portfolio'
    }
  };

  function tKey(key, lang) {
    lang = lang || document.documentElement.lang || 'en';
    return (T[lang] && T[lang][key] !== undefined ? T[lang][key] : (T['en'][key] || key));
  }

  function applyLang(lang) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = tKey(el.getAttribute('data-i18n'), lang);
      if (val !== undefined) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var val = tKey(el.getAttribute('data-i18n-html'), lang);
      if (val !== undefined) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = tKey(el.getAttribute('data-i18n-aria'), lang);
      if (val !== undefined) el.setAttribute('aria-label', val);
    });
    ['href', 'src'].forEach(function (attr) {
      var key = 'data-i18n-' + attr;
      document.querySelectorAll('[' + key + ']').forEach(function (el) {
        var value = tKey(el.getAttribute(key), lang);
        if (el.getAttribute(attr) !== value) el.setAttribute(attr, value);
      });
    });
    document.querySelectorAll('.lang-opt').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'fr') lang = 'en'; // ro retired — saved prefs fall back
    var effective = lang;
    document.documentElement.lang = effective;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyLang(effective);
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: effective } }));
  }

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved) return saved;
    } catch (e) {}
    return /^fr(?:-|$)/i.test(navigator.language) ? 'fr' : 'en';
  }

  window.T = T;
  window.tKey = tKey;
  window.setLang = setLang;
  window.currentLang = function () { return document.documentElement.lang || 'en'; };

  document.addEventListener('DOMContentLoaded', function () {
    setLang(getSavedLang());
  });
})();
