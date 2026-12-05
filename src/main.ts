import './style.css'
import '@iconify/iconify'
import avatarImg from './assets/images/moi.png'
import heroImg from './assets/images/image.png'
import memoirePDF from './assets/docs/Mémoire_License_ACOSSINOU_Marcel_GL3.pdf'
import cvPDF from './assets/docs/CV_Marcel_Omer_ACOSSINOU.pdf'
import { icons } from './icons'
import { mountHeroScene } from './three/heroScene'
import { mountScrollReveal, mountTilt3D } from './effects/tilt3d'
import { setupContactForm } from './lib/contact/setupContactForm'
import {
  certifications,
  experiences,
  otherProjects,
  projects,
  skillCategories,
  type FormationItem,
  type GallerySlide,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData'

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) throw new Error('Élément #app introuvable')

const DEFAULT_TITLE = 'Marcel Omer ACOSSINOU | Développeur Full-Stack Web & Mobile'

const formations: FormationItem[] = [
  {
    title: 'Licence professionnelle — Génie Logiciel',
    period: '2022 – 2025',
    institution: "IFRI, Université d'Abomey-Calavi",
    location: 'Abomey-Calavi, Bénin',
    actionLabel: 'Mon mémoire',
    actionHref: memoirePDF,
    actionDownload: 'Mémoire_License_ACOSSINOU_Marcel_GL3.pdf',
  },
  {
    title: 'Baccalauréat série D',
    period: '2021 – 2022',
    institution: 'CEG Kouhounou-Vêdoko',
    location: 'Cotonou, Bénin',
  },
  {
    title: "Brevet d'Études du Premier Cycle (BEPC) — MC",
    period: '2018 – 2019',
    institution: 'CEG Dowa',
    location: 'Porto-Novo, Bénin',
  },
  {
    title: "Certificat d'Études Primaires (CEP)",
    period: '2012 – 2013',
    institution: 'École Primaire Publique Ouando',
    location: 'Porto-Novo, Bénin',
  },
]

const totalScreens = projects.reduce((acc, p) => acc + p.gallery.length, 0)
const currentYear = new Date().getFullYear()
const currentLocation = {
  label: 'Cotonou, Bénin',
  coordinates: '6.377622, 2.393574',
}
const mapQuery = encodeURIComponent(currentLocation.coordinates)

function renderVisualStage(p: ProjectItem): string {
  const badge = p.featured ? `<span class="phare-badge">Projet phare</span>` : ''
  const v = p.visual

  if (v.kind === 'browser-phone') {
    return `
      <div class="visual-stage">
        ${badge}
        <div class="stage-browser-wrap">
          <div class="browser-frame">
            <div class="browser-frame__bar" aria-hidden="true">
              <span class="dot-red"></span>
              <span class="dot-amber"></span>
              <span class="dot-green"></span>
              <span class="browser-frame__domain">${v.domain}</span>
            </div>
            <div class="browser-frame__screen">
              <img src="${v.desktop}" alt="Aperçu web ${p.title}" loading="lazy" />
            </div>
          </div>
          <div class="overlapping-phone">
            <img src="${v.mobile}" alt="Aperçu mobile ${p.title}" loading="lazy" />
          </div>
        </div>
      </div>
    `
  }

  if (v.kind === 'browser') {
    return `
      <div class="visual-stage">
        ${badge}
        <div class="stage-browser-wrap">
          <div class="browser-frame">
            <div class="browser-frame__bar" aria-hidden="true">
              <span class="dot-red"></span>
              <span class="dot-amber"></span>
              <span class="dot-green"></span>
              <span class="browser-frame__domain">${v.domain}</span>
            </div>
            <div class="browser-frame__screen">
              <img src="${v.desktop}" alt="Aperçu ${p.title}" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    `
  }

  return `
    <div class="visual-stage">
      ${badge}
      <div class="phones-3-stage">
        <div class="phone-bezel phone-bezel--side">
          <img src="${v.screens[0]}" alt="${p.title} écran 1" loading="lazy" />
        </div>
        <div class="phone-bezel phone-bezel--center">
          <img src="${v.screens[1]}" alt="${p.title} écran principal" loading="lazy" />
        </div>
        <div class="phone-bezel phone-bezel--side">
          <img src="${v.screens[2]}" alt="${p.title} écran 3" loading="lazy" />
        </div>
      </div>
    </div>
  `
}

function renderProjectCard(p: ProjectItem, index: number): string {
  const maxTags = p.stack.slice(0, 4)
  const extraCount = p.stack.length - maxTags.length
  const liveBtn = p.liveUrl
    ? `<a class="circle-action-link" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" aria-label="Visiter ${p.title}" title="Voir le site">${icons.externalLink()}</a>`
    : ''

  return `
    <article
      class="project-card tilt-glare"
      data-tilt
      data-tilt-max="5"
      data-tilt-scale="1.015"
      data-aos="fade-up"
      data-aos-delay="${(index % 3) * 80}"
    >
      ${renderVisualStage(p)}
      <div class="project-card__body">
        <div class="project-card__badges">
          <span class="badge-cat">${p.categoryLabel}</span>
          <span class="badge-status">
            <span class="status-dot status-dot--${p.statusColor}" aria-hidden="true"></span>
            ${p.status}
          </span>
        </div>
        <h3 class="project-card__title">
          <a class="project-card__link" href="/projets/${p.slug}" data-spa-link>${p.title}</a>
        </h3>
        <p class="project-card__meta">${p.client} · ${p.year}</p>
        <p class="project-card__summary">${p.summary}</p>
        <ul class="stack-pills" aria-label="Technologies">
          ${maxTags.map((t) => `<li>${t}</li>`).join('')}
          ${extraCount > 0 ? `<li>+${extraCount}</li>` : ''}
        </ul>
        <div class="project-card__foot">
          <span class="case-study-cta" aria-hidden="true">
            Étude de cas ${icons.arrowRight()}
          </span>
          <div>${liveBtn}</div>
        </div>
      </div>
    </article>
  `
}

function renderHomeSections(): string {
  return `
    <!-- Section 1 : Accueil / Hero -->
    <section id="accueil" class="hero">
      <canvas id="hero-canvas" aria-hidden="true"></canvas>
      <div class="hero__overlay" aria-hidden="true"></div>
      <div class="hero__content" data-aos="fade-up">
        <h1 class="hero__title">Marcel Omer ACOSSINOU</h1>
        <h2 class="hero__subtitle">DÉVELOPPEUR FULL-STACK WEB &amp; MOBILE</h2>
        <p class="hero__lead">
          Plateformes web, dashboards métiers et applications mobiles Flutter conçus de bout en bout avec une attention particulière portée au design et à l'expérience utilisateur.
        </p>
        <p class="hero__typed-line" aria-live="polite">
          Je <span id="typed" class="textType"></span><span class="typed-cursor" aria-hidden="true">|</span>
        </p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="/#portfolio" data-spa-link>
            ${icons.briefcase()} <span>Voir mes projets</span>
          </a>
          <a class="btn btn--outline" href="${cvPDF}" download="CV_Marcel_Omer_ACOSSINOU.pdf">
            ${icons.download()} <span>Télécharger mon CV</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 2 : À propos -->
    <section id="a-propos" class="section section--a">
      <div class="section__inner">
        <h2 class="section__title" data-aos="fade-up"><span class="animated-border">À pr</span>opos</h2>
        <div class="about-grid">
          <div class="portrait-card tilt-glare" data-tilt data-tilt-max="6" data-aos="fade-up" data-aos-delay="100" id="portrait-cycler">
            <img class="portrait-card__img is-active" src="${avatarImg}" alt="Marcel Omer ACOSSINOU" />
            <img class="portrait-card__img" src="${heroImg}" alt="Marcel Omer ACOSSINOU — portrait" />
          </div>

          <div data-aos="fade-up" data-aos-delay="180">
            <p class="about__eyebrow">DÉVELOPPEUR FULL-STACK WEB &amp; MOBILE</p>
            <h3 class="about__headline">Concevoir des interfaces modernes, performantes et orientées utilisateur.</h3>
            <p class="about__text">
              Titulaire d'une Licence professionnelle en Génie Logiciel à l'IFRI (Université d'Abomey-Calavi), j'ai bâti une solide polyvalence entre le Front-end, le Back-end et le développement Mobile multiplateforme.
            </p>
            <p class="about__text">
              Curieux, autonome et rigoureux, j'accorde autant d'importance à l'architecture technique (API REST, bases de données SQL/NoSQL) qu'aux finitions visuelles, à l'accessibilité et à la fluidité des parcours utilisateurs.
            </p>

            <ul class="feature-cards">
              <li class="feature-card tilt-glare" data-tilt data-tilt-max="6">
                <p class="feature-card__title">Full-stack de bout en bout</p>
                <p class="feature-card__desc">De la maquette Figma à la mise en production : UI, API REST, base de données et déploiement.</p>
              </li>
              <li class="feature-card tilt-glare" data-tilt data-tilt-max="6">
                <p class="feature-card__title">Web &amp; mobile</p>
                <p class="feature-card__desc">Applications web réactives (Next.js, React, Vue.js) et mobiles natives cross-platform (Flutter, React Native).</p>
              </li>
              <li class="feature-card tilt-glare" data-tilt data-tilt-max="6">
                <p class="feature-card__title">Qualité &amp; rigueur</p>
                <p class="feature-card__desc">Code maintenable, automatisation n8n, esprit d'équipe et veille technologique continue.</p>
              </li>
            </ul>

            <div class="about-meta">
              <div class="about-meta__item">
                <span class="about-meta__label">Poste recherché</span>
                <span class="about-meta__value">Développeur Web &amp; Mobile</span>
              </div>
              <div class="about-meta__item">
                <span class="about-meta__label">Localisation</span>
                <span class="about-meta__value">${currentLocation.label}</span>
              </div>
              <div class="about-meta__item">
                <span class="about-meta__label">Email</span>
                <span class="about-meta__value">acsomer752@gmail.com</span>
              </div>
              <div class="about-meta__item">
                <span class="about-meta__label">Téléphone</span>
                <span class="about-meta__value">+229 0151247165</span>
              </div>
              <div class="about-meta__item">
                <span class="about-meta__label">Langues</span>
                <span class="about-meta__value">Français, Anglais, Fon</span>
              </div>
              <div class="about-meta__item">
                <span class="about-meta__label">Statut</span>
                <span class="about-meta__value about-meta__value--ok">Disponible immédiatement</span>
              </div>
            </div>

            <div class="about__cta-row">
              <a class="btn btn--primary" href="${cvPDF}" download="CV_Marcel_Omer_ACOSSINOU.pdf">
                ${icons.download()} <span>Télécharger mon CV</span>
              </a>
              <div class="about__socials" aria-label="Profils professionnels">
                <a href="https://www.linkedin.com/in/marcel-omer-acossinou-87223626a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  ${icons.linkedin()}
                </a>
                <a href="https://github.com/OmerMarcel" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  ${icons.github()}
                </a>
                <a href="https://www.upwork.com/freelancers/~0180615a347561d54b?mp_source=share" target="_blank" rel="noopener noreferrer" aria-label="Upwork">
                  ${icons.upwork()}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3 : Expérience -->
    <section id="experience" class="section section--b">
      <div class="section__inner">
        <h2 class="section__title" data-aos="fade-up"><span class="animated-border">Expé</span>rience</h2>
        <ul class="timeline-list">
          ${experiences
            .map(
              (exp, idx) => `
              <li class="titreFormation" data-aos="fade-up" data-aos-delay="${idx * 90}">
                <div class="timeline-header">
                  <h3 class="timeline-role">${exp.role}</h3>
                  <span class="date-pill">${exp.period}</span>
                </div>
                <p class="timeline-company">${exp.company} <span>· ${exp.location}</span></p>
                <p class="timeline-summary">${exp.summary}</p>
                <ul class="timeline-bullets">
                  ${exp.highlights.map((h) => `<li>${h}</li>`).join('')}
                </ul>
                ${
                  exp.projectSlugs?.length
                    ? `<p class="timeline-projects">
                        <span class="timeline-projects__label">Projets :</span>
                        ${exp.projectSlugs
                          .map(
                            (ps) =>
                              `<a class="project-pill-btn" href="/projets/${ps.slug}" data-spa-link>${ps.label}</a>`,
                          )
                          .join('')}
                      </p>`
                    : ''
                }
              </li>
            `,
            )
            .join('')}
        </ul>
      </div>
    </section>

    <!-- Section 4 : Portfolio -->
    <section id="portfolio" class="section section--a">
      <div class="section__inner">
        <h2 class="section__title" data-aos="fade-up"><span class="animated-border">Port</span>folio</h2>
        <div class="portfolio-head" data-aos="fade-up" data-aos-delay="100">
          <p class="portfolio-intro">
            Sélection de projets web, tableaux de bord et applications mobiles réalisés en entreprise, à l'université et en indépendant. Ouvrez chaque étude de cas pour découvrir le contexte, ma contribution, les fonctionnalités et les captures d'écran.
          </p>
          <dl class="kpi-list">
            <div class="kpi-item">
              <dt>projets présentés</dt>
              <dd>${projects.length + otherProjects.length}</dd>
            </div>
            <div class="kpi-item">
              <dt>écrans web &amp; mobiles</dt>
              <dd>${totalScreens}</dd>
            </div>
            <div class="kpi-item">
              <dt>certifications obtenues</dt>
              <dd>${certifications.length}</dd>
            </div>
          </dl>
        </div>

        <div class="filter-bar" data-aos="fade-up" data-aos-delay="140">
          <div class="filter-pills" role="group" aria-label="Filtrer les projets">
            <button type="button" class="filter-pill" data-filter="all" aria-pressed="true">Tous (${projects.length})</button>
            <button type="button" class="filter-pill" data-filter="web" aria-pressed="false">Web (${projects.filter((p) => p.categories.includes('web')).length})</button>
            <button type="button" class="filter-pill" data-filter="mobile" aria-pressed="false">Mobile (${projects.filter((p) => p.categories.includes('mobile')).length})</button>
            <button type="button" class="filter-pill" data-filter="api" aria-pressed="false">Back-end &amp; API (${projects.filter((p) => p.categories.includes('api')).length})</button>
          </div>
          <span class="filter-count" id="projects-count">${projects.length} projets affichés</span>
        </div>

        <div class="projects-grid" id="projects-grid">
          ${projects.map((p, i) => renderProjectCard(p, i)).join('')}
        </div>

        <h3 class="other-projects-title" data-aos="fade-up">Autres réalisations</h3>
        <div class="other-projects-grid">
          ${otherProjects
            .map(
              (op, idx) => `
              <article class="other-card tilt-glare" data-tilt data-tilt-max="4" data-aos="fade-up" data-aos-delay="${idx * 70}">
                <h4>${op.title}</h4>
                <p class="other-card__stack">${op.stack}</p>
                <p>${op.description}</p>
              </article>
            `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- Section 5 : Compétences -->
    <section id="competence" class="section section--b">
      <div class="section__inner">
        <h2 class="section__title" data-aos="fade-up"><span class="animated-border">Comp</span>étences</h2>
        ${skillCategories
          .map(
            (cat, cIdx) => `
            <div class="skills-category" data-aos="fade-up" data-aos-delay="${cIdx * 80}">
              <h3 class="skills-category__title">${cat.title}</h3>
              <ul class="skills-list">
                ${cat.items
                  .map(
                    (skill) => `
                    <li class="skill-tile">
                      <span class="skill-tile__icon" aria-hidden="true">
                        ${
                          skill.svgKey
                            ? icons[skill.svgKey]()
                            : `<span class="iconify" data-icon="${skill.iconify}"></span>`
                        }
                      </span>
                      <p class="skill-tile__label">${skill.label}</p>
                    </li>
                  `,
                  )
                  .join('')}
              </ul>
            </div>
          `,
          )
          .join('')}
      </div>
    </section>

    <!-- Section 6 : Formation -->
    <section id="formation" class="section section--a">
      <div class="section__inner">
        <h2 class="section__title" data-aos="fade-up"><span class="animated-border">Form</span>ation</h2>
        <ul class="timeline-list timeline-grid-2">
          ${formations
            .map(
              (f, idx) => `
              <li class="titreFormation" data-aos="fade-up" data-aos-delay="${idx * 80}">
                <div class="timeline-header">
                  <h3 class="timeline-role">${f.title}</h3>
                  <span class="date-pill">${f.period}</span>
                </div>
                <p class="timeline-company">${f.institution} <span>· ${f.location}</span></p>
                ${
                  f.actionHref
                    ? `<div style="margin-top: 14px;">
                        <a class="btn btn--primary btn--small" href="${f.actionHref}" download="${f.actionDownload ?? ''}">
                          ${icons.download()} <span>${f.actionLabel}</span>
                        </a>
                      </div>`
                    : ''
                }
              </li>
            `,
            )
            .join('')}
        </ul>
      </div>
    </section>

    <!-- Section 7 : Certifications -->
    <section id="certifications" class="section section--b">
      <div class="section__inner">
        <h2 class="section__title" data-aos="fade-up"><span class="animated-border">Cert</span>ifications</h2>
        <div class="certs-grid">
          ${certifications
            .map(
              (cert, idx) => `
              <button
                type="button"
                class="cert-card tilt-glare"
                data-tilt
                data-tilt-max="5"
                data-cert-index="${idx}"
                data-aos="fade-up"
                data-aos-delay="${(idx % 3) * 70}"
                aria-label="Agrandir le certificat ${cert.title}"
              >
                <div class="cert-card__thumb">
                  <img src="${cert.src}" alt="${cert.title}" loading="lazy" />
                  <span class="cert-card__expand" aria-hidden="true">${icons.expand()}</span>
                </div>
                <div class="cert-card__body">
                  <p class="cert-card__issuer">${cert.issuer} · ${cert.date}</p>
                  <h3 class="cert-card__title">${cert.title}</h3>
                </div>
              </button>
            `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- Section 8 : Contact -->
    <section id="contact" class="section section--a">
      <div class="section__inner">
        <h2 class="section__title" data-aos="fade-up"><span class="animated-border">Cont</span>act</h2>
        <p class="contact-intro" data-aos="fade-up" data-aos-delay="80">
          Si mon profil vous intéresse ou que vous souhaitez collaborer sur un projet web ou mobile, n'hésitez pas à m'écrire via le formulaire ou mes coordonnées directes.
        </p>

        <div class="contact-grid">
          <div class="contact-info-card" data-aos="fade-up" data-aos-delay="120">
            <div class="infoContact">
              <div class="infoIcone">${icons.mapMarker()}</div>
              <div>
                <p class="infoContact__title">Adresse</p>
                <p class="infoContact__value">${currentLocation.label}</p>
              </div>
            </div>
            <div class="infoContact">
              <div class="infoIcone">${icons.mdEmail()}</div>
              <div>
                <p class="infoContact__title">Email</p>
                <p class="infoContact__value">acsomer752@gmail.com</p>
              </div>
            </div>
            <div class="infoContact">
              <div class="infoIcone">${icons.mdSmartphone()}</div>
              <div>
                <p class="infoContact__title">Téléphone</p>
                <p class="infoContact__value">(+229) 0151247165</p>
              </div>
            </div>
            <div class="contact-map">
              <iframe
                src="https://maps.google.com/maps?q=${mapQuery}&z=17&hl=fr&output=embed"
                title="Localisation : ${currentLocation.label}"
                loading="lazy"
                allowfullscreen=""
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div class="contact-form-card" data-aos="fade-up" data-aos-delay="200">
            <form class="contact-form" id="contact-form">
              <div id="contact-form-feedback" class="form__feedback form__feedback--hidden" role="status" aria-live="polite" aria-atomic="true"></div>
              <div class="hp-contact" aria-hidden="true">
                <label><input type="text" name="company" autocomplete="off" tabindex="-1" /></label>
              </div>
              <label>
                <span>Nom *</span>
                <input name="name" placeholder="Votre nom *" autocomplete="family-name" maxlength="80" required />
              </label>
              <label>
                <span>Prénom *</span>
                <input name="firstname" placeholder="Votre prénom *" autocomplete="given-name" maxlength="80" required />
              </label>
              <label>
                <span>Courriel *</span>
                <input name="email" type="email" placeholder="exemple@domaine.com *" autocomplete="email" maxlength="254" required />
              </label>
              <label>
                <span>Téléphone *</span>
                <input name="phone" placeholder="+229 ..." autocomplete="tel" maxlength="32" inputmode="tel" required />
              </label>
              <label class="full">
                <span>Message *</span>
                <textarea name="message" placeholder="Décrivez votre projet ou votre message *" rows="6" maxlength="4000" required></textarea>
              </label>
              <button class="btn btn--submit" type="submit">
                ${icons.mailSend()} <span>Envoyer</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `
}

function renderCaseStudyStageCapture(slide: GallerySlide, p: ProjectItem): string {
  if (slide.kind === 'mobile') {
    return `
      <div class="case-phone-frame">
        <img src="${slide.src}" alt="${slide.caption}" />
      </div>
    `
  }

  return `
    <div class="browser-frame">
      <div class="browser-frame__bar" aria-hidden="true">
        <span class="dot-red"></span>
        <span class="dot-amber"></span>
        <span class="dot-green"></span>
        <span class="browser-frame__domain">${p.domain ?? 'marcel-portfolio.app'}</span>
      </div>
      <div class="browser-frame__screen">
        <img src="${slide.src}" alt="${slide.caption}" />
      </div>
    </div>
  `
}

function renderCaseStudyPage(p: ProjectItem): string {
  const idx = projects.findIndex((item) => item.slug === p.slug)
  const prevProj = projects[(idx - 1 + projects.length) % projects.length]
  const nextProj = projects[(idx + 1) % projects.length]
  const firstSlide = p.gallery[0]

  return `
    <section id="portfolio" class="case-study-page">
      <div class="case-study-inner">
        <nav aria-label="Fil d'Ariane" class="breadcrumb">
          <ol>
            <li><a href="/" data-spa-link>Accueil</a></li>
            <li aria-hidden="true">/</li>
            <li><a href="/#portfolio" data-spa-link>Portfolio</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" class="breadcrumb__current">${p.title}</li>
          </ol>
        </nav>

        <div class="case-study-hero">
          <header>
            <div class="project-card__badges">
              <span class="badge-cat">${p.categoryLabel}</span>
              <span class="badge-status">
                <span class="status-dot status-dot--${p.statusColor}" aria-hidden="true"></span>
                ${p.status}
              </span>
            </div>
            <h1 class="case-study-title">${p.title}</h1>
            <p class="case-study-lead">${p.summary}</p>

            <dl class="case-study-meta">
              <div>
                <dt>Client</dt>
                <dd>${p.client}</dd>
              </div>
              <div>
                <dt>Réalisé avec</dt>
                <dd>${p.realisedWith}</dd>
              </div>
              <div>
                <dt>Année</dt>
                <dd>${p.year}</dd>
              </div>
              <div>
                <dt>Secteur</dt>
                <dd>${p.sector}</dd>
              </div>
              <div>
                <dt>Plateformes</dt>
                <dd>${p.platforms}</dd>
              </div>
            </dl>

            <div class="case-study-cta-wrap">
              ${
                p.liveUrl
                  ? `<a class="case-study-live-btn" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">
                      ${icons.externalLink()} <span>Voir le site</span>
                    </a>`
                  : `<p class="case-study-private-note">Projet en production — démonstration disponible sur demande.</p>`
              }
            </div>
          </header>

          <div class="case-gallery-col">
            <div class="case-gallery-stage">
              <button
                type="button"
                id="case-capture-btn"
                class="case-capture-btn${firstSlide?.kind === 'mobile' ? ' case-capture-btn--mobile' : ''}"
                aria-label="Agrandir : ${firstSlide?.caption ?? p.title}"
              >
                <div id="case-capture-frame">
                  ${firstSlide ? renderCaseStudyStageCapture(firstSlide, p) : ''}
                </div>
                <span class="case-zoom-pill" aria-hidden="true">${icons.expand()} Agrandir</span>
              </button>

              ${
                p.gallery.length > 1
                  ? `<button type="button" id="case-prev-btn" class="stage-nav-btn stage-nav-btn--prev" aria-label="Capture précédente">
                      ${icons.chevronLeft()}
                    </button>
                    <button type="button" id="case-next-btn" class="stage-nav-btn stage-nav-btn--next" aria-label="Capture suivante">
                      ${icons.chevronRight()}
                    </button>`
                  : ''
              }
            </div>

            <p class="case-gallery-caption" aria-live="polite" id="case-gallery-caption">
              <span id="case-caption-text">${firstSlide?.caption ?? ''}</span>
              <span class="case-gallery-counter" id="case-caption-counter">1 / ${p.gallery.length}</span>
            </p>

            ${
              p.gallery.length > 1
                ? `<ul class="case-thumbs" aria-label="Captures d'écran">
                    ${p.gallery
                      .map(
                        (slide, sIdx) => `
                        <li class="case-thumb-item">
                          <button
                            type="button"
                            class="case-thumb-btn ${slide.kind === 'mobile' ? 'case-thumb-btn--mobile' : 'case-thumb-btn--desktop'}${sIdx === 0 ? ' is-active' : ''}"
                            data-case-thumb="${sIdx}"
                            aria-label="Afficher : ${slide.caption}"
                            aria-current="${sIdx === 0 ? 'true' : 'false'}"
                          >
                            <img src="${slide.src}" alt="${slide.caption}" loading="lazy" />
                          </button>
                        </li>
                      `,
                      )
                      .join('')}
                  </ul>`
                : ''
            }
          </div>
        </div>

        <div class="case-content-grid">
          <section class="case-card">
            <h2 class="case-card__heading">Contexte</h2>
            <p class="case-card__prose">${p.context}</p>
          </section>

          <section class="case-card">
            <h2 class="case-card__heading">Ma contribution</h2>
            <ul class="case-check-list">
              ${p.contribution
                .map(
                  (c) => `
                  <li>
                    ${icons.check('case-check-icon')}
                    <span>${c}</span>
                  </li>
                `,
                )
                .join('')}
            </ul>
          </section>

          <section class="case-card">
            <h2 class="case-card__heading">Fonctionnalités clés</h2>
            <ul class="case-check-list">
              ${p.features
                .map(
                  (f) => `
                  <li>
                    ${icons.check('case-check-icon')}
                    <span>${f}</span>
                  </li>
                `,
                )
                .join('')}
            </ul>
          </section>

          <section class="case-card">
            <h2 class="case-card__heading">Stack technique</h2>
            <ul class="case-stack-pills">
              ${p.stack.map((s) => `<li>${s}</li>`).join('')}
            </ul>
            ${
              p.results?.length
                ? `<h3 class="case-card__subheading">Résultats</h3>
                  <ul class="case-check-list">
                    ${p.results
                      .map(
                        (r) => `
                        <li>
                          ${icons.check('case-check-icon')}
                          <span>${r}</span>
                        </li>
                      `,
                      )
                      .join('')}
                  </ul>`
                : ''
            }
          </section>
        </div>

        <div class="case-contact-cta">
          <p class="case-contact-cta__title">Un projet similaire en tête ?</p>
          <p class="case-contact-cta__desc">Parlons de vos besoins : site, plateforme métier ou application mobile.</p>
          <a class="btn btn--primary" href="/#contact" data-spa-link>
            ${icons.envelope()} <span>Me contacter</span>
          </a>
        </div>

        <nav aria-label="Autres projets" class="case-prev-next">
          <a class="case-nav-card" href="/projets/${prevProj.slug}" data-spa-link>
            <span class="case-nav-card__kicker">${icons.arrowLeft()} Projet précédent</span>
            <span class="case-nav-card__title">${prevProj.title}</span>
          </a>
          <a class="case-nav-card case-nav-card--next" href="/projets/${nextProj.slug}" data-spa-link>
            <span class="case-nav-card__kicker">Projet suivant ${icons.arrowRight()}</span>
            <span class="case-nav-card__title">${nextProj.title}</span>
          </a>
        </nav>
      </div>
    </section>
  `
}

// ── Render Persistent Shell ────────────────────────────────────────────────
app.innerHTML = `
<div class="shell" id="top">
  <button class="hamburger-btn" id="hamburger-btn" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="sidebar-nav">
    ${icons.hamburger()}
  </button>
  <div class="drawer-overlay" id="drawer-overlay" aria-hidden="true"></div>

  <aside class="sidebar" id="sidebar-nav" aria-label="Navigation principale">
    <button class="drawer-close" id="drawer-close" type="button" aria-label="Fermer le menu">
      ${icons.close()}
    </button>

    <div class="sidebar__profile">
      <div class="avatar-wrap">
        <img class="avatar" src="${avatarImg}" alt="Marcel Omer ACOSSINOU" />
        <a href="/#accueil" data-spa-link class="brand-badge" title="Logo MA — Marcel ACOSSINOU" aria-label="Logo MA">
          ${icons.brandLogo()}
        </a>
      </div>
      <h2 class="sidebar__name">Marcel Omer ACOSSINOU</h2>
      <p class="sidebar__role">Full-Stack Web &amp; Mobile</p>
      <div class="social-row" aria-label="Réseaux sociaux">
        <a class="social-link" href="https://github.com/OmerMarcel" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          ${icons.github()}
        </a>
        <a class="social-link" href="https://www.linkedin.com/in/marcel-omer-acossinou-87223626a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          ${icons.linkedin()}
        </a>
        <a class="social-link" href="https://www.upwork.com/freelancers/~0180615a347561d54b?mp_source=share" target="_blank" rel="noopener noreferrer" aria-label="Upwork">
          ${icons.upwork()}
        </a>
      </div>
    </div>

    <nav class="nav" aria-label="Menu de navigation">
      <a class="nav__item selected" href="/#accueil" data-spa-link data-nav-id="accueil">${icons.home()} <span>Accueil</span></a>
      <a class="nav__item" href="/#a-propos" data-spa-link data-nav-id="a-propos">${icons.user()} <span>À propos</span></a>
      <a class="nav__item" href="/#experience" data-spa-link data-nav-id="experience">${icons.briefcase()} <span>Expérience</span></a>
      <a class="nav__item" href="/#portfolio" data-spa-link data-nav-id="portfolio">${icons.laptopCode()} <span>Portfolio</span></a>
      <a class="nav__item" href="/#competence" data-spa-link data-nav-id="competence">${icons.star()} <span>Compétences</span></a>
      <a class="nav__item" href="/#formation" data-spa-link data-nav-id="formation">${icons.graduationCap()} <span>Formation</span></a>
      <a class="nav__item" href="/#certifications" data-spa-link data-nav-id="certifications">${icons.certificate()} <span>Certifications</span></a>
      <a class="nav__item" href="/#contact" data-spa-link data-nav-id="contact">${icons.envelope()} <span>Contact</span></a>
    </nav>

    <div class="sidebar__foot">
      <div class="foot-copy">${icons.copyright()} <span>Copyright ${currentYear}</span></div>
      <div class="foot-author">Réalisé par Marcel Omer ACOSSINOU</div>
    </div>
  </aside>

  <main class="main-content" id="main-content">
    <div id="page-view"></div>

    <footer class="mobile-footer">
      <div class="foot-copy">${icons.copyright()} <span>Copyright ${currentYear}</span></div>
      <div class="foot-author">Réalisé par Marcel Omer ACOSSINOU</div>
    </footer>
  </main>

  <button class="button-up" id="scroll-top-btn" type="button" aria-label="Remonter en haut de la page">
    ${icons.angleUp()}
  </button>

  <dialog class="lightbox-dialog" id="lightbox-dialog" aria-label="Visionneuse de captures">
    <div class="lightbox-inner">
      <img class="lightbox-img" id="lightbox-img" src="" alt="" />
      <button type="button" class="lightbox-close" id="lightbox-close" aria-label="Fermer la visionneuse" autofocus>
        ${icons.times()}
      </button>
      <button type="button" class="stage-nav-btn stage-nav-btn--prev" id="lightbox-prev" aria-label="Capture précédente">
        ${icons.chevronLeft()}
      </button>
      <button type="button" class="stage-nav-btn stage-nav-btn--next" id="lightbox-next" aria-label="Capture suivante">
        ${icons.chevronRight()}
      </button>
      <p class="lightbox-caption" id="lightbox-caption"></p>
    </div>
  </dialog>
</div>
`

// ── Sidebar Mobile Drawer & Scroll-to-Top ──────────────────────────────────
const pageView = document.querySelector<HTMLElement>('#page-view')!
const sidebar = document.querySelector<HTMLElement>('#sidebar-nav')
const hamburgerBtn = document.querySelector<HTMLButtonElement>('#hamburger-btn')
const drawerCloseBtn = document.querySelector<HTMLButtonElement>('#drawer-close')
const drawerOverlay = document.querySelector<HTMLElement>('#drawer-overlay')
const navItems = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav__item'))
const scrollTopBtn = document.querySelector<HTMLButtonElement>('#scroll-top-btn')

const openDrawer = () => {
  sidebar?.classList.add('is-open')
  drawerOverlay?.classList.add('is-open')
  hamburgerBtn?.setAttribute('aria-expanded', 'true')
  document.body.classList.add('modal-open')
}

const closeDrawer = () => {
  sidebar?.classList.remove('is-open')
  drawerOverlay?.classList.remove('is-open')
  hamburgerBtn?.setAttribute('aria-expanded', 'false')
  document.body.classList.remove('modal-open')
}

hamburgerBtn?.addEventListener('click', openDrawer)
drawerCloseBtn?.addEventListener('click', closeDrawer)
drawerOverlay?.addEventListener('click', closeDrawer)
scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))

// ── Native <dialog> Fullscreen Lightbox ────────────────────────────────────
const lightboxDialog = document.querySelector<HTMLDialogElement>('#lightbox-dialog')
const lightboxImg = document.querySelector<HTMLImageElement>('#lightbox-img')
const lightboxCaption = document.querySelector<HTMLElement>('#lightbox-caption')
const lightboxClose = document.querySelector<HTMLButtonElement>('#lightbox-close')
const lightboxPrev = document.querySelector<HTMLButtonElement>('#lightbox-prev')
const lightboxNext = document.querySelector<HTMLButtonElement>('#lightbox-next')

let lightboxSlides: Array<{ src: string; caption: string }> = []
let lightboxIdx = 0
let lastTriggerBeforeLightbox: HTMLElement | null = null

function renderLightbox() {
  const slide = lightboxSlides[lightboxIdx]
  if (!slide || !lightboxImg || !lightboxCaption) return
  lightboxImg.src = slide.src
  lightboxImg.alt = slide.caption
  lightboxCaption.textContent = `${slide.caption} · ${lightboxIdx + 1} / ${lightboxSlides.length}`
}

function openLightbox(slides: Array<{ src: string; caption: string }>, startIdx = 0) {
  lastTriggerBeforeLightbox = document.activeElement as HTMLElement | null
  lightboxSlides = slides
  lightboxIdx = Math.max(0, Math.min(slides.length - 1, startIdx))
  renderLightbox()
  if (lightboxDialog && !lightboxDialog.open) {
    lightboxDialog.showModal()
  }
  lightboxClose?.focus()
}

function closeLightbox() {
  if (lightboxDialog?.open) {
    lightboxDialog.close()
  }
}

lightboxDialog?.addEventListener('close', () => {
  lastTriggerBeforeLightbox?.focus?.()
  lastTriggerBeforeLightbox = null
})

lightboxClose?.addEventListener('click', closeLightbox)
lightboxDialog?.addEventListener('click', (ev) => {
  if (ev.target === lightboxDialog || (ev.target as HTMLElement).classList.contains('lightbox-inner')) {
    closeLightbox()
  }
})
lightboxPrev?.addEventListener('click', () => {
  if (!lightboxSlides.length) return
  lightboxIdx = (lightboxIdx - 1 + lightboxSlides.length) % lightboxSlides.length
  renderLightbox()
})
lightboxNext?.addEventListener('click', () => {
  if (!lightboxSlides.length) return
  lightboxIdx = (lightboxIdx + 1) % lightboxSlides.length
  renderLightbox()
})

document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && sidebar?.classList.contains('is-open')) {
    closeDrawer()
  }
  if (lightboxDialog?.open) {
    if (ev.key === 'ArrowLeft') lightboxPrev?.click()
    if (ev.key === 'ArrowRight') lightboxNext?.click()
  }
})

// ── Route & View Mounting Lifecycle ────────────────────────────────────────
let cleanupCurrentView: () => void = () => {}

function setActiveNav(id: string, isCaseStudy = false) {
  navItems.forEach((item) => {
    const isMatch = item.dataset.navId === id
    item.classList.toggle('selected', isMatch)
    if (isCaseStudy && isMatch) {
      item.setAttribute('aria-current', 'location')
    } else {
      item.removeAttribute('aria-current')
    }
  })
}

function mountHomeInteractions(hash: string) {
  const cleanups: Array<() => void> = []

  const canvas = document.querySelector<HTMLCanvasElement>('#hero-canvas')
  if (canvas) {
    cleanups.push(mountHeroScene({ canvas }))
  }

  let unmountTilt = mountTilt3D(pageView)
  const unmountReveal = mountScrollReveal(pageView)
  cleanups.push(() => {
    unmountTilt()
    unmountReveal()
  })

  // Typed.js-style Hero Typewriter
  const typedEl = document.querySelector<HTMLElement>('#typed')
  if (typedEl) {
    const phrases = [
      'conçois des plateformes web sur mesure.',
      'développe des applications mobiles Flutter.',
      'construis des API sécurisées et évolutives.',
    ]
    let pIdx = 0
    let cIdx = 0
    let deleting = false
    let timer = 0

    const tickType = () => {
      const current = phrases[pIdx] ?? ''
      if (!deleting) {
        cIdx = Math.min(current.length, cIdx + 1)
        typedEl.textContent = current.slice(0, cIdx)
        if (cIdx >= current.length) {
          deleting = true
          timer = window.setTimeout(tickType, 1600)
          return
        }
        timer = window.setTimeout(tickType, 32)
        return
      }
      cIdx = Math.max(0, cIdx - 1)
      typedEl.textContent = current.slice(0, cIdx)
      if (cIdx <= 0) {
        deleting = false
        pIdx = (pIdx + 1) % phrases.length
        timer = window.setTimeout(tickType, 250)
        return
      }
      timer = window.setTimeout(tickType, 18)
    }
    tickType()
    cleanups.push(() => window.clearTimeout(timer))
  }

  // À propos Portrait Cycling
  const portraitWrap = document.querySelector<HTMLElement>('#portrait-cycler')
  if (portraitWrap) {
    const imgs = Array.from(portraitWrap.querySelectorAll<HTMLImageElement>('.portrait-card__img'))
    if (imgs.length > 1) {
      let idx = 0
      const interval = window.setInterval(() => {
        imgs[idx]?.classList.remove('is-active')
        idx = (idx + 1) % imgs.length
        imgs[idx]?.classList.add('is-active')
      }, 4200)
      cleanups.push(() => window.clearInterval(interval))
    }
  }

  // Scroll Spy
  const sectionIds = [
    'accueil',
    'a-propos',
    'experience',
    'portfolio',
    'competence',
    'formation',
    'certifications',
    'contact',
  ]
  const sectionEls = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el))

  const updateScrollState = () => {
    scrollTopBtn?.classList.toggle('is-visible', window.scrollY > 70)
    let activeId = sectionIds[0]
    for (const sec of sectionEls) {
      const rect = sec.getBoundingClientRect()
      if (rect.top <= 140 && rect.bottom >= 140) {
        activeId = sec.id
        break
      }
    }
    setActiveNav(activeId, false)
  }
  window.addEventListener('scroll', updateScrollState, { passive: true })
  updateScrollState()
  cleanups.push(() => window.removeEventListener('scroll', updateScrollState))

  // Portfolio Filtering
  const projectsGrid = document.querySelector<HTMLElement>('#projects-grid')
  const projectsCountEl = document.querySelector<HTMLElement>('#projects-count')
  const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.filter-pill'))

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter as 'all' | ProjectCategory
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
      const list =
        filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))

      if (projectsGrid) {
        projectsGrid.innerHTML = list.map((p, i) => renderProjectCard(p, i)).join('')
        projectsGrid.querySelectorAll<HTMLElement>('[data-aos]').forEach((el) => {
          el.classList.add('aos-init', 'aos-animate')
        })
        unmountTilt()
        unmountTilt = mountTilt3D(pageView)
      }
      if (projectsCountEl) {
        projectsCountEl.textContent = `${list.length} projet${list.length > 1 ? 's' : ''} affiché${list.length > 1 ? 's' : ''}`
      }
    })
  })

  // Certifications Lightbox
  const certSlides = certifications.map((c) => ({
    src: c.src,
    caption: `${c.title} — ${c.issuer} (${c.date})`,
  }))
  document.querySelectorAll<HTMLButtonElement>('[data-cert-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.certIndex ?? '0')
      openLightbox(certSlides, idx)
    })
  })

  // Contact Form (EmailJS)
  const emailJsPublicKey =
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || 'vGmk1kR_8INtnaZ-c'
  const emailJsServiceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '').trim()
  const emailJsTemplateId =
    (import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '').trim() || 'template_fdydcwk'

  const contactForm = document.querySelector<HTMLFormElement>('#contact-form')
  if (contactForm) {
    setupContactForm(contactForm, {
      serviceId: emailJsServiceId,
      templateId: emailJsTemplateId,
      publicKey: emailJsPublicKey,
    })
  }

  // Target hash scroll
  if (hash) {
    const target = document.getElementById(hash.replace(/^#/, ''))
    if (target) {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  } else {
    window.scrollTo({ top: 0 })
  }

  return () => cleanups.forEach((fn) => fn())
}

function mountCaseStudyInteractions(p: ProjectItem) {
  let slideIdx = 0

  const captureBtn = document.querySelector<HTMLButtonElement>('#case-capture-btn')
  const captureFrame = document.querySelector<HTMLElement>('#case-capture-frame')
  const captionText = document.querySelector<HTMLElement>('#case-caption-text')
  const captionCounter = document.querySelector<HTMLElement>('#case-caption-counter')
  const prevBtn = document.querySelector<HTMLButtonElement>('#case-prev-btn')
  const nextBtn = document.querySelector<HTMLButtonElement>('#case-next-btn')
  const thumbs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-case-thumb]'))

  const syncSlide = (next: number) => {
    if (!p.gallery.length) return
    slideIdx = (next + p.gallery.length) % p.gallery.length
    const slide = p.gallery[slideIdx]
    if (!slide) return

    if (captureFrame) {
      captureFrame.innerHTML = renderCaseStudyStageCapture(slide, p)
    }
    if (captureBtn) {
      captureBtn.classList.toggle('case-capture-btn--mobile', slide.kind === 'mobile')
      captureBtn.setAttribute('aria-label', `Agrandir : ${slide.caption}`)
    }
    if (captionText) captionText.textContent = slide.caption
    if (captionCounter) captionCounter.textContent = `${slideIdx + 1} / ${p.gallery.length}`

    thumbs.forEach((t, i) => {
      const active = i === slideIdx
      t.classList.toggle('is-active', active)
      t.setAttribute('aria-current', active ? 'true' : 'false')
    })
  }

  prevBtn?.addEventListener('click', () => syncSlide(slideIdx - 1))
  nextBtn?.addEventListener('click', () => syncSlide(slideIdx + 1))
  captureBtn?.addEventListener('click', () => openLightbox(p.gallery, slideIdx))
  thumbs.forEach((t) =>
    t.addEventListener('click', () => {
      syncSlide(Number(t.dataset.caseThumb ?? '0'))
    }),
  )

  const onScroll = () => {
    scrollTopBtn?.classList.toggle('is-visible', window.scrollY > 70)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  setActiveNav('portfolio', true)
  window.scrollTo({ top: 0 })

  return () => {
    window.removeEventListener('scroll', onScroll)
  }
}

function getProjectFromPath(pathname: string): ProjectItem | undefined {
  const clean = pathname.replace(/\/+$/, '')
  const match = clean.match(/^\/projets\/([^/]+)$/)
  if (!match) return undefined
  const slug = decodeURIComponent(match[1])
  return projects.find((p) => p.slug === slug)
}

function renderRoute(pathname: string, hash: string) {
  cleanupCurrentView()
  const project = getProjectFromPath(pathname)

  if (project) {
    document.title = `${project.title} — Étude de cas | Marcel Omer ACOSSINOU`
    pageView.innerHTML = renderCaseStudyPage(project)
    cleanupCurrentView = mountCaseStudyInteractions(project)
    return
  }

  document.title = DEFAULT_TITLE
  pageView.innerHTML = renderHomeSections()
  cleanupCurrentView = mountHomeInteractions(hash)
}

function navigateTo(urlString: string) {
  const url = new URL(urlString, window.location.origin)
  const samePath = url.pathname === window.location.pathname

  closeDrawer()

  if (samePath && url.hash) {
    history.pushState(null, '', `${url.pathname}${url.hash}`)
    const target = document.getElementById(url.hash.slice(1))
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    return
  }

  history.pushState(null, '', `${url.pathname}${url.hash}`)
  renderRoute(url.pathname, url.hash)
}

// Intercept internal SPA links globally (preserve modifier clicks for new tab)
document.addEventListener('click', (ev) => {
  if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) {
    return
  }
  const anchor = (ev.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[data-spa-link]')
  if (!anchor) return
  const href = anchor.getAttribute('href')
  if (!href) return
  ev.preventDefault()
  navigateTo(href)
})

window.addEventListener('popstate', () => {
  renderRoute(window.location.pathname, window.location.hash)
})

// Initial route render
renderRoute(window.location.pathname, window.location.hash)
