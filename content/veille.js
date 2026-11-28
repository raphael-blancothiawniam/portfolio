/*
  VEILLE TECHNOLOGIQUE
  ---------------------------------------------------------------------------
  Pour ajouter un article : copie un bloc { ... } dans la liste, puis remplis
  les champs. La page les trie par date (le plus récent d'abord) et les montre
  5 par 5, avec un filtre par thème. Résumé : une phrase courte (90 caractères environ).

  date    : AAAA-MM-JJ (la date de publication de l'article)
  theme   : un de ces thèmes, écrit exactement ainsi :
            "Cybersécurité", "IA et cybersécurité", "Sécurité des réseaux",
            "Cloud computing", "Vulnérabilités", "Actualités informatiques"
  titre   : ton titre, court (70 caractères au plus)
  resume  : ton résumé en une ou deux phrases, avec tes mots
  angle   : facultatif, "Attaque" ou "Défense"
  source  : le nom du site
  url     : le lien vers l'article
  image   : facultatif, chemin d'une image à toi (ex. "img/veille/ivanti.jpg")

  L'étiquette « Nouveau » s'affiche seule sur les articles de moins de 10 jours.
*/
window.VEILLE = [
  {
    date: "2026-11-19",
    theme: "Vulnérabilités",
    angle: "Attaque",
    titre: "VMware vCenter : une faille déjà exploitée",
    resume: "La CVE-2026-123890 touche vCenter 7, 8 et 9 et est déjà exploitée.",
    source: "Centre canadien pour la cybersécurité",
    url: "https://www.cyber.gc.ca/fr/alertes-avis/bulletin-securite-vmware-av26-1185"
  },
  {
    date: "2026-11-17",
    theme: "Cybersécurité",
    angle: "Défense",
    titre: "NIS 2 : l'Assemblée adopte la loi Résilience",
    resume: "Adoptée par 464 voix contre 64, avec deux ans de retard sur l'échéance européenne.",
    source: "Next",
    url: "https://next.ink/268104/derniere-ligne-droite-pour-le-pjl-resilience-qui-passe-le-vote-solennel-a-lassemblee/"
  },
  {
    date: "2026-11-16",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "Ipsos confirme une intrusion dans un système interne",
    resume: "Plainte déposée le 11 novembre ; le groupe dit ses opérations intactes.",
    source: "Clubic",
    url: "https://www.clubic.com/actualite-639574-ipsos-confirme-une-intrusion-dans-son-systeme-informatique.html"
  },
  {
    date: "2026-11-03",
    theme: "IA et cybersécurité",
    angle: "Défense",
    titre: "Le NCSC britannique : l'IA révèle les failles plus qu'elle n'en crée",
    resume: "Son rapport annuel évalue l'effet de l'IA sur les intrusions et alerte sur les infrastructures critiques d'ici 2028.",
    source: "NCSC",
    url: "https://www.ncsc.gov.uk/collection/annual-review-2026/understanding-threat/ai-impact-cyber-threat"
  },
  {
    date: "2026-11-02",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "Contrôle technique : 18 millions d'automobilistes exposés",
    resume: "Auto-Planning, prestataire de prise de rendez-vous, a confirmé le piratage ; près de 14 millions de plaques en jeu.",
    source: "Journal du Geek",
    url: "https://www.journaldugeek.com/2026/11/02/piratage-de-14-millions-de-plaque-dimmatriculation-que-risquez-vous-si-vous-etes-concernes/"
  },
  {
    date: "2026-11-19",
    theme: "IA et cybersécurité",
    angle: "Attaque",
    titre: "La Commission européenne visée par une attaque menée avec une IA",
    resume: "Une plateforme d'intrusion autonome serait en cause ; attaque détectée le 22 octobre.",
    source: "Next",
    url: "https://next.ink/268532/cyberattaque-a-la-commission-europeenne-une-plateforme-agentique-de-pentest-mise-en-cause/"
  },
  {
    date: "2026-11-18",
    theme: "IA et cybersécurité",
    angle: "Attaque",
    titre: "Google décrit une attaque menée de bout en bout par un agent IA",
    resume: "Un agent IA a mené seul une chaîne d'exploitation ; des sites français étaient visés.",
    source: "Siècle Digital",
    url: "https://siecledigital.fr/2026/11/18/une-ia-capable-de-mener-seule-des-cyberattaques-frappe-des-sites-francais-selon-google/"
  },
  {
    date: "2026-11-12",
    theme: "Cybersécurité",
    angle: "Défense",
    titre: "Fuites de données : le point de l'ANSSI sur octobre 2026",
    resume: "64 violations de données en un mois, dont des failles IDOR à la CAF et à France Travail.",
    source: "IT-Connect",
    url: "https://www.it-connect.fr/reactiv-anssi-point-situation-fuites-donnees-caf-france-travail/"
  },
  {
    date: "2026-11-10",
    theme: "Cybersécurité",
    angle: "Défense",
    titre: "NIS 2 : la loi Résilience examinée à l'Assemblée nationale",
    resume: "Près de 15 000 organisations françaises dans 18 secteurs auront de nouvelles obligations.",
    source: "Le Monde Informatique",
    url: "https://www.lemondeinformatique.fr/cybersecurite-conformite/nis-2-la-loi-resilience-arrive-enfin-a-l-assemblee"
  },
  {
    date: "2026-11-10",
    theme: "Actualités informatiques",
    angle: "Défense",
    titre: "Correctifs Microsoft de novembre 2026",
    resume: "Windows Server 2025 et .NET concernés ; la faille CVE-2026-124194 est déjà exploitée.",
    source: "Centre canadien pour la cybersécurité",
    url: "https://www.cyber.gc.ca/fr/alertes-avis/bulletin-securite-microsoft-correctif-cumulatif-mensuel-novembre-2026-av26-1142"
  },
  {
    date: "2026-11-09",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "L'ANSSI détaille le sabotage des chambres froides de la grande distribution",
    resume: "Contrôleurs de froid de 700 magasins compromis ; la France accuse l'Iran.",
    source: "ANSSI",
    url: "https://cyber.gouv.fr/actualites/campagnes-de-d%C3%A9stabilisation-et-sabotage-men%C3%A9es-%C3%A0-lencontre-des-int%C3%A9r%C3%AAts-fran%C3%A7ais-par-la-r%C3%A9publique-islamique-diran/"
  },
  {
    date: "2026-11-05",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "Établissement français du sang : des congélateurs réglés à 110 °C",
    resume: "Un prestataire de froid piraté la nuit du 1er au 2 novembre ; trois sites touchés.",
    source: "IT-Connect",
    url: "https://www.it-connect.fr/cyberattaque-efs-coolworld-congelateurs-plasma/"
  },
  {
    date: "2026-11-02",
    theme: "Cybersécurité",
    angle: "Défense",
    titre: "Google démantèle le botnet XCPE : 1,3 million de box Android TV",
    resume: "Une porte dérobée préinstallée par le fabricant, exclu d'Android par Google.",
    source: "BleepingComputer",
    url: "https://bleepingcomputer.com/news/security/google-disrupts-million-device-xcpe-android-malware-botnet-bans-tv-box-maker"
  },
  {
    date: "2026-11-02",
    theme: "Vulnérabilités",
    angle: "Attaque",
    titre: "Ivanti Connect Secure : trois failles exploitées, alerte du CERT-FR",
    resume: "Exécution de code et élévation de privilèges : corriger, puis chercher une compromission.",
    source: "Ayinedjimi Consultants",
    url: "https://ayinedjimi-consultants.fr/news/ivanti-connect-secure-certfr-2026-ale-013"
  },
  {
    date: "2026-10-07",
    theme: "Cloud computing",
    titre: "Orange Business obtient une nouvelle qualification SecNumCloud",
    resume: "Une offre de plus qualifiée par l'ANSSI, après l'arrêté qui approuve le référentiel 3.2.",
    source: "Le Monde Informatique",
    url: "https://www.lemondeinformatique.fr/actualites/lire-orange-muscle-son-offre-secnumcloud-100841.html"
  },
  {
    date: "2026-09-10",
    theme: "Sécurité des réseaux",
    angle: "Attaque",
    titre: "Cisco, Citrix et Fortinet ajoutés au catalogue KEV de la CISA",
    resume: "Dont CVE-2026-20079, contournement d'authentification noté 10 sur 10 chez Cisco.",
    source: "The Hacker News",
    url: "https://thehackernews.com/2026/09/cisa-flags-exploited-cisco-citrix.html"
  },
  {
    date: "2026-09-07",
    theme: "Cybersécurité",
    angle: "Défense",
    titre: "L'ANSSI crée une capacité de réaction renforcée pour l'État",
    resume: "Une équipe d'intervention dédiée aux cyberattaques visant les services de l'État.",
    source: "ANSSI",
    url: "https://cyber.gouv.fr/actualites/cyberattaques-lanssi-met-en-place-une-capacite-renforcee-de-reaction-dediee-aux-services-de-letat/"
  },
  {
    date: "2026-07-22",
    theme: "IA et cybersécurité",
    angle: "Attaque",
    titre: "Rançongiciels : l'IA rend l'hameçonnage plus crédible",
    resume: "65 % des victimes interrogées disent que l'IA a rendu l'attaque plus efficace.",
    source: "Proofpoint",
    url: "https://www.proofpoint.com/us/newsroom/press-releases/proofpoint-research-finds-65-organizations-affected-ransomware-say-ai-made"
  },
  {
    date: "2026-07-07",
    theme: "IA et cybersécurité",
    angle: "Défense",
    titre: "Un plan européen face aux modèles d'IA avancés en cybersécurité",
    resume: "L'ENISA et le JRC créeront une plateforme pour tester l'IA appliquée à la cybersécurité.",
    source: "Commission européenne",
    url: "https://commission.europa.eu/news-and-media/news/new-eu-plan-address-risks-and-opportunities-advanced-ai-cybersecurity-2026-07-07_fr"
  },
  {
    date: "2026-04-30",
    theme: "IA et cybersécurité",
    angle: "Défense",
    titre: "Adoption prudente de l'IA agentive : un guide des Five Eyes",
    resume: "Les risques des agents IA, dont l'injection de prompt, et comment les sécuriser.",
    source: "Centre canadien pour la cybersécurité",
    url: "https://www.cyber.gc.ca/fr/orientation/adoption-prudente-lia-agentive"
  },
  {
    date: "2026-02-04",
    theme: "IA et cybersécurité",
    angle: "Défense",
    titre: "L'IA générative face aux attaques informatiques : la synthèse du CERT-FR",
    resume: "Comment les attaquants utilisent l'IA en 2025, et les recommandations de l'ANSSI.",
    source: "CERT-FR",
    url: "https://www.cert.ssi.gouv.fr/uploads/CERTFR-2026-CTI-001.pdf"
  },
  {
    date: "2026-11-19",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "France Travail : 1,55 million de dossiers mis en vente",
    resume: "Le vendeur relie la base à la fuite des Missions locales de 2025 : identité, n° de Sécurité sociale, coordonnées.",
    source: "Leto",
    url: "https://www.leto.legal/news/france-travail-1-55-million-dossiers-mis-en-vente-cyberattaque-2025"
  },
  {
    date: "2026-11-19",
    theme: "Sécurité des réseaux",
    angle: "Attaque",
    titre: "Cisco Expressway : une faille exploitée juste après la sortie d'un PoC",
    resume: "Selon F6, quatre équipements en cluster ont été compromis dans une organisation russe ; correctif en X15.5.20.",
    source: "SecurityWeek",
    url: "https://securityweek.com/hackers-exploit-cisco-expressway-vulnerability-soon-after-poc-release"
  },
  {
    date: "2026-11-18",
    theme: "Cybersécurité",
    angle: "D\u00e9fense",
    titre: "Mots de passe stockés en clair : 5 millions d'euros d'amende",
    resume: "La CNIL sanctionne une sécurité insuffisante et une conservation trop longue des données clients.",
    source: "CNIL",
    url: "https://cnil.fr/fr/conservation-des-mots-de-passe-sanction-5-millions-deuros"
  },
  {
    date: "2026-11-17",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "Optimizely : des scripts piégés sur les sites de 178 organisations",
    resume: "Le 16 novembre, la plateforme de tests a diffusé un code de vol de cartes bancaires chez ses clients.",
    source: "Next",
    url: "https://next.ink/268010/piratee-la-plateforme-de-tests-optimizely-a-servi-des-scripts-malveillants-a-ses-clients/"
  },
  {
    date: "2026-11-17",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "Maileva (La Poste) : 22 millions de personnes concernées",
    resume: "Noms et adresses de destinataires de courriers exposés ; risque d'hameçonnage ciblé.",
    source: "eSecurity Planet",
    url: "https://www.esecurityplanet.com/fr/threats/la-cyberattaque-contre-la-poste-expose-les-donnees-personnelles-de-22-millions-de-personnes/"
  },
  {
    date: "2026-11-17",
    theme: "Cybersécurité",
    angle: "D\u00e9fense",
    titre: "CNIL : 38 sanctions simplifiées de juin à octobre 2026",
    resume: "302 800 € d'amendes au total pour cookies, sécurité des données, prospection et refus de coopérer.",
    source: "CNIL",
    url: "https://cnil.fr/fr/node/169161"
  },
  {
    date: "2026-11-16",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "La panne Microsoft 365 recyclée en appât d'hameçonnage",
    resume: "De faux avis de service citant le vrai numéro d'incident menacent d'effacer des messages sous 24 h.",
    source: "SecurityWeek",
    url: "https://securityweek.com/microsoft-rules-out-cyberattack-in-outage-warns-of-phishing-campaign"
  },
  {
    date: "2026-11-15",
    theme: "Cloud computing",
    titre: "Microsoft publie son rapport sur la panne de Microsoft 365",
    resume: "Rapport préliminaire : incident du 12 novembre 16 h 20 UTC au 13 novembre 16 h 10 UTC.",
    source: "Microsoft, via Next",
    url: "https://next.ink/wp-content/uploads/2026/11/PostIncidentReport.pdf"
  },
  {
    date: "2026-11-13",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "Le fabricant de drones Quantum Systems victime d'une cyberattaque",
    resume: "L'industriel allemand de la défense a été touché fin octobre.",
    source: "DH (AFP)",
    url: "https://www.dhnet.be/dernieres-depeches/2026/11/13/le-fabricant-allemand-de-drones-quantum-systems-victime-dune-cyberattaque-fin-octobre-OMF5LNYQXJBTBKJGJ4BFVCFVUU/"
  },
  {
    date: "2026-11-13",
    theme: "Cybersécurité",
    angle: "D\u00e9fense",
    titre: "Cyberattaques contre l'État : une accalmie encore fragile",
    resume: "Les académies ont subi plusieurs incidents de juillet à septembre ; le calme revenu reste précaire.",
    source: "Acteurs publics",
    url: "https://acteurspublics.fr/articles/cyberattaques-contre-letat-apres-la-crise-de-lete-une-accalmie-encore-fragile/"
  },
  {
    date: "2026-11-13",
    theme: "Cloud computing",
    angle: "Attaque",
    titre: "Biélorussie : l'hébergeur ActiveCloud paralysé par un rançongiciel",
    resume: "Sites, messagerie et serveurs virtuels coupés ; l'hébergeur dit n'avoir vu aucun vol de données.",
    source: "The Record",
    url: "https://therecord.media/belarus-cloud-provider-activecloud-ransomware-attack"
  },
  {
    date: "2026-11-12",
    theme: "Cloud computing",
    titre: "Panne mondiale de Microsoft 365 : Outlook, Teams et Copilot coupés",
    resume: "La coupure a commencé le 12 novembre et le retour à la normale a pris plus d'une journée.",
    source: "BleepingComputer",
    url: "https://bleepingcomputer.com/news/microsoft/massive-microsoft-365-outage-disrupts-outlook-teams-copilot-worldwide"
  },
  {
    date: "2026-11-12",
    theme: "Cybersécurité",
    angle: "D\u00e9fense",
    titre: "Le FBI démantèle FaceStealer, une arnaque nord-coréenne en visio",
    resume: "Faux appels Zoom ou Teams et vidéos préenregistrées : plus de 400 M$ volés en 18 mois.",
    source: "Nextgov",
    url: "https://www.nextgov.com/cybersecurity/2026/11/fbi-disrupts-intricate-north-korean-fake-call-scheme-tied-400m-crypto-theft/417200/"
  },
  {
    date: "2026-11-12",
    theme: "IA et cybersécurité",
    angle: "Attaque",
    titre: "Le framework IA Cairn utilisé contre 19 organisations",
    resume: "Selon Unit 42, 25 opérations autonomes ont touché 10 cibles, surtout dans les puces et la défense.",
    source: "Cybersecurity Dive",
    url: "https://cybersecuritydive.com/news/china-hacker-ai-tool-campaign-us-defense-semiconductor/874619"
  },
  {
    date: "2026-11-11",
    theme: "Vulnérabilités",
    angle: "Attaque",
    titre: "Cisco BroadWorks : une faille XXE exploitée, alerte de la CISA",
    resume: "CVE-2026-20320 entre au catalogue KEV ; correctif exigé avant le 24 novembre pour les agences fédérales.",
    source: "BleepingComputer",
    url: "https://bleepingcomputer.com/news/security/cisa-flags-cisco-broadworks-flaw-as-actively-exploited-in-attacks"
  },
  {
    date: "2026-11-11",
    theme: "Sécurité des réseaux",
    titre: "Fortinet : failles critiques dans le routage OSPF et BGP de FortiOS",
    resume: "Contournement d'authentification dans OSPF et erreur de troncature dans BGP ; mises à jour publiées.",
    source: "CIS (MS-ISAC)",
    url: "https://cisecurity.org/advisory/multiple-vulnerabilities-in-fortinet-products-could-allow-for-arbitrary-code-execution_2026-133"
  },
  {
    date: "2026-11-10",
    theme: "Vulnérabilités",
    angle: "Attaque",
    titre: "Chrome : huitième faille zero-day exploitée en 2026",
    resume: "CVE-2026-125350, dans le composant XML, corrigée le 9 novembre et ajoutée au catalogue KEV.",
    source: "eSecurity Planet",
    url: "https://www.esecurityplanet.com/fr/news/google-corrige-une-faille-zero-day-exploitee-dans-chrome-mettez-votre-navigateur-a-jour/"
  },
  {
    date: "2026-11-06",
    theme: "Sécurité des réseaux",
    angle: "Attaque",
    titre: "SonicWall : le MFA du VPN SSL contourné par une faille exploitée",
    resume: "CVE-2026-19868 touche SonicOS ; la CISA l'a ajoutée au catalogue KEV le 6 novembre.",
    source: "Centre canadien pour la cybersécurité",
    url: "https://cyber.gc.ca/fr/alertes-avis/bulletin-securite-sonicwall-av26-1133"
  },
  {
    date: "2026-11-06",
    theme: "Vulnérabilités",
    titre: "Android : 216 vulnérabilités corrigées en novembre",
    resume: "Le bulletin de sécurité Android de novembre 2026 est à appliquer sur tous les appareils gérés.",
    source: "eSecurity Planet",
    url: "https://www.esecurityplanet.com/fr/weekly-roundup/les-exploits-actifs-les-attaques-par-ia-et-les-compromissions-massives-marquent-la-semaine/"
  },
  {
    date: "2026-11-05",
    theme: "IA et cybersécurité",
    angle: "D\u00e9fense",
    titre: "OpenAI lance GPT-6 Cyber pour la recherche de failles",
    resume: "Réservé à des clients approuvés ; 48,5 % sur ExploitGym contre 32,1 % pour la version précédente.",
    source: "The New Stack",
    url: "https://thenewstack.io/openai-gpt6-cyber-exploits/"
  },
  {
    date: "2026-11-02",
    theme: "Actualités informatiques",
    titre: "Cloud & Cyber Security Expo Paris : IA et NIS 2 au programme",
    resume: "Le salon des 18 et 19 novembre met l'accent sur la gouvernance, la réglementation et la géopolitique.",
    source: "IT-Connect",
    url: "https://www.it-connect.fr/cloud-cyber-security-expo-paris-2026-programme/"
  },
  {
    date: "2026-10-29",
    theme: "Actualités informatiques",
    angle: "D\u00e9fense",
    titre: "Cookies : la CNIL inflige 7 millions d'euros à la Fnac",
    resume: "Sanction du 22 octobre pour des traceurs qui ne respectaient pas les règles.",
    source: "CNIL",
    url: "https://cnil.fr/fr/sanction-cookies-app-fnac"
  },
  {
    date: "2026-10-26",
    theme: "IA et cybersécurité",
    angle: "D\u00e9fense",
    titre: "Fortinet corrige des failles FortiOS trouvées avec l'aide de l'IA",
    resume: "Correctifs livrés avant la publication des détails, prévue le 10 novembre : mise à jour conseillée.",
    source: "Help Net Security",
    url: "https://helpnetsecurity.com/2026/10/26/fortinet-patches-critical-fortios-flaws-found-with-ai-help"
  },
  {
    date: "2026-10-21",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "LiteLLM : une version piégée vole les secrets des développeurs IA",
    resume: "La 1.107.0 publiée sur PyPI et Docker embarquait un voleur d'identifiants ; changer ses secrets.",
    source: "The Register",
    url: "https://theregister.com/security/2026-10-21/litellm-supply-chain-attack-hoovers-up-passwords-and-secrets/5304548"
  },
  {
    date: "2026-10-21",
    theme: "IA et cybersécurité",
    angle: "Attaque",
    titre: "Des agents IA open source mènent seuls des intrusions web",
    resume: "La Cloud Security Alliance décrit des campagnes où les agents trouvent et exploitent les failles en moins d'un jour.",
    source: "Cloud Security Alliance",
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-cairn-autonomous-agent-web-intrusions-2026/"
  },
  {
    date: "2026-10-20",
    theme: "Cybersécurité",
    angle: "Attaque",
    titre: "AOMEI : des mises à jour piégées pour certains utilisateurs",
    resume: "Les serveurs de mise à jour de Backupper et AnyViewer ont servi un logiciel malveillant par courtes fenêtres.",
    source: "IT-Connect",
    url: "https://www.it-connect.fr/aomei-backupper-anyviewer-mises-a-jour-piegees/"
  },
  {
    date: "2026-10-13",
    theme: "Vulnérabilités",
    titre: "GitLab : une faille notée 10/10 dans le moteur de regex CI/CD",
    resume: "Exécution de code à distance sans authentification ; les instances auto-hébergées doivent être mises à jour.",
    source: "Help Net Security",
    url: "https://helpnetsecurity.com/2026/10/13/gitlab-ci-cd-regular-expression-compiler-vulnerability-cve-2026-97229"
  },
  {
    date: "2026-10-09",
    theme: "Cloud computing",
    titre: "Bleu repousse sa qualification SecNumCloud à la fin d'année",
    resume: "Le cloud d'Orange et Capgemini, bâti sur Microsoft, visait d'abord le premier semestre 2026.",
    source: "Next",
    url: "https://next.ink/260765/secnumcloud-bleu-vise-desormais-une-qualification-pour-la-fin-dannee/"
  },
  {
    date: "2026-10-08",
    theme: "Cloud computing",
    titre: "France 2030 : un consortium mené par Cloud Temple retenu",
    resume: "Avec Thales, Bull, Vates et le CEA, pour renforcer l'offre française de services cloud.",
    source: "Thales",
    url: "https://www.thalesgroup.com/fr/actualites-du-groupe/communiques-de-presse/france-2030-cloud-temple-la-tete-dun-consortium-dacteurs"
  },
  {
    date: "2026-10-02",
    theme: "Actualités informatiques",
    titre: "Lancement de l'EDIC Agri-Food, consortium numérique européen",
    resume: "Basé à Montreuil, il doit accélérer le numérique dans l'agriculture et l'alimentation en Europe.",
    source: "Ministère de l'Agriculture",
    url: "https://agriculture.gouv.fr/edic-agri-food-un-consortium-pour-une-infrastructure-numerique-europeenne-dans-les-domaines-de"
  },
  {
    date: "2026-10-01",
    theme: "Sécurité des réseaux",
    angle: "Attaque",
    titre: "Cisco SD-WAN : cinquième faille zero-day exploitée en 2026",
    resume: "CVE-2026-76504 contourne l'authentification de l'API de Catalyst SD-WAN Manager.",
    source: "Help Net Security",
    url: "https://www.helpnetsecurity.com/2026/10/01/new-cisco-sd-wan-zero-day-exploited-in-the-wild-cve-2026-76504/"
  },
  {
    date: "2026-09-11",
    theme: "Cybersécurité",
    angle: "D\u00e9fense",
    titre: "Cyber Resilience Act : signaler les failles exploitées est obligatoire",
    resume: "Depuis le 11 septembre, les fabricants déclarent failles exploitées et incidents graves de leurs produits.",
    source: "Commission européenne",
    url: "https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_fr"
  },
  {
    date: "2026-09-07",
    theme: "Sécurité des réseaux",
    angle: "Attaque",
    titre: "MikroTrick : des routeurs MikroTik pris sans mot de passe",
    resume: "Deux failles SSH enchaînées ; plus de 120 000 routeurs exposent SSH sur Internet.",
    source: "BleepingComputer",
    url: "https://bleepingcomputer.com/news/security/hackers-exploit-new-mikrotik-routeros-flaws-to-hijack-routers"
  },
  {
    date: "2026-09-01",
    theme: "Cloud computing",
    angle: "D\u00e9fense",
    titre: "OVHcloud obtient une troisième qualification SecNumCloud",
    resume: "SNC Cloud Platform, son cloud public de confiance, rejoint Bare Metal Pod et VMware on OVHcloud.",
    source: "OVHcloud",
    url: "https://corporate.ovhcloud.com/en/newsroom/news/ovhcloud-obtains-secnumcloud-qualification-snc-cloud-platform/"
  },
  {
    date: "2026-07-24",
    theme: "Cloud computing",
    titre: "Azure : panne réseau dans la région West US",
    resume: "Le 23 juillet, plusieurs services Azure et Microsoft 365 ont été perturbés avant d'être rétablis.",
    source: "W.Media",
    url: "https://w.media/microsoft-azure-outage-cloud-services-disrupted-after-west-us-network-failure-now-resolved/"
  },
  {
    date: "2026-07-23",
    theme: "Cybersécurité",
    angle: "D\u00e9fense",
    titre: "Menaces par e-mail au 2e trimestre 2026 : le bilan de Microsoft",
    resume: "Recul de Tycoon2FA, des QR codes piégés et des pages d'hameçonnage protégées par CAPTCHA.",
    source: "Microsoft Security",
    url: "https://microsoft.com/en-us/security/blog/2026/07/23/email-threat-landscape-q2-2026-trends-and-insights"
  },
  {
    date: "2026-06-24",
    theme: "Vulnérabilités",
    titre: "PixelSmash : une vidéo piégée suffit à attaquer FFmpeg",
    resume: "Faille du décodeur MagicYUV ; exécution de code démontrée sur un serveur Jellyfin.",
    source: "IT-Connect",
    url: "https://www.it-connect.fr/pixelsmash-une-faille-ffmpeg-expose-jellyfin-au-rce/"
  },
  {
    date: "2026-06-23",
    theme: "Vulnérabilités",
    titre: "Squidbleed : une faille de 1997 dans le proxy Squid",
    resume: "Un client du proxy peut lire les requêtes HTTP d'autres utilisateurs ; corrigé en version 7.6.",
    source: "Security Affairs",
    url: "https://securityaffairs.com/194041/hacking/squidbleed-29-year-old-squid-bug-leaks-user-credentials.html"
  }
];
