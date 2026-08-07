import "./style.css";
import avatarImg from "./assets/images/moi.png";
import heroImg from "./assets/images/image.png";
import portfolio1 from "./assets/web/1.png";
import portfolio2 from "./assets/web/2.png";
import portfolio3 from "./assets/web/3.png";
import portfolio4 from "./assets/web/4.png";
import portfolio5 from "./assets/web/5.png";
import portfolio6 from "./assets/web/6.png";
import portfolio7 from "./assets/web/7.png";
import portfolio8 from "./assets/web/8.png";
import portfolio9 from "./assets/web/9.png";
import portfolio10 from "./assets/web/10.png";
import portfolio11 from "./assets/web/11.png";
import portfolio12 from "./assets/web/12.png";
import portfolio13 from "./assets/web/13.png";
import portfolio14 from "./assets/web/14.png";
import portfolio15 from "./assets/web/15.png";
import portfolio16 from "./assets/web/16.png";
import portfolio17 from "./assets/web/17.png";
import portfolio18 from "./assets/web/18.png";
import portfolio19 from "./assets/web/19.png";
import portfolio20 from "./assets/web/20.png";
import portfolio21 from "./assets/web/21.png";
import portfolio22 from "./assets/web/22.png";
import mobile1 from "./assets/mobile/1.png";
import mobile2 from "./assets/mobile/2.png";
import mobile3 from "./assets/mobile/3.png";
import mobile4 from "./assets/mobile/4.png";
import mobile5 from "./assets/mobile/5.png";
import mobile6 from "./assets/mobile/6.png";
import mobile7 from "./assets/mobile/7.png";
import mobile8 from "./assets/mobile/8.png";
import mobile9 from "./assets/mobile/9.png";
import mobile10 from "./assets/mobile/10.png";
import mobile11 from "./assets/mobile/11.png";
import mobile12 from "./assets/mobile/12.png";
import mobile13 from "./assets/mobile/13.png";
import mobile14 from "./assets/mobile/14.png";
import mobile15 from "./assets/mobile/15.png";
import mobile16 from "./assets/mobile/16.png";
import mobile17 from "./assets/mobile/17.png";
import mobile18 from "./assets/mobile/18.png";
import mobile19 from "./assets/mobile/19.jpg";
import mobile20 from "./assets/mobile/20.jpg";
import mobile21 from "./assets/mobile/21.jpeg";
import mobile22 from "./assets/mobile/22.jpeg";
import mobile23 from "./assets/mobile/23.jpeg";
import mobile24 from "./assets/mobile/24.jpeg";
import mobile25 from "./assets/mobile/25.jpeg";
import mobile26 from "./assets/mobile/26.jpeg";
import cert1 from "./assets/certificats/1.png";
import cert2 from "./assets/certificats/2.png";
import cert3 from "./assets/certificats/3.png";
import cert4 from "./assets/certificats/4.png";
import cert5 from "./assets/certificats/5.png";
import cert6 from "./assets/certificats/6.png";
import cert7 from "./assets/certificats/7.png";
import cert8 from "./assets/certificats/8.png";
import cert9 from "./assets/certificats/9.png";
import cert10 from "./assets/certificats/10.png";
import cert11 from "./assets/certificats/11.png";
import cert12 from "./assets/certificats/12.png";
import cert13 from "./assets/certificats/13.png";
import cert14 from "./assets/certificats/14.jpg";
import memoirePDF from "./assets/docs/Mémoire_License_ACOSSINOU_Marcel_GL3.pdf";
import cvPDF from "./assets/docs/CV_Marcel_Omer_ACOSSINOU.pdf";
import { mountHeroScene } from "./three/heroScene";
import { setupContactForm } from "./lib/contact/setupContactForm";
import "@iconify/iconify";

type ProjectMedia =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; poster?: string };

type ProjectLink = { label: string; href: string };

type Project = {
  tag: string;
  category: "web" | "mobile" | "api" | "autre";
  title: string;
  description: string;
  stack: string;
  media?: ProjectMedia;
  links?: ProjectLink[];
};

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Élément #app introuvable");

// Pour ajouter tes médias:
// - images: mets-les dans `src/assets/projects/` puis `import ... from '...'`
// - vidéos: pareil (mp4/webm). Attention: une grosse vidéo = build plus lourd.
const projects: Project[] = [
  { tag: "Web", category: "web", title: "Dashboard Analytics", description: "Tableaux, auth, rôles, exports. Performance et accessibilité.", stack: "React / Node", media: { kind: "image", src: portfolio1, alt: "Portfolio 1" }, links: [{ label: "Démo", href: "https://exemple.com" }, { label: "Code", href: "https://github.com/ton-compte/ton-repo" }] },
  { tag: "Mobile", category: "mobile", title: "App de suivi", description: "Offline-first, synchro, notifications, UX simple.", stack: "Flutter / Firebase", media: { kind: "image", src: mobile1, alt: "Mobile 1" }, links: [{ label: "Projet", href: "https://exemple.com" }] },
  { tag: "API", category: "api", title: "Service REST", description: "API documentée, tests, cache et observabilité.", stack: "Express / Postgres", media: { kind: "image", src: portfolio3, alt: "Portfolio 3" }, links: [{ label: "Docs", href: "https://exemple.com" }] },
  { tag: "Web", category: "web", title: "Landing Page", description: "Interface moderne, conversion et responsive design.", stack: "HTML / CSS / JS", media: { kind: "image", src: portfolio4, alt: "Portfolio 4" }, links: [{ label: "Voir", href: "https://exemple.com" }] },
  { tag: "Mobile", category: "mobile", title: "Application native", description: "Expérience mobile fluide avec animations et UX optimisée.", stack: "React Native", media: { kind: "image", src: mobile2, alt: "Mobile 2" }, links: [{ label: "Voir", href: "https://exemple.com" }] },
  { tag: "Autre", category: "autre", title: "Projet e-commerce", description: "Catalogue produit, panier et paiement en ligne.", stack: "Vue / Firebase", media: { kind: "image", src: portfolio6, alt: "Portfolio 6" }, links: [{ label: "Voir", href: "https://exemple.com" }] },
  { tag: "Web", category: "web", title: "Présentation UX/UI", description: "Design axé utilisateur et prototype interactif.", stack: "Figma / Web", media: { kind: "image", src: portfolio7, alt: "Portfolio 7" }, links: [{ label: "Voir", href: "https://exemple.com" }] },

  { tag: "Web", category: "web", title: "Projet Web 2", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio2, alt: "Portfolio 2" } },
  { tag: "Web", category: "web", title: "Projet Web 5", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio5, alt: "Portfolio 5" } },
  { tag: "Web", category: "web", title: "Projet Web 8", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio8, alt: "Portfolio 8" } },
  { tag: "Web", category: "web", title: "Projet Web 9", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio9, alt: "Portfolio 9" } },
  { tag: "Web", category: "web", title: "Projet Web 10", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio10, alt: "Portfolio 10" } },
  { tag: "Web", category: "web", title: "Projet Web 11", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio11, alt: "Portfolio 11" } },
  { tag: "Web", category: "web", title: "Projet Web 12", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio12, alt: "Portfolio 12" } },
  { tag: "Web", category: "web", title: "Projet Web 13", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio13, alt: "Portfolio 13" } },
  { tag: "Web", category: "web", title: "Projet Web 14", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio14, alt: "Portfolio 14" } },
  { tag: "Web", category: "web", title: "Projet Web 15", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio15, alt: "Portfolio 15" } },
  { tag: "Web", category: "web", title: "Projet Web 16", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio16, alt: "Portfolio 16" } },
  { tag: "Web", category: "web", title: "Projet Web 17", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio17, alt: "Portfolio 17" } },
  { tag: "Web", category: "web", title: "Projet Web 18", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio18, alt: "Portfolio 18" } },
  { tag: "Web", category: "web", title: "Projet Web 19", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio19, alt: "Portfolio 19" } },
  { tag: "Web", category: "web", title: "Projet Web 20", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio20, alt: "Portfolio 20" } },
  { tag: "Web", category: "web", title: "Projet Web 21", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio21, alt: "Portfolio 21" } },
  { tag: "Web", category: "web", title: "Projet Web 22", description: "Description du projet.", stack: "Web", media: { kind: "image", src: portfolio22, alt: "Portfolio 22" } },
  
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 3", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile3, alt: "Mobile 3" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 4", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile4, alt: "Mobile 4" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 5", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile5, alt: "Mobile 5" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 6", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile6, alt: "Mobile 6" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 7", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile7, alt: "Mobile 7" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 8", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile8, alt: "Mobile 8" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 9", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile9, alt: "Mobile 9" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 10", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile10, alt: "Mobile 10" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 11", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile11, alt: "Mobile 11" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 12", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile12, alt: "Mobile 12" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 13", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile13, alt: "Mobile 13" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 14", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile14, alt: "Mobile 14" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 15", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile15, alt: "Mobile 15" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 16", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile16, alt: "Mobile 16" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 17", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile17, alt: "Mobile 17" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 18", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile18, alt: "Mobile 18" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 19", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile19, alt: "Mobile 19" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 20", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile20, alt: "Mobile 20" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 21", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile21, alt: "Mobile 21" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 22", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile22, alt: "Mobile 22" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 23", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile23, alt: "Mobile 23" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 24", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile24, alt: "Mobile 24" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 25", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile25, alt: "Mobile 25" } },
  { tag: "Mobile", category: "mobile", title: "Projet Mobile 26", description: "Description du projet.", stack: "Mobile", media: { kind: "image", src: mobile26, alt: "Mobile 26" } }
];

const renderProjectMedia = (media?: ProjectMedia) => {
  if (!media) return "";
  if (media.kind === "image") {
    return `<img class="card__media" src="${media.src}" alt="${media.alt}" loading="lazy" />`;
  }
  const poster = media.poster ? ` poster="${media.poster}"` : "";
  return `<video class="card__media" src="${media.src}"${poster} muted loop playsinline controls></video>`;
};

app.innerHTML = `
<div class="bg-grid" aria-hidden="true"></div>

<div class="layout" id="top">
  <aside class="sidebar" aria-label="Navigation">
    <div class="profile">
      <img class="avatar" src="${avatarImg}" alt="Photo de profil" />
      <div class="name">Marcel Omer ACOSSINOU</div>
      <div class="social" aria-label="Réseaux">
        <a class="icon-btn" href="https://github.com/OmerMarcel" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.77.6-3.35-1.18-3.35-1.18c-.45-1.15-1.1-1.45-1.1-1.45c-.9-.62.07-.6.07-.6c1 .07 1.52 1.03 1.52 1.03c.89 1.53 2.34 1.09 2.91.83c.09-.65.35-1.09.63-1.34c-2.21-.25-4.54-1.11-4.54-4.95c0-1.09.39-1.98 1.03-2.68c-.1-.25-.45-1.27.1-2.64c0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.8c.85 0 1.71.11 2.51.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.37.2 2.39.1 2.64c.64.7 1.03 1.59 1.03 2.68c0 3.85-2.34 4.7-4.57 4.95c.36.31.68.92.68 1.86v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
        </a>
        <a class="icon-btn" href="https://www.linkedin.com/in/marcel-omer-acossinou-87223626a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.94 6.5a1.94 1.94 0 1 1-3.88 0a1.94 1.94 0 0 1 3.88 0ZM3.5 8.5H6.4V21H3.5V8.5Zm5.3 0h2.78v1.7h.04c.39-.73 1.35-1.5 2.78-1.5c2.97 0 3.52 1.96 3.52 4.51V21h-2.9v-6.2c0-1.48-.03-3.39-2.07-3.39c-2.07 0-2.39 1.61-2.39 3.28V21h-2.9V8.5Z"/></svg>
        </a>
        <a class="icon-btn" href="https://www.upwork.com/freelancers/~0180615a347561d54b?mp_source=share" target="_blank" rel="noopener noreferrer" aria-label="Upwork">
          <span class="iconify" data-icon="simple-icons:upwork" aria-hidden="true"></span>
        </a>
      </div>
    </div>
    <nav class="menu" aria-label="Menu">
      <a class="menu__item is-active" href="#accueil"><span class="mi iconify" data-icon="mdi:home" aria-hidden="true"></span> Accueil</a>
      <a class="menu__item" href="#a-propos"><span class="mi iconify" data-icon="mdi:account" aria-hidden="true"></span> À propos</a>
      <a class="menu__item" href="#competences"><span class="mi iconify" data-icon="mdi:star" aria-hidden="true"></span> Compétences</a>
      <a class="menu__item" href="#formation"><span class="mi iconify" data-icon="mdi:school" aria-hidden="true"></span> Formation</a>
      <a class="menu__item" href="#portfolio"><span class="mi iconify" data-icon="mdi:briefcase" aria-hidden="true"></span> Portfolio</a>
      <a class="menu__item" href="#certifications"><span class="mi iconify" data-icon="mdi:certificate" aria-hidden="true"></span> Certifications</a>
      <a class="menu__item" href="#contact"><span class="mi iconify" data-icon="mdi:email" aria-hidden="true"></span> Contact</a>
    </nav>

    <div class="sidebar__foot">
      <div><strong>©</strong> Copyright <strong>${new Date().getFullYear()}</strong></div>
      <div class="muted">Réalisé par <strong>Marcel Omer ACOSSINOU</strong></div>
    </div>
  </aside>

  <main class="content">
    <section id="accueil" class="panel heroPanel">
      <div class="panel__head">
        <h1>Marcel Omer ACOSSINOU</h1>
        <h2 class="subtitle">DÉVELOPPEUR WEB & MOBILE</h2>
        <div class="typewrap" aria-label="Statut">
          <p id="status-text" class="availability" aria-live="polite"></p>
          <div class="typebar" aria-hidden="true">
            <div id="status-bar" class="typebar__fill"></div>
          </div>
        </div>
      </div>
      <div class="panel__bg" aria-hidden="true">
        <canvas id="hero-canvas"></canvas>
        <div class="panel__overlay"></div>
      </div>
    </section>

    <section id="a-propos" class="panel">
      <div class="panel__title">
        <h1>À propos</h1>
        <div class="underline"></div>
      </div>
      <div class="panel__body">
        <div class="twoCol">
          <div class="aboutCard">
            <h1>Développeur Web & Mobile</h1>
            <div class="aboutMeta">
              <div><span class="label">Téléphone :</span><span class="value">+229 0151247165</span></div>
              <div><span class="label">Ville :</span><span class="value">Cotonou</span></div>
              <div><span class="label">Email :</span><span class="value">acsomer752@gmail.com</span></div>
              <div><span class="label">Disponibilité :</span><span class="value ok">Disponible</span></div>
            </div>
            <p class="para">
              Passionné par le développement web et mobile, j’ai développé une solide polyvalence en travaillant 
              aussi bien sur le Front-end que sur le Back-end. Sensible au design et à l’expérience utilisateur,
              je conçois des interfaces modernes, intuitives et attractives, avec une attention particulière portée
              aux détails visuels. Curieux, autonome et motivé par l’apprentissage continu, je m’intéresse 
              constamment aux nouvelles technologies afin d’améliorer mes compétences et de proposer des solutions
              innovantes. Dynamique et proactif, j’accorde également une grande importance à l’intégrité, à l’esprit
              d’équipe et au partage des connaissances. Mon ambition est d’intégrer une agence dynamique en tant que
              développeur web et mobile junior pour contribuer à la réalisation de projets innovants et à fort impact.
            </p>
            <a class="btn btn--small aboutCard__cta" href="${cvPDF}" download="CV_Marcel_Omer_ACOSSINOU.pdf" aria-label="Télécharger le CV">Télécharger mon CV</a>
          </div>
          <div class="photoCard" aria-label="Photo">
            <img src="${heroImg}" alt="Photo" />
          </div>
        </div>
      </div>
    </section>

    <section id="competences" class="panel">
      <div class="panel__title">
        <h1>Compétences</h1>
        <div class="underline"></div>
      </div>
      <div class="panel__body">
        <div class="skillsGrid" aria-label="Compétences">
          ${[
            { icon: "logos:html-5", label: "HTML5" },
            { icon: "logos:css-3", label: "CSS3" },
            { icon: "logos:javascript", label: "JavaScript" },
            { icon: "logos:bootstrap", label: "Bootstrap" },
            { icon: "logos:tailwindcss-icon", label: "Tailwind" },
            { icon: "logos:react", label: "ReactJS" },
            { icon: "logos:nextjs", label: "NextJS" },
            { icon: "logos:nodejs", label: "NodeJS" },
            { icon: "logos:postgresql", label: "PostgreSQL" },
            { icon: "logos:mongodb", label: "MongoDB" },
            { icon: "logos:mysql", label: "SQL" },
            { icon: "logos:flutter", label: "Flutter" },
            { icon: "logos:react", label: "React Native" },
            { icon: "simple-icons:n8n", label: "n8n" },
            { icon: "logos:postman", label: "Postman" },
            { icon: "mdi:api", label: "API" },
            { icon: "logos:firebase", label: "Firebase" },
            { icon: "logos:git", label: "Git" },
            { icon: "logos:figma", label: "Figma" },
            { icon: "logos:wordpress", label: "WordPress" },
          ]
            .map(
              (skill) =>
                `<article class="skill">
                  <span class="skill__icon iconify" data-icon="${skill.icon}" aria-hidden="true"></span>
                  <span class="skill__label">${skill.label}</span>
                </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section id="formation" class="panel">
      <div class="panel__title">
        <h1>Formation</h1>
        <div class="underline"></div>
      </div>
      <div class="panel__body panel__body--scroll">
        <div class="timeline" aria-label="Parcours scolaire">
          <article class="tItem">
            <div class="tDot" ></div>
            <div class="tCard">
              <div class="tTop">
                <h2>Licence professionnelle — Génie Logiciel</h2>
                <span class="tYear">2022 – 2025</span>
              </div>
              <p class="tDesc">IFRI, Université d’Abomey Calavi<br />Calavi, Bénin</p>
              <a class="btn btn--small" href="${memoirePDF}" download="Mémoire_License_ACOSSINOU_Marcel_GL3.pdf" aria-label="Mon mémoire">Mon mémoire</a>
            </div>
          </article>

          <article class="tItem">
            <div class="tDot"></div>
            <div class="tCard">
              <div class="tTop">
                <h2>Brevet d’Étude du Premier Cycle (BEPC) Moderne Court (MC)</h2>
                <span class="tYear">2018 – 2019</span>
              </div>
              <p class="tDesc">CEG DOWA<br />Porto-Novo, Bénin</p>
            </div>
          </article>

          <article class="tItem">
            <div class="tDot"></div>
            <div class="tCard">
              <div class="tTop">
                <h2>Baccalauréat série D</h2>
                <span class="tYear">2021 – 2022</span>
              </div>
              <p class="tDesc">CEG KOUHOUNOU-VEDOKO<br />Cotonou, Bénin</p>
            </div>
          </article>
          <article class="tItem">
            <div class="tDot"></div>
            <div class="tCard">
              <div class="tTop">
                <h2>Certificat d’Étude Primaire (CEP)</h2>
                <span class="tYear">2012 – 2013</span>
              </div>
              <p class="tDesc">Ecole Primaire Publique OUANDO<br />Porto-Novo, Bénin</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="portfolio" class="panel">
      <div class="panel__title">
        <h1>Portfolio</h1>
        <div class="underline"></div>
      </div>
      <div class="panel__body">
        <div class="filters" role="radiogroup" aria-label="Filtres portfolio">
          <label class="filter">
            <input class="fRadio" type="radio" name="portfolio-filter" data-filter="all" checked />
            Tous les projets
          </label>
          <label class="filter">
            <input class="fRadio" type="radio" name="portfolio-filter" data-filter="web" />
            Projets Web
          </label>
          <label class="filter">
            <input class="fRadio" type="radio" name="portfolio-filter" data-filter="mobile" />
            Projets Mobiles
          </label>
        </div>
        <div class="underlinee"></div>
        <div class="cards cards--portfolio cards--scroll">
          <article class="card pCard">
            <div class="carousel">
              <div class="carousel-inner" id="carousel-inner">
              </div>
              <div class="carousel-indicators" id="carousel-indicators" aria-label="Progression du carrousel"></div>
              <div class="carousel-controls">
                <button class="carousel-btn" id="prev-btn" aria-label="Précédent">‹</button>
                <button class="carousel-btn" id="next-btn" aria-label="Suivant">›</button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="certifications" class="panel">
      <div class="panel__title">
        <h1>Certifications</h1>
        <div class="underline"></div>
      </div>
      <div class="panel__body">
        <div class="cards cards--portfolio cards--scroll" id="cert-cards-container">
          <article class="card pCard">
            <div class="carousel">
              <div class="carousel-inner" id="cert-carousel-inner">
              </div>
              <div class="carousel-indicators" id="cert-carousel-indicators" aria-label="Progression du carrousel certifications"></div>
              <div class="carousel-controls">
                <button class="carousel-btn" id="cert-prev-btn" aria-label="Précédent">‹</button>
                <button class="carousel-btn" id="cert-next-btn" aria-label="Suivant">›</button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="contact" class="panel">
      <div class="panel__title">
        <h1>Contact</h1>
        <div class="underline"></div>
      </div>
      <div class="panel__body">
        <p class="mutede2">
           Si mon profil vous intéresse ou la réalisation d’un projet vous tente ainsi que toute autre demande particulière liée à mes 
           compétences, n’hésitez pas à me contacter.
        </p>
        <div class="contact2">
          <div class="contactCards" aria-label="Coordonnées">
            <div class="cCard">
              <div class="cIcon">
                <span class="iconify" data-icon="mdi:map-marker" aria-hidden="true"></span>
              </div>
              <div>
                <div class="cTitle">Adresse</div>
                <div class="mutede">Cotonou, Bénin</div>
              </div>
              <div class="cIcon">
                <span class="iconify" data-icon="mdi:email" aria-hidden="true"></span>
              </div>
              <div>
                <div class="cTitle">Email</div>
                <div class="mutede">acsomer752@gmail.com</div>
              </div>
              <div class="cIcon">
                <span class="iconify" data-icon="mdi:phone" aria-hidden="true"></span>
              </div>
              <div>
                <div class="cTitle">Téléphone</div>
                <div class="mutede">(+229) 0151247165</div>
              </div>
            </div>
          </div>

          <form class="form form--grid" id="contact-form">
            <div id="contact-form-feedback" class="form__feedback form__feedback--hidden" role="status" aria-live="polite" aria-atomic="true"></div>
            <div class="hp-contact" aria-hidden="true">
              <label><input type="text" name="company" autocomplete="off" tabindex="-1" /></label>
            </div>
            <label>
              <span></span>
              <input name="name" placeholder="Nom *" autocomplete="family-name" maxlength="80" required />
            </label>
            <label>
              <span></span>
              <input name="firstname" placeholder="Prénom *" autocomplete="given-name" maxlength="80" required />
            </label>
            <label>
              <span></span>
              <input name="email" type="email" placeholder="Courriel *" autocomplete="email" maxlength="254" required />
            </label>
            <label>
              <span></span>
              <input name="phone" placeholder="Téléphone *" autocomplete="tel" maxlength="32" inputmode="tel" required />
            </label>
            <label class="full">
              <span></span>
              <textarea name="message" placeholder="Message *" rows="5" maxlength="4000" required></textarea>
            </label>
            <button class="btn btn--small btn--submit" type="submit">
              <span class="iconify" data-icon="mdi:email" aria-hidden="true"></span>
              Envoyer
            </button>
          </form>
        </div>
      </div>
    </section>

    <button class="toTop" type="button" aria-label="Remonter">
      <span class="iconify" data-icon="mdi:chevron-up" aria-hidden="true"></span>
    </button>
  </main>
</div>
`;

const canvas = document.querySelector<HTMLCanvasElement>("#hero-canvas");
if (canvas) {
  const unmount = mountHeroScene({ canvas });
  window.addEventListener("beforeunload", () => unmount(), { once: true });
}

// ── Hamburger menu mobile ──────────────────────────────────────────────────
const sidebar  = document.querySelector<HTMLElement>(".sidebar");
const menuNav  = document.querySelector<HTMLElement>(".menu");

if (sidebar && menuNav) {
  const mobileMenuMq = window.matchMedia("(max-width: 900px)");
  const menuInsertBefore =
    sidebar.querySelector<HTMLElement>(".sidebar__foot") ?? null;

  const placeMenuForViewport = () => {
    if (mobileMenuMq.matches) {
      if (menuNav.parentElement !== document.body) {
        document.body.appendChild(menuNav);
      }
      return;
    }
    closeMenu();
    if (menuNav.parentElement !== sidebar) {
      sidebar.insertBefore(menuNav, menuInsertBefore);
    }
  };

  // Bouton hamburger (affiché dans la topbar sur mobile)
  const hamburgerBtn = document.createElement("button");
  hamburgerBtn.className = "hamburger";
  hamburgerBtn.setAttribute("aria-label", "Ouvrir le menu");
  hamburgerBtn.setAttribute("aria-expanded", "false");
  hamburgerBtn.setAttribute("aria-controls", "mobile-menu");
  hamburgerBtn.innerHTML = `<span class="iconify" data-icon="mdi:menu" aria-hidden="true"></span>`;
  sidebar.appendChild(hamburgerBtn);

  menuNav.id = "mobile-menu";

  const profileEl = sidebar.querySelector<HTMLElement>(".profile");
  if (profileEl) {
    const menuProfile = document.createElement("div");
    menuProfile.className = "menu-profile";
    menuProfile.setAttribute("aria-label", "Profil");
    menuProfile.innerHTML = profileEl.innerHTML;
    const firstItem = menuNav.querySelector<HTMLElement>(".menu__item");
    menuNav.insertBefore(menuProfile, firstItem);
  }

  // Bouton de fermeture dans le drawer
  const closeBtn = document.createElement("button");
  closeBtn.className = "menu-close";
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Fermer le menu");
  closeBtn.innerHTML = `<span class="iconify" data-icon="mdi:close" aria-hidden="true"></span>`;
  menuNav.prepend(closeBtn);

  // Overlay semi-transparent
  const overlay = document.createElement("div");
  overlay.className = "nav-overlay";
  overlay.setAttribute("aria-hidden", "true");
  document.body.appendChild(overlay);

  const openMenu = () => {
    if (!mobileMenuMq.matches) return;
    placeMenuForViewport();
    menuNav.classList.add("menu--open");
    overlay.classList.add("nav-overlay--open");
    hamburgerBtn.setAttribute("aria-expanded", "true");
    hamburgerBtn.innerHTML = `<span class="iconify" data-icon="mdi:close" aria-hidden="true"></span>`;
    document.body.style.overflow = "hidden";
  };

  const closeMenu = () => {
    menuNav.classList.remove("menu--open");
    overlay.classList.remove("nav-overlay--open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.innerHTML = `<span class="iconify" data-icon="mdi:menu" aria-hidden="true"></span>`;
    document.body.style.overflow = "";
  };

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = menuNav.classList.contains("menu--open");
    isOpen ? closeMenu() : openMenu();
  });

  closeBtn.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && menuNav.classList.contains("menu--open")) {
      closeMenu();
    }
  });

  mobileMenuMq.addEventListener("change", placeMenuForViewport);
  placeMenuForViewport();

  // Fermer le menu après avoir cliqué sur un lien
  menuNav.querySelectorAll<HTMLAnchorElement>(".menu__item").forEach((a) => {
    a.addEventListener("click", closeMenu);
  });
}
// ──────────────────────────────────────────────────────────────────────────

const emailJsPublicKey =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || "vGmk1kR_8INtnaZ-c";
const emailJsServiceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "").trim();
const emailJsTemplateId =
  (import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "").trim() ||
  "template_fdydcwk";

const form = document.querySelector<HTMLFormElement>("#contact-form");
if (form) {
  setupContactForm(form, {
    serviceId: emailJsServiceId,
    templateId: emailJsTemplateId,
    publicKey: emailJsPublicKey,
  });
}

const setActiveMenu = (id: string) => {
  document.querySelectorAll<HTMLAnchorElement>(".menu__item").forEach((a) => {
    a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
  });
};

const content = document.querySelector<HTMLElement>("main.content");
const sections = Array.from(
  document.querySelectorAll<HTMLElement>("main.content > section[id]"),
);
const io = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((e) => e.isIntersecting)
      .sort(
        (a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0),
      )[0];
    if (visible?.target?.id) setActiveMenu(visible.target.id);
  },
  {
    root: content,
    rootMargin: "-20% 0px -70% 0px",
    threshold: [0.1, 0.25, 0.5],
  },
);
sections.forEach((s) => io.observe(s));

// Animation des éléments individuels au scroll
const animationObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const el = entry.target as HTMLElement;
      const animType = el.dataset.animType || "animate-fade-in-up";
      if (entry.isIntersecting) {
        el.classList.add(animType);
      } else {
        el.classList.remove(animType);
      }
    });
  },
  {
    root: content,
    rootMargin: "50px 0px 50px 0px",
    threshold: 0.1,
  },
);

// Observer tous les éléments animables
const animatableElements = Array.from(
  document.querySelectorAll<HTMLElement>(
    ".panel__title h1, .panel__title h2, .panel__head h1, .panel__head .subtitle, .panel__head .typewrap, .panel__body > *, .skill, .card, .tItem",
  ),
);

animatableElements.forEach((el, index) => {
  el.style.opacity = "0";
  if (el.dataset.animType === undefined) {
    el.dataset.animType = "animate-fade-in-up";
  }
  el.style.animationDelay = `${(index % 5) * 0.05}s`;
  animationObserver.observe(el);
});

let filteredProjects = projects;
let currentIndex = 0;
const carouselInner = document.querySelector<HTMLElement>("#carousel-inner");
const carouselIndicators = document.querySelector<HTMLDivElement>(
  "#carousel-indicators",
);
const prevBtn = document.querySelector<HTMLButtonElement>("#prev-btn");
const nextBtn = document.querySelector<HTMLButtonElement>("#next-btn");

const updateCarousel = () => {
  if (!carouselInner) return;

  if (currentIndex >= filteredProjects.length) {
    currentIndex = 0;
  }

  carouselInner.innerHTML = filteredProjects
    .map(
      (p, idx) => `
    <div class="carousel-item" data-index="${idx}">
      ${renderProjectMedia(p.media)}
    </div>
    `,
    )
    .join("");

  const translateX = -currentIndex * 100;
  carouselInner.style.transform = `translateX(${translateX}%)`;

  if (carouselIndicators) {
    carouselIndicators.innerHTML = filteredProjects
      .map(
        (_p, idx) => `
      <button
        type="button"
        class="carousel-indicator${idx === currentIndex ? " is-active" : ""}"
        data-dot="${idx}"
        aria-label="Image ${idx + 1}"
      ></button>
      `,
      )
      .join("");
  }
};

const nextSlide = () => {
  currentIndex = (currentIndex + 1) % filteredProjects.length;
  updateCarousel();
};

const prevSlide = () => {
  currentIndex =
    (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
  updateCarousel();
};

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", prevSlide);
  nextBtn.addEventListener("click", nextSlide);
}

carouselIndicators?.addEventListener("click", (ev) => {
  const target = ev.target as HTMLElement;
  if (!target) return;
  const dot = target.closest<HTMLButtonElement>(".carousel-indicator");
  if (!dot) return;
  const index = Number(dot.dataset.dot);
  if (Number.isNaN(index)) return;
  currentIndex = index;
  updateCarousel();
});

// Auto advance every 1 second
setInterval(nextSlide, 1000);

const filterRadios = Array.from(
  document.querySelectorAll<HTMLInputElement>(".fRadio"),
);

const updateFilters = () => {
  const selectedFilter =
    filterRadios.find((input) => input.checked)?.dataset.filter ?? "all";
  filteredProjects =
    selectedFilter === "all"
      ? projects
      : projects.filter((p) => p.category === selectedFilter);
  currentIndex = 0; // Reset to first
  updateCarousel();
};

filterRadios.forEach((input) => {
  input.addEventListener("change", () => {
    if (input.checked) {
      updateFilters();
    }
  });
});

// Initialize
updateCarousel();

// ── Certifications Carousel ────────────────────────────────────────────────
type Certification = {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  media: ProjectMedia;
};

const certifications: Certification[] = [
  { title: "Certification 1", issuer: "", date: "", media: { kind: "image", src: cert1, alt: "Certificat 1" } },
  { title: "Certification 2", issuer: "", date: "", media: { kind: "image", src: cert2, alt: "Certificat 2" } },
  { title: "Certification 3", issuer: "", date: "", media: { kind: "image", src: cert3, alt: "Certificat 3" } },
  { title: "Certification 4", issuer: "", date: "", media: { kind: "image", src: cert4, alt: "Certificat 4" } },
  { title: "Certification 5", issuer: "", date: "", media: { kind: "image", src: cert5, alt: "Certificat 5" } },
  { title: "Certification 6", issuer: "", date: "", media: { kind: "image", src: cert6, alt: "Certificat 6" } },
  { title: "Certification 7", issuer: "", date: "", media: { kind: "image", src: cert7, alt: "Certificat 7" } },
  { title: "Certification 8", issuer: "", date: "", media: { kind: "image", src: cert8, alt: "Certificat 8" } },
  { title: "Certification 9", issuer: "", date: "", media: { kind: "image", src: cert9, alt: "Certificat 9" } },
  { title: "Certification 10", issuer: "", date: "", media: { kind: "image", src: cert10, alt: "Certificat 10" } },
  { title: "Certification 11", issuer: "", date: "", media: { kind: "image", src: cert11, alt: "Certificat 11" } },
  { title: "Certification 12", issuer: "", date: "", media: { kind: "image", src: cert12, alt: "Certificat 12" } },
  { title: "Certification 13", issuer: "", date: "", media: { kind: "image", src: cert13, alt: "Certificat 13" } },
  { title: "Certification 14", issuer: "", date: "", media: { kind: "image", src: cert14, alt: "Certificat 14" } },
];

const renderCertCard = (cert: Certification, idx: number) => `
  <div class="carousel-item" data-index="${idx}">
    ${renderProjectMedia(cert.media)}
  </div>
`;

let certIndex = 0;
const certCarouselInner = document.querySelector<HTMLElement>("#cert-carousel-inner");
const certCarouselIndicators = document.querySelector<HTMLDivElement>("#cert-carousel-indicators");
const certPrevBtn = document.querySelector<HTMLButtonElement>("#cert-prev-btn");
const certNextBtn = document.querySelector<HTMLButtonElement>("#cert-next-btn");

const updateCertCarousel = () => {
  if (!certCarouselInner) return;

  if (certIndex >= certifications.length) certIndex = 0;

  certCarouselInner.innerHTML = certifications
    .map((c, idx) => renderCertCard(c, idx))
    .join("");

  const translateX = -certIndex * 100;
  certCarouselInner.style.transform = `translateX(${translateX}%)`;

  if (certCarouselIndicators) {
    certCarouselIndicators.innerHTML = certifications
      .map(
        (_c, idx) => `
      <button
        type="button"
        class="carousel-indicator${idx === certIndex ? " is-active" : ""}"
        data-dot="${idx}"
        aria-label="Certification ${idx + 1}"
      ></button>
      `,
      )
      .join("");
  }
};

const nextCertSlide = () => {
  certIndex = (certIndex + 1) % certifications.length;
  updateCertCarousel();
};

const prevCertSlide = () => {
  certIndex = (certIndex - 1 + certifications.length) % certifications.length;
  updateCertCarousel();
};

if (certPrevBtn && certNextBtn) {
  certPrevBtn.addEventListener("click", prevCertSlide);
  certNextBtn.addEventListener("click", nextCertSlide);
}

certCarouselIndicators?.addEventListener("click", (ev) => {
  const target = ev.target as HTMLElement;
  if (!target) return;
  const dot = target.closest<HTMLButtonElement>(".carousel-indicator");
  if (!dot) return;
  const index = Number(dot.dataset.dot);
  if (Number.isNaN(index)) return;
  certIndex = index;
  updateCertCarousel();
});

// Auto advance every 4 seconds
setInterval(nextCertSlide, 4000);

// Initialize certifications
updateCertCarousel();
// ──────────────────────────────────────────────────────────────────────────

const statusText = document.querySelector<HTMLElement>("#status-text");
const statusBar = document.querySelector<HTMLElement>("#status-bar");
if (statusText && statusBar) {
  const phrases = ["Je suis disponible maintenant !", "Je suis en ligne !"];

  const typingMs = 38;
  const erasingMs = 22;
  const holdMs = 900;

  let phraseIndex = 0;
  let charIndex = 0;
  let direction: "forward" | "backward" = "forward";
  let timer = 0;

  const setProgress = (value01: number) => {
    const v = Math.max(0, Math.min(1, value01));
    statusBar.style.width = `${(v * 100).toFixed(2)}%`;
  };

  const tick = () => {
    const text = phrases[phraseIndex] ?? "";

    if (direction === "forward") {
      charIndex = Math.min(text.length, charIndex + 1);
      statusText.textContent = text.slice(0, charIndex);
      setProgress(text.length === 0 ? 0 : charIndex / text.length);

      if (charIndex >= text.length) {
        direction = "backward";
        timer = window.setTimeout(tick, holdMs);
        return;
      }

      timer = window.setTimeout(tick, typingMs);
      return;
    }

    // backward
    charIndex = Math.max(0, charIndex - 1);
    statusText.textContent = text.slice(0, charIndex);
    setProgress(text.length === 0 ? 0 : charIndex / text.length);

    if (charIndex <= 0) {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      direction = "forward";
      timer = window.setTimeout(tick, typingMs);
      return;
    }

    timer = window.setTimeout(tick, erasingMs);
  };

  tick();
  window.addEventListener(
    "beforeunload",
    () => {
      window.clearTimeout(timer);
    },
    { once: true },
  );
}

const toTop = document.querySelector<HTMLButtonElement>(".toTop");
toTop?.addEventListener("click", () =>
  content?.scrollTo({ top: 0, behavior: "smooth" }),
);
content?.addEventListener(
  "scroll",
  () => {
    if (!toTop || !content) return;
    toTop.classList.toggle("is-show", content.scrollTop > 500);
  },
  { passive: true },
);

document.querySelectorAll<HTMLAnchorElement>(".menu__item").forEach((a) => {
  a.addEventListener("click", (ev) => {
    const href = a.getAttribute("href") ?? "";
    if (!href.startsWith("#")) return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target || !content) return;
    ev.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
