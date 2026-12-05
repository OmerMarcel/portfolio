import web1 from '../assets/web/1.png'
import web2 from '../assets/web/2.png'
import web3 from '../assets/web/3.png'
import web4 from '../assets/web/4.png'
import web5 from '../assets/web/5.png'
import web6 from '../assets/web/6.png'
import web7 from '../assets/web/7.png'
import web8 from '../assets/web/8.png'
import web9 from '../assets/web/9.png'
import web10 from '../assets/web/10.png'
import web11 from '../assets/web/11.png'
import web12 from '../assets/web/12.png'
import web13 from '../assets/web/13.png'
import web14 from '../assets/web/14.png'
import web15 from '../assets/web/15.png'
import web16 from '../assets/web/16.png'
import web17 from '../assets/web/17.png'
import web18 from '../assets/web/18.png'
import web19 from '../assets/web/19.png'
import web20 from '../assets/web/20.png'
import web21 from '../assets/web/21.png'
import web22 from '../assets/web/22.png'
import amaraTheoImg from '../assets/web/amara-theo.png'
import arena10Img from '../assets/web/arena10.png'
import clairImg from '../assets/web/clair.png'
import kutonouDemoImg from '../assets/web/kutonou-demo.png'
import tichAtelierImg from '../assets/web/tich-atelier.png'

import mob1 from '../assets/mobile/1.png'
import mob2 from '../assets/mobile/2.png'
import mob3 from '../assets/mobile/3.png'
import mob4 from '../assets/mobile/4.png'
import mob5 from '../assets/mobile/5.png'
import mob6 from '../assets/mobile/6.png'
import mob7 from '../assets/mobile/7.png'
import mob8 from '../assets/mobile/8.png'
import mob9 from '../assets/mobile/9.png'
import mob10 from '../assets/mobile/10.png'
import mob11 from '../assets/mobile/11.png'
import mob12 from '../assets/mobile/12.png'
import mob13 from '../assets/mobile/13.png'
import mob14 from '../assets/mobile/14.png'
import mob15 from '../assets/mobile/15.png'
import mob16 from '../assets/mobile/16.png'
import mob17 from '../assets/mobile/17.png'
import mob18 from '../assets/mobile/18.png'
import mob19 from '../assets/mobile/19.jpg'
import mob20 from '../assets/mobile/20.jpg'
import mob21 from '../assets/mobile/21.jpeg'
import mob22 from '../assets/mobile/22.jpeg'
import mob23 from '../assets/mobile/23.jpeg'
import mob24 from '../assets/mobile/24.jpeg'
import mob25 from '../assets/mobile/25.jpeg'
import mob26 from '../assets/mobile/26.jpeg'

import cert1 from '../assets/certificats/1.png'
import cert2 from '../assets/certificats/2.png'
import cert3 from '../assets/certificats/3.png'
import cert4 from '../assets/certificats/4.png'
import cert5 from '../assets/certificats/5.png'
import cert6 from '../assets/certificats/6.png'
import cert7 from '../assets/certificats/7.png'
import cert8 from '../assets/certificats/8.png'
import cert9 from '../assets/certificats/9.png'
import cert10 from '../assets/certificats/10.png'
import cert11 from '../assets/certificats/11.png'
import cert12 from '../assets/certificats/12.png'
import cert13 from '../assets/certificats/13.png'
import cert14 from '../assets/certificats/14.jpg'

export type ProjectCategory = 'web' | 'mobile' | 'api'
export type ProjectVisual =
  | { kind: 'browser-phone'; desktop: string; mobile: string; domain: string }
  | { kind: 'browser'; desktop: string; domain: string }
  | { kind: 'phones-3'; screens: [string, string, string] }

export type GallerySlide = {
  src: string
  caption: string
  kind: 'desktop' | 'mobile'
}

export type ProjectItem = {
  slug: string
  title: string
  categoryLabel: string
  categories: ProjectCategory[]
  status: string
  statusColor: 'emerald' | 'amber' | 'sky'
  featured?: boolean
  client: string
  realisedWith: string
  year: string
  sector: string
  platforms: string
  domain?: string
  summary: string
  context: string
  contribution: string[]
  features: string[]
  results?: string[]
  stack: string[]
  visual: ProjectVisual
  gallery: GallerySlide[]
  liveUrl?: string
  repoUrl?: string
}

export type ExperienceItem = {
  role: string
  period: string
  company: string
  location: string
  summary: string
  highlights: string[]
  projectSlugs?: Array<{ slug: string; label: string }>
}

export type SkillCategory = {
  title: string
  items: Array<{
    label: string
    iconify?: string
    svgKey?: 'supabase' | 'docker'
  }>
}

export type FormationItem = {
  title: string
  period: string
  institution: string
  location: string
  actionLabel?: string
  actionHref?: string
  actionDownload?: string
}

export type CertificationItem = {
  title: string
  issuer: string
  date: string
  src: string
}

export const experiences: ExperienceItem[] = [
  {
    role: 'Développeur Web & Mobile',
    period: 'Avril 2025 – Juin 2025',
    company: "DIHA'S",
    location: 'Cotonou, Bénin',
    summary:
      "Conception et développement d'applications web et mobiles au sein de la structure DIHA'S, spécialisée dans le développement de solutions numériques et le marketing digital.",
    highlights: [
      "Développement de l'application mobile WAKATI en Dart / Flutter avec une interface moderne et responsive.",
      'Réalisation du dashboard web WAKATI avec Next.js et Tailwind CSS pour le suivi et le pointage de présence des employés.',
      "Développement de l'application web Réseaux Pro (Next.js, Tailwind CSS) dédiée aux publications, annonces et échanges en ligne.",
    ],
    projectSlugs: [
      { slug: 'wakati-suite', label: 'WAKATI (Web & Mobile)' },
      { slug: 'reseaux-pro', label: 'Réseaux Pro' },
    ],
  },
  {
    role: 'Développeur Web',
    period: 'Août 2024 – Octobre 2024',
    company: 'KONECT Technologies',
    location: 'Porto-Novo, Bénin',
    summary:
      "Développement d'une plateforme web vitrine et catalogue dynamique pour l'automobile ainsi que des services backend d'intégration.",
    highlights: [
      "Création de l'application web Moto TECH en HTML5, CSS3 et JavaScript offrant une navigation dynamique et responsive.",
      'Affichage structuré des caractéristiques techniques et des prix de vente des véhicules.',
      "Conception et mise en place d'une API REST pour l'intégration des données applicatives.",
    ],
  },
  {
    role: 'Développeur Full-Stack (Projets & Académique)',
    period: '2023 – 2026',
    company: 'IFRI - UAC & Projets Indépendants',
    location: 'Abomey-Calavi / Cotonou, Bénin',
    summary:
      'Architecture complète de solutions digitales web, mobiles et API REST dans le cadre de ma Licence en Génie Logiciel et de réalisations personnelles.',
    highlights: [
      'Conception de KutonouTché (app mobile Flutter + dashboard web Next.js + vitrine démo + Supabase + API Node.js) pour la géolocalisation des services publics à Cotonou.',
      'Développement de plateformes web en production : ARENA 10 (Football Intelligence), Clair (Fintech / simulation de prêt), Tich Atelier (e-commerce), Amara & Théo, AI4CKD et INNOV HOUSE.',
      'Réalisation de plusieurs applications mobiles Flutter (4Lite, Suivi des Dépenses, Time Tracker).',
    ],
    projectSlugs: [
      { slug: 'arena-10', label: 'ARENA 10' },
      { slug: 'clair', label: 'Clair' },
      { slug: 'kutonoutche', label: 'KutonouTché' },
      { slug: 'tich-atelier', label: 'Tich Atelier' },
      { slug: 'amara-theo', label: 'Amara & Théo' },
    ],
  },
]

export const projects: ProjectItem[] = [
  {
    slug: 'arena-10',
    title: 'ARENA 10 — Football Intelligence',
    categoryLabel: 'Plateforme Web & IA',
    categories: ['web', 'api'],
    status: 'En ligne',
    statusColor: 'emerald',
    featured: true,
    client: 'ARENA 10',
    realisedWith: 'Projet Web & Analytics',
    year: '2026',
    sector: 'Sport Tech & Data Analytics',
    platforms: 'Web · SPA React',
    domain: 'www.arena10.games',
    summary:
      "Plateforme web d'analyse prédictive et d'intelligence football combinant statistiques avancées, pronostics IA, comparateur et suivi de performances.",
    context:
      "Conçue comme un véritable tableau de bord d'analyse sportive, ARENA 10 centralise les matchs de la semaine, les pronostics générés par algorithme, les actualités football et un espace personnel complet.",
    contribution: [
      'Architecture SPA React + Vite avec navigation latérale multi-vues (Vue d’ensemble, Programme, Pronostics, Comparateur, Mon carnet, Performances, Actualités, Favoris).',
      'Intégration de cartes analytiques temps réel, indicateurs de confiance, widget interactif sur terrain et bascule thème clair/sombre.',
      'Authentification utilisateur avec Google Identity Services.',
    ],
    features: [
      'Analyses prédictives et taux de confiance par match et compétition',
      'Matchs vedettes, flash info actualités et comparateur statistique',
      'Widget interactif animé (Repos, Jonglage, Course, Frappe, Célébration)',
      'Mode clair/sombre et connexion compte Google',
    ],
    results: [
      'Plateforme déployée et accessible en ligne sur arena10.games.',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Phosphor Icons', 'Google Auth'],
    visual: {
      kind: 'browser',
      desktop: arena10Img,
      domain: 'www.arena10.games',
    },
    gallery: [
      { src: arena10Img, caption: 'ARENA 10 — Vue d’ensemble, analyses IA et matchs vedettes', kind: 'desktop' },
    ],
    liveUrl: 'https://www.arena10.games/',
  },
  {
    slug: 'clair',
    title: 'Clair — Simulation & Crédit',
    categoryLabel: 'Plateforme Fintech',
    categories: ['web'],
    status: 'En production',
    statusColor: 'emerald',
    featured: true,
    client: 'Clair',
    realisedWith: 'Projet Web Fintech',
    year: '2026',
    sector: 'Finance & Crédit',
    platforms: 'Web · Espace client',
    domain: 'clair-nine.vercel.app',
    summary:
      'Plateforme web fintech dédiée à la simulation de prêt transparente, à la comparaison d’offres de crédit et à l’espace client interactif.',
    context:
      "Conçue autour d'une expérience claire et sans promesse floue, Clair permet aux utilisateurs d'estimer leurs mensualités en temps réel, de comprendre le coût total du financement et de suivre leur dossier depuis un espace dédié.",
    contribution: [
      'Design épuré vert forêt et blanc cassé avec contrôles d’accessibilité intégrés (taille de texte A-/A+, contraste/thème) et gestion locale des préférences.',
      'Développement du simulateur de prêt interactif, des fiches d’offres, du parcours Comment ça marche, des avis clients et de la FAQ.',
      'Intégration de l’espace client (authentification et tableau de bord de suivi).',
    ],
    features: [
      'Simulateur de mensualités en temps réel sans engagement',
      'Présentation structurée des offres de prêts, avis et FAQ',
      'Barre d’accessibilité (zoom typographique A-/A+, thème) et gestion des préférences',
      'Espace client dédié avec authentification et suivi',
    ],
    results: [
      'Application web déployée en production sur Vercel (clair-nine.vercel.app).',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Vercel'],
    visual: {
      kind: 'browser',
      desktop: clairImg,
      domain: 'clair-nine.vercel.app',
    },
    gallery: [
      { src: clairImg, caption: 'Clair — Hero, simulateur interactif et accessibilité', kind: 'desktop' },
    ],
    liveUrl: 'https://clair-nine.vercel.app/',
  },
  {
    slug: 'tich-atelier',
    title: 'Tich Atelier — Parfums, Beauté & Mode',
    categoryLabel: 'E-commerce',
    categories: ['web'],
    status: 'En ligne',
    statusColor: 'emerald',
    featured: true,
    client: 'Tich Atelier',
    realisedWith: 'Projet E-commerce',
    year: '2026',
    sector: 'Beauté, Parfumerie & Mode',
    platforms: 'Web · PWA Mobile',
    domain: 'boutique-tich.vercel.app',
    summary:
      'Boutique en ligne élégante dédiée aux parfums, accessoires de beauté et pièces de mode avec filtrage par univers, wishlist, panier et commande WhatsApp.',
    context:
      "Créée pour offrir une expérience d'achat fluide et raffinée, Tich Atelier structure son catalogue autour de trois univers complémentaires avec tarification en FCFA et tunnel de commande simplifié.",
    contribution: [
      'Design éditorial soigné associant typographies Playfair Display & DM Sans et palette crème/prune.',
      'Développement du catalogue filtrable par boutique et sous-catégories, recherche produit et liste de souhaits.',
      'Implémentation du panier tiroir latéral avec gestion de codes promo et commande directe via WhatsApp.',
    ],
    features: [
      '3 univers boutique : Parfums, Accessoires de Beauté et Mode & Style',
      'Filtrage dynamique, recherche produit et compteur de favoris',
      'Panier latéral avec calcul FCFA, code promo et checkout WhatsApp',
      'Architecture compatible PWA mobile et newsletter intégrée',
    ],
    results: [
      'Boutique en ligne déployée sur Vercel avec parcours de commande direct sur WhatsApp.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'PWA', 'WhatsApp API'],
    visual: {
      kind: 'browser',
      desktop: tichAtelierImg,
      domain: 'boutique-tich.vercel.app',
    },
    gallery: [
      { src: tichAtelierImg, caption: 'Tich Atelier — Hero éditorial, mise en avant Velvet Noir et univers boutique', kind: 'desktop' },
    ],
    liveUrl: 'https://boutique-tich.vercel.app/',
  },
  {
    slug: 'amara-theo',
    title: 'Amara & Théo — Notre Mariage',
    categoryLabel: 'Plateforme Événementielle',
    categories: ['web'],
    status: 'En ligne',
    statusColor: 'emerald',
    featured: true,
    client: 'Amara & Théo',
    realisedWith: 'Projet Web Next.js',
    year: '2026',
    sector: 'Événementiel & Galerie Média',
    platforms: 'Web',
    domain: 'mariage-amara-theo.vercel.app',
    summary:
      "Site de mariage sur mesure réunissant l'histoire du couple, des galeries photos classées par moment, les vidéos de la cérémonie, l'invitation digitale et un espace invité.",
    context:
      "Conçu pour prolonger et partager les souvenirs de l'union d'Amara & Théo avec leurs proches, le site rassemble médias haute définition, invitation numérique et dépôt collaboratif de photos.",
    contribution: [
      'Développement Next.js App Router avec CSS Modules et direction artistique mariage (ivoire, espresso, or antique).',
      'Structuration des galeries photos filtrées par catégories (Cérémonie, Les Mariés, Famille, Invités, Réception, Gâteau).',
      'Création des pages dédiées Notre Histoire, Galerie Vidéos, Invitation et Espace Invité.',
    ],
    features: [
      'Hero plein écran avec typographie calligraphique et navigation multi-pages',
      'Galeries photos catégorisées et galerie vidéos dédiée',
      'Invitation numérique interactive pour les convives',
      'Espace invité permettant le partage de souvenirs et photos',
    ],
    results: [
      'Plateforme événementielle déployée sur Vercel avec optimisation Next.js Image.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'CSS Modules'],
    visual: {
      kind: 'browser',
      desktop: amaraTheoImg,
      domain: 'mariage-amara-theo.vercel.app',
    },
    gallery: [
      { src: amaraTheoImg, caption: 'Amara & Théo — Page d’accueil et accès galerie / espace invité', kind: 'desktop' },
    ],
    liveUrl: 'https://mariage-amara-theo.vercel.app/',
  },
  {
    slug: 'wakati-suite',
    title: 'WAKATI — Gestion des Présences',
    categoryLabel: 'Web & Mobile',
    categories: ['web', 'mobile'],
    status: 'En production',
    statusColor: 'emerald',
    featured: true,
    client: "DIHA'S",
    realisedWith: "Équipe DIHA'S",
    year: '2025',
    sector: 'RH & Gestion du temps',
    platforms: 'Web · Mobile Flutter',
    domain: 'wakati-dashboard.app',
    summary:
      "Suite web et mobile permettant aux entreprises de suivre le pointage quotidien, les heures travaillées, les plannings et les congés des collaborateurs.",
    context:
      "Développée chez DIHA'S, la solution WAKATI répond au besoin de dématérialiser le pointage des employés sur le terrain via mobile et de centraliser les statistiques RH sur un tableau de bord web.",
    contribution: [
      "Interface mobile Flutter (pointage d'entrée/sortie, historique mensuel des heures, notifications et profil).",
      'Dashboard administrateur Next.js & Tailwind CSS (KPIs de présence, liste des employés, export CSV/PDF, planning hebdomadaire).',
      'Harmonisation visuelle et expérience responsive multi-écrans.',
    ],
    features: [
      'Pointage en temps réel et cumul horaire automatique',
      'Tableau de bord analytique avec graphiques de présence',
      'Annuaire des employés avec filtres et exports Excel/PDF',
      'Calendrier et planification des congés',
    ],
    results: [
      'Interface unifiée entre l’application mobile employé et le back-office RH web.',
      'Suivi simplifié des présences, retards et demandes de congés au quotidien.',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Flutter', 'Dart', 'TypeScript'],
    visual: {
      kind: 'browser-phone',
      desktop: web4,
      mobile: mob19,
      domain: 'wakati-dashboard.app',
    },
    gallery: [
      { src: web4, caption: 'Dashboard WAKATI — Statistiques et présence par jour', kind: 'desktop' },
      { src: web5, caption: 'Gestion des employés et exports', kind: 'desktop' },
      { src: web6, caption: 'Profil et liste des utilisateurs', kind: 'desktop' },
      { src: web7, caption: 'Calendrier de planification et congés', kind: 'desktop' },
      { src: mob17, caption: 'App Mobile — Accueil et présence du jour', kind: 'mobile' },
      { src: mob18, caption: 'App Mobile — Liste des présences en temps réel', kind: 'mobile' },
      { src: mob19, caption: 'App Mobile — Suivi des heures et pointage', kind: 'mobile' },
      { src: mob20, caption: 'App Mobile — Mon profil et demande de congé', kind: 'mobile' },
    ],
  },
  {
    slug: 'kutonoutche',
    title: 'KutonouTché / CotoNav',
    categoryLabel: 'Full-Stack Web & Mobile',
    categories: ['web', 'mobile', 'api'],
    status: 'Projet de Licence',
    statusColor: 'emerald',
    featured: true,
    client: 'IFRI — UAC',
    realisedWith: 'Projet de Licence GL',
    year: '2025',
    sector: 'Civic Tech & Cartographie',
    platforms: 'Web · Mobile · API Node.js',
    domain: 'demo-kutonoutche.vercel.app',
    summary:
      'Écosystème citoyen de géolocalisation des services publics à Cotonou : vitrine interactive, application mobile Flutter (mode hors ligne & récompenses) et dashboard municipal.',
    context:
      "Conçue comme écosystème complet (vitrine démo + mobile Flutter + back-office web + API Node.js), KutonouTché permet de localiser plus de 50 types d'infrastructures publiques à Cotonou et de faciliter la remontée citoyenne.",
    contribution: [
      'Application mobile Flutter (Material Design 3, Google Maps, cache hors ligne Hive, gamification & langues locales Français/Fon/Yoruba/Goun).',
      'Site de présentation et démo interactive en ligne (demo-kutonoutche.vercel.app) mettant en scène l’application et ses fonctionnalités.',
      "Dashboard web Next.js & Tailwind CSS connecté à Supabase et à une API Node.js pour valider les signalements et gérer les agents communaux.",
    ],
    features: [
      'Géolocalisation en temps réel dans un rayon de 5 km et guidage GPS',
      '10 catégories d’infrastructures publiques et recherche multicritères',
      'Signalement citoyen, points de récompense, niveaux et badges',
      'Mode hors ligne et tableau de bord communal par arrondissement',
    ],
    results: [
      'Mémoire de Licence professionnelle en Génie Logiciel soutenu à l’IFRI - UAC.',
      'Vitrine de démonstration publiée sur Vercel et reliée à l’architecture mobile + back-office.',
    ],
    stack: ['Flutter', 'Next.js', 'Node.js', 'Supabase', 'Firebase'],
    visual: {
      kind: 'browser-phone',
      desktop: kutonouDemoImg,
      mobile: mob22,
      domain: 'demo-kutonoutche.vercel.app',
    },
    gallery: [
      { src: kutonouDemoImg, caption: 'KutonouTché — Vitrine officielle et aperçu interactif mobile', kind: 'desktop' },
      { src: web16, caption: 'Dashboard KutonouTché — Vue globale et graphiques', kind: 'desktop' },
      { src: web17, caption: 'Infrastructures favorites et arrondissements', kind: 'desktop' },
      { src: web18, caption: 'Modale de validation détaillée d’un signalement', kind: 'desktop' },
      { src: web19, caption: 'Création et gestion des agents communaux', kind: 'desktop' },
      { src: mob21, caption: 'CotoNav Mobile — Accueil et catégories', kind: 'mobile' },
      { src: mob22, caption: 'CotoNav Mobile — Carte interactive de Cotonou', kind: 'mobile' },
      { src: mob23, caption: 'CotoNav Mobile — Formulaire de signalement', kind: 'mobile' },
      { src: mob24, caption: 'CotoNav Mobile — Fiche détaillée infrastructure', kind: 'mobile' },
      { src: mob25, caption: 'CotoNav Mobile — Profil et badges', kind: 'mobile' },
      { src: mob26, caption: 'CotoNav Mobile — Centre de notifications', kind: 'mobile' },
    ],
    liveUrl: 'https://demo-kutonoutche.vercel.app/',
  },
  {
    slug: 'reseaux-pro',
    title: 'Réseaux Pro',
    categoryLabel: 'Plateforme Web',
    categories: ['web'],
    status: 'Déployé sur Vercel',
    statusColor: 'emerald',
    featured: true,
    client: "DIHA'S",
    realisedWith: "Équipe DIHA'S",
    year: '2025',
    sector: 'Réseau & Annonces',
    platforms: 'Web',
    domain: 'reseau-pro.vercel.app',
    summary:
      "Plateforme web collaborative d'annonces, d'actualités par catégories (Transport, Commerce...) et de messagerie intégrée avec messages vocaux.",
    context:
      "Réalisée durant mon expérience chez DIHA'S, Réseaux Pro permet aux professionnels de publier des annonces, de filtrer les actualités par secteur et d'échanger directement.",
    contribution: [
      "Intégration complète des vues d'accueil, profil utilisateur et fil de discussion en Next.js & Tailwind CSS.",
      'Interface de messagerie temps réel incluant lecture de messages vocaux et partage média.',
      'Navigation latérale fluide et filtrage dynamique par catégorie.',
    ],
    features: [
      'Fil de publications filtrable par catégorie',
      'Messagerie directe et groupes avec lecteurs audio',
      'Profil utilisateur avec statistiques et gestion des posts',
    ],
    results: [
      'Application web déployée sur Vercel avec interface fluide sur desktop et mobile.',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'React', 'TypeScript'],
    visual: {
      kind: 'browser',
      desktop: web1,
      domain: 'reseau-pro.vercel.app',
    },
    gallery: [
      { src: web1, caption: "Fil d'actualité, recherche et discussions", kind: 'desktop' },
      { src: web2, caption: 'Messagerie instantanée et messages vocaux', kind: 'desktop' },
      { src: web3, caption: 'Page profil utilisateur et publications', kind: 'desktop' },
    ],
    liveUrl: 'https://reseau-i2op1xmhx-omermarcels-projects.vercel.app/accueil',
  },
  {
    slug: 'ai4ckd',
    title: 'AI4CKD — Suivi Maladie Rénale',
    categoryLabel: 'Plateforme E-Santé',
    categories: ['web'],
    status: 'En production',
    statusColor: 'emerald',
    featured: true,
    client: 'Projet Santé',
    realisedWith: 'Projet personnel',
    year: '2025',
    sector: 'E-Santé',
    platforms: 'Web · Dashboard médical',
    domain: 'ai4ckd.vercel.app',
    summary:
      'Plateforme web dédiée au dépistage et au suivi des patients atteints de maladie rénale chronique avec analytiques cliniques et gestion des examens.',
    context:
      'AI4CKD centralise les dossiers patients, les courbes de débit de filtration glomérulaire (DFG), la distribution des stades MRC et les résultats biologiques.',
    contribution: [
      'Landing page claire et rassurante présentant la mission médicale.',
      'Tableau de bord médecin avec indicateurs critiques, graphiques circulaires et courbes mensuelles.',
      'Module complet de suivi des examens (analyses sanguines, échographies rénales).',
    ],
    features: [
      'Visualisation des stades MRC et évolution du DFG',
      'Suivi des examens médicaux filtrables par type',
      'Gestion des patients, médecins et rendez-vous',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'TypeScript', 'DataViz'],
    visual: {
      kind: 'browser',
      desktop: web8,
      domain: 'ai4ckd.vercel.app',
    },
    gallery: [
      { src: web8, caption: "Page d'accueil AI4CKD", kind: 'desktop' },
      { src: web9, caption: 'Tableau de bord médical et stades MRC', kind: 'desktop' },
      { src: web10, caption: 'Analytiques médicales et DFG moyen', kind: 'desktop' },
      { src: web11, caption: 'Gestion et résultats des examens médicaux', kind: 'desktop' },
    ],
  },
  {
    slug: 'innov-house',
    title: 'INNOV HOUSE — Immobilier & Foncier',
    categoryLabel: 'Plateforme Web',
    categories: ['web'],
    status: 'En production',
    statusColor: 'emerald',
    client: 'INNOV HOUSE',
    realisedWith: 'Projet Web',
    year: '2025',
    sector: 'Immobilier & Foncier',
    platforms: 'Web',
    domain: 'innov-house.bj',
    summary:
      "Site vitrine et catalogue immobilier spécialisé dans la recherche, l'évaluation, le conseil juridique et la vente de terrains au Bénin.",
    context:
      "Conception d'une plateforme orientée conversion pour accompagner les investisseurs dans l'acquisition sécurisée de parcelles et biens fonciers.",
    contribution: [
      'Section hero avec barre de recherche multicritères de terrains.',
      'Catalogue interactif de terrains disponibles avec prix en FCFA et filtres.',
      'Présentation des services fonciers et section blog / actualités du marché.',
    ],
    features: [
      'Moteur de recherche de terrains par localisation et budget',
      'Catalogue détaillé avec fiches et demandes de devis',
      'Blog conseils et guides juridiques fonciers',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS'],
    visual: {
      kind: 'browser',
      desktop: web12,
      domain: 'innov-house.bj',
    },
    gallery: [
      { src: web12, caption: 'Hero et recherche rapide de terrains', kind: 'desktop' },
      { src: web13, caption: 'Services juridiques, gestion et évaluation', kind: 'desktop' },
      { src: web14, caption: 'Catalogue des terrains disponibles à la vente', kind: 'desktop' },
      { src: web15, caption: 'Blog et actualités du marché foncier', kind: 'desktop' },
    ],
  },
  {
    slug: '4lite-mobile',
    title: '4Lite — Streaming & Découverte Vidéo',
    categoryLabel: 'Application Mobile',
    categories: ['mobile'],
    status: 'En production',
    statusColor: 'emerald',
    client: 'Projet Mobile',
    realisedWith: 'Projet personnel',
    year: '2025',
    sector: 'Divertissement & Vidéo',
    platforms: 'Mobile (Android / iOS)',
    summary:
      'Application mobile fluide de visionnage de courtes vidéos, découverte de films populaires et consultation de fiches détaillées avec casting.',
    context:
      'Pensée pour offrir une navigation vidéo rapide et intuitive sur smartphone avec flux vertical et catalogue structuré.',
    contribution: [
      "Intégration d'écrans de feed vidéo court, carrousel de nouveautés et fiches détaillées.",
      "Système de recherche, favoris et navigation inférieure ergonomique sous Flutter.",
    ],
    features: [
      'Flux vidéo immersif plein écran avec interactions rapides',
      'Section Nouvelles vidéos et tendances populaires',
      'Fiches détaillées avec synopsis, notes et casting',
    ],
    stack: ['Flutter', 'Dart', 'Firebase'],
    visual: {
      kind: 'phones-3',
      screens: [mob14, mob15, mob16],
    },
    gallery: [
      { src: mob14, caption: 'Flux vidéo vertical immersif', kind: 'mobile' },
      { src: mob15, caption: 'Catalogue Nouvelles vidéos & Populaires', kind: 'mobile' },
      { src: mob16, caption: 'Fiche détaillée avec description et casting', kind: 'mobile' },
    ],
  },
  {
    slug: 'wakati-mobile',
    title: 'WAKATI Mobile — Pointage & RH',
    categoryLabel: 'Application Mobile',
    categories: ['mobile'],
    status: 'En production',
    statusColor: 'emerald',
    client: "DIHA'S",
    realisedWith: "Équipe DIHA'S",
    year: '2025',
    sector: 'RH & Mobilité',
    platforms: 'Mobile (Android / iOS)',
    summary:
      'Application mobile compagnon permettant aux employés de pointer leur arrivée, consulter leur cumul horaire mensuel et suivre les présences.',
    context:
      "Volet mobile de la suite WAKATI développé en Dart/Flutter pour un usage quotidien fluide sur Android et iOS.",
    contribution: [
      'Écran d’accueil personnalisé avec raccourcis présence, suivi des heures et notifications.',
      'Vue de pointage rapide et historique journalier détaillé.',
    ],
    features: [
      'Pointage en un geste avec horodatage',
      'Compteur d’heures journalières et mensuelles',
      'Demande de congés et notifications RH',
    ],
    stack: ['Flutter', 'Dart', 'REST API'],
    visual: {
      kind: 'phones-3',
      screens: [mob17, mob19, mob18],
    },
    gallery: [
      { src: mob17, caption: 'Tableau de bord mobile employé', kind: 'mobile' },
      { src: mob19, caption: 'Suivi des heures travaillées et bouton Pointer', kind: 'mobile' },
      { src: mob18, caption: 'Liste des présences de l’équipe', kind: 'mobile' },
      { src: mob20, caption: 'Profil et paramètres du compte', kind: 'mobile' },
    ],
  },
  {
    slug: 'flutter-trackers',
    title: 'Suivi Dépenses & Time Tracker',
    categoryLabel: 'Applications Flutter',
    categories: ['mobile'],
    status: 'En production',
    statusColor: 'emerald',
    client: 'IBM / Coursera',
    realisedWith: 'Parcours IBM Flutter',
    year: '2026',
    sector: 'Productivité Mobile',
    platforms: 'Flutter (Mobile & Web)',
    domain: 'flutter-apps.dev',
    summary:
      "Série d'applications mobiles Flutter avec gestion d'état Provider et persistance locale : gestionnaire de dépenses par catégories et tracker de temps par projet.",
    context:
      'Réalisées dans le cadre du parcours certifiant IBM Flutter & Dart pour maîtriser la gestion d’état réactive, le stockage local et le theming Material.',
    contribution: [
      'Gestion complète CRUD des dépenses, catégories, étiquettes, projets et tâches.',
      'Persistance locale via SharedPreferences et architecture modulaire Provider.',
    ],
    features: [
      'Regroupement dynamique par date et par catégorie',
      'Gestion personnalisée des catégories et tags',
      'Chronométrage et saisie d’entrées de temps par projet',
    ],
    results: [
      'Certification obtenue : Flutter and Dart: Developing iOS, Android, and Mobile Apps (IBM).',
    ],
    stack: ['Flutter', 'Dart', 'Provider', 'SharedPreferences'],
    visual: {
      kind: 'browser',
      desktop: mob5,
      domain: 'flutter-apps.dev',
    },
    gallery: [
      { src: mob4, caption: 'Suivi des dépenses — État initial', kind: 'desktop' },
      { src: mob5, caption: 'Liste des dépenses filtrée par date', kind: 'desktop' },
      { src: mob6, caption: 'Regroupement des dépenses par catégorie', kind: 'desktop' },
      { src: mob7, caption: 'Gestion des catégories', kind: 'desktop' },
      { src: mob8, caption: 'Gestion des étiquettes', kind: 'desktop' },
      { src: mob9, caption: 'Formulaire d’ajout de dépense', kind: 'desktop' },
      { src: mob10, caption: 'Time Tracker — Entrées par projet', kind: 'desktop' },
      { src: mob11, caption: 'Time Tracker — Groupement par projet', kind: 'desktop' },
      { src: mob12, caption: 'Ajout d’une entrée de temps', kind: 'desktop' },
      { src: mob13, caption: 'Gestion des tâches du Time Tracker', kind: 'desktop' },
      { src: mob1, caption: 'Laboratoire Plugins Flutter & SharedPreferences', kind: 'desktop' },
      { src: mob2, caption: 'Student Management App — Liste', kind: 'desktop' },
      { src: mob3, caption: 'Student Management App — Ajout', kind: 'desktop' },
    ],
  },
  {
    slug: 'web-essentials',
    title: 'Portfolio Web v1 & Calculateurs JS',
    categoryLabel: 'Développement Front-end',
    categories: ['web'],
    status: 'En production',
    statusColor: 'emerald',
    client: 'IBM / Coursera',
    realisedWith: 'Parcours IBM Web',
    year: '2024',
    sector: 'Web Front-end',
    platforms: 'Web',
    domain: 'omermarcel.github.io',
    summary:
      'Premières réalisations web front-end en HTML5, CSS3 et JavaScript pur : site portfolio structuré avec recommandations et calculateur financier interactif.',
    context:
      'Projets fondateurs consolidant la maîtrise du DOM JavaScript, de la sémantique HTML5 et du CSS responsive sans framework.',
    contribution: [
      'Intégration responsive multi-sections et formulaire dynamique de recommandations.',
      'Calculateur d’intérêts simples avec curseur temps réel et validation de saisie.',
    ],
    features: [
      'Architecture HTML5 sémantique et CSS responsive',
      'Manipulation dynamique du DOM en JavaScript',
      'Calcul instantané des intérêts avec aperçu visuel',
    ],
    results: [
      'Certification obtenue : Introduction to HTML, CSS, & JavaScript (IBM).',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    visual: {
      kind: 'browser',
      desktop: web20,
      domain: 'omermarcel.github.io',
    },
    gallery: [
      { src: web20, caption: 'Portfolio v1 — Profil et compétences', kind: 'desktop' },
      { src: web21, caption: 'Portfolio v1 — Projets et recommandations', kind: 'desktop' },
      { src: web22, caption: 'Simple Interest Calculator interactif', kind: 'desktop' },
    ],
  },
]

export const otherProjects = [
  {
    title: 'Moto TECH — Catalogue Véhicules',
    stack: 'HTML5 · CSS3 · JavaScript · API REST',
    description:
      "Application web réalisée chez KONECT Technologies présentant les fiches techniques et tarifs de véhicules via une API REST dédiée.",
  },
  {
    title: 'Soud — Streaming Audio Mobile',
    stack: 'Flutter · Dart',
    description:
      "Application mobile dynamique permettant l'écoute et le téléchargement de titres musicaux avec lecteur intégré.",
  },
  {
    title: 'UpperBody Fitness',
    stack: 'Vue.js · Tailwind CSS',
    description:
      "Application web proposant des programmes d'entraînement musculaire structurés avec interface moderne et responsive.",
  },
  {
    title: 'API REST & Workflows Automatisés',
    stack: 'Node.js · Express · PostgreSQL · n8n',
    description:
      "Conception d'API REST sécurisées, documentation Postman et automatisation de flux métiers avec n8n.",
  },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Front-end',
    items: [
      { label: 'HTML5', iconify: 'logos:html-5' },
      { label: 'CSS3', iconify: 'logos:css-3' },
      { label: 'JavaScript', iconify: 'logos:javascript' },
      { label: 'TypeScript', iconify: 'logos:typescript-icon' },
      { label: 'React', iconify: 'logos:react' },
      { label: 'Next.js', iconify: 'logos:nextjs-icon' },
      { label: 'Vue.js', iconify: 'logos:vue' },
      { label: 'Tailwind CSS', iconify: 'logos:tailwindcss-icon' },
      { label: 'Bootstrap', iconify: 'logos:bootstrap' },
    ],
  },
  {
    title: 'Back-end',
    items: [
      { label: 'Node.js', iconify: 'logos:nodejs-icon' },
      { label: 'Express', iconify: 'simple-icons:express' },
      { label: 'PostgreSQL', iconify: 'logos:postgresql' },
      { label: 'MongoDB', iconify: 'logos:mongodb-icon' },
      { label: 'SQL / MySQL', iconify: 'logos:mysql-icon' },
      { label: 'Supabase', svgKey: 'supabase' },
      { label: 'Firebase', iconify: 'logos:firebase' },
      { label: 'API REST', iconify: 'mdi:api' },
    ],
  },
  {
    title: 'Mobile',
    items: [
      { label: 'Flutter', iconify: 'logos:flutter' },
      { label: 'Dart', iconify: 'logos:dart' },
      { label: 'React Native', iconify: 'logos:react' },
    ],
  },
  {
    title: 'Outils & design',
    items: [
      { label: 'Git', iconify: 'logos:git-icon' },
      { label: 'GitHub', iconify: 'mdi:github' },
      { label: 'Docker', svgKey: 'docker' },
      { label: 'Postman', iconify: 'logos:postman-icon' },
      { label: 'n8n', iconify: 'simple-icons:n8n' },
      { label: 'Figma', iconify: 'logos:figma' },
      { label: 'WordPress', iconify: 'simple-icons:wordpress' },
    ],
  },
]

export const certifications: CertificationItem[] = [
  {
    title: 'Developing Back-End Apps with Node.js and Express',
    issuer: 'IBM · Coursera',
    date: 'Mai 2026',
    src: cert1,
  },
  {
    title: 'Flutter and Dart: Developing iOS, Android, and Mobile Apps',
    issuer: 'IBM · Coursera',
    date: 'Mai 2026',
    src: cert2,
  },
  {
    title: 'Introduction to HTML, CSS, & JavaScript',
    issuer: 'IBM · Coursera',
    date: 'Mai 2026',
    src: cert3,
  },
  {
    title: 'Node.js & MongoDB: Developing Back-end Database Applications',
    issuer: 'IBM · Coursera',
    date: '2026',
    src: cert4,
  },
  {
    title: 'Software Developer Career Guide and Interview Preparation',
    issuer: 'IBM · Coursera',
    date: '2026',
    src: cert6,
  },
  {
    title: 'Introduction to SQL',
    issuer: 'Sololearn',
    date: '2025',
    src: cert14,
  },
  {
    title: 'Claude 101',
    issuer: 'Anthropic',
    date: 'Mai 2026',
    src: cert9,
  },
  {
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    date: 'Mai 2026',
    src: cert8,
  },
  {
    title: 'Introduction to subagents',
    issuer: 'Anthropic',
    date: 'Mai 2026',
    src: cert7,
  },
  {
    title: "L'IA pour tous",
    issuer: 'MTN Skills Academy',
    date: 'Juin 2026',
    src: cert10,
  },
  {
    title: 'IA responsable',
    issuer: 'MTN Skills Academy',
    date: 'Juin 2026',
    src: cert12,
  },
  {
    title: 'Recherche sur Internet et au-delà',
    issuer: 'MTN Skills Academy',
    date: 'Juin 2026',
    src: cert11,
  },
  {
    title: 'Gmail — Productivité Cloud',
    issuer: 'Google Cloud · Coursera',
    date: '2026',
    src: cert5,
  },
  {
    title: 'Recherche sur Internet et au-delà (Attestation)',
    issuer: 'MTN Skills Academy',
    date: 'Juin 2026',
    src: cert13,
  },
]
