/* ══════════════════════════════════════════════
   GHOST DESIGN LAB — MAIN JAVASCRIPT
   Author: Prosper Mutamba Joseph
   ══════════════════════════════════════════════ */

'use strict';

/* ─── STATE ──────────────────────────────────── */
let currentLang    = 'en';
let currentFilter  = 'all';
let currentSlide   = 0;
let testiTimer     = null;

/* ─── PROJECT DATA ───────────────────────────── */
/* HOW TO ADD A NEW PROJECT:
   1. Add your image to /assets/images/portfolio/project-23.jpg
   2. Copy one object below and fill in your details
   3. Add a new <article> in index.html with the right data-category
   ────────────────────────────────────────────── */
const PROJECTS = [
  {
    index: 0,
    name:  { en: "Volta Energy", fr: "Volta Energy" },
    cat:   { en: "Logo · Brand Identity", fr: "Logo · Identité de marque" },
    img:   "assets/images/portfolio/project-01.jpg",
    desc:  { en: "A visual identity presentation for Volta Energy, pairing a clean-energy logo with electric-vehicle, digital-product and campaign mockups.", fr: "Présentation de l’identité visuelle de Volta Energy, associant un logo d’énergie propre à des maquettes de véhicules électriques, de produits numériques et de campagne." },
    tags:  ["Brand Identity","Clean Energy","Digital Design"],
  },
  {
    index: 1,
    name:  { en: "Noir Collective", fr: "Noir Collective" },
    cat:   { en: "Brand · UI/UX", fr: "Marque · UI/UX" },
    img:   "assets/images/portfolio/project-02.jpg",
    desc:  { en: "A dark-mode dashboard and responsive interface concept for Noir Collective, presented alongside its visual identity and design system.", fr: "Un concept de tableau de bord sombre et d’interface adaptative pour Noir Collective, accompagné de son identité visuelle et de son système de design." },
    tags:  ["UI/UX","Dashboard","Design System"],
  },
  {
    index: 2,
    name:  { en: "Bloom Studio", fr: "Bloom Studio" },
    cat:   { en: "Social Media Design", fr: "Visuels pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-03.jpg",
    desc:  { en: "A pastel-pink beauty identity for Bloom Studio, shown through skincare packaging, product storytelling and campaign layouts.", fr: "Une identité beauté rose poudré pour Bloom Studio, présentée à travers des emballages de soins, des visuels produits et des compositions de campagne." },
    tags:  ["Beauty","Packaging","Campaign"],
  },
  {
    index: 3,
    name:  { en: "Apex Sports", fr: "Apex Sports" },
    cat:   { en: "Logo Design", fr: "Création de logo" },
    img:   "assets/images/portfolio/project-04.jpg",
    desc:  { en: "An athletic identity for Apex Sports, with a bold emblem applied to apparel, footwear, packaging and campaign graphics.", fr: "Une identité sportive pour Apex Sports, avec un emblème affirmé décliné sur des vêtements, des chaussures, des emballages et des visuels de campagne." },
    tags:  ["Logo","Sportswear","Brand Identity"],
  },
  {
    index: 4,
    name:  { en: "Maison Noir", fr: "Maison Noir" },
    cat:   { en: "Print Design", fr: "Design imprimé" },
    img:   "assets/images/portfolio/project-05.jpg",
    desc:  { en: "A luxury fashion identity for Maison Noir, combining black-and-gold typography, apparel layouts, packaging and editorial applications.", fr: "Une identité de mode de luxe pour Maison Noir, mêlant typographie noire et dorée, maquettes de vêtements, emballages et supports éditoriaux." },
    tags:  ["Fashion","Editorial","Packaging"],
  },
  {
    index: 5,
    name:  { en: "KIKAPO Prize — Winner Certificate", fr: "KIKAPO Prize — Certificat de lauréat" },
    cat:   { en: "Print Design", fr: "Design de certificat" },
    img:   "assets/images/portfolio/project-06.jpg",
    desc:  { en: "A winner certificate design for UBUCHANGE’s KIKAPO Prize, with clear fields for the recipient, award purpose and prize amount.", fr: "Un certificat de lauréat pour le KIKAPO Prize d’UBUCHANGE, avec des champs dédiés au bénéficiaire, au motif et au montant du prix." },
    tags:  ["Certificate","Layout","KIKAPO Prize"],
  },
  {
    index: 6,
    name:  { en: "International Day of Persons with Disabilities", fr: "Journée internationale des personnes handicapées" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-07.jpg",
    desc:  { en: "An awareness poster for the International Day of Persons with Disabilities, highlighting accessibility, dignity and participation.", fr: "Une affiche de sensibilisation pour la Journée internationale des personnes handicapées, mettant en avant l’accessibilité, la dignité et la participation." },
    tags:  ["Awareness","Inclusion","Poster"],
  },
  {
    index: 7,
    name:  { en: "Graduation Day Reminder", fr: "Rappel de la journée de remise des diplômes" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-08.jpg",
    desc:  { en: "A graduation-day announcement celebrating learners and sharing the event time and arrival reminder.", fr: "Une annonce de remise des diplômes qui célèbre les apprenants et précise l’horaire ainsi qu’un rappel pour l’arrivée." },
    tags:  ["Event Campaign","Education","Poster"],
  },
  {
    index: 8,
    name:  { en: "KIKAPO Award Campaign", fr: "Campagne KIKAPO Award" },
    cat:   { en: "Social Media Design", fr: "Visuels pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-09.jpg",
    desc:  { en: "A campaign poster presenting KIKAPO Award dates, prize information and details for people who want to participate.", fr: "Une affiche de campagne présentant les dates du KIKAPO Award, les prix et les informations pour participer." },
    tags:  ["Campaign","Competition","Poster"],
  },
  {
    index: 9,
    name:  { en: "KIKAPO Quality Control Countdown", fr: "Compte à rebours KIKAPO — Contrôle qualité" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-10.jpg",
    desc:  { en: "A one-day countdown poster for the KIKAPO Award quality-control review, pairing a handmade basket with event details.", fr: "Une affiche de compte à rebours annonçant le contrôle qualité du KIKAPO Award, avec un panier artisanal et les détails de l’événement." },
    tags:  ["Countdown","Product","Campaign"],
  },
  {
    index: 10,
    name:  { en: "Come Wearing Your Aprons!", fr: "Venez avec vos tabliers !" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-11.jpg",
    desc:  { en: "A practical graduation-day reminder asking UBUCHANGE learners to wear their aprons and celebrate their achievements.", fr: "Un rappel pratique pour la remise des diplômes : les apprenants d’UBUCHANGE sont invités à porter leur tablier et à célébrer leurs réussites." },
    tags:  ["Event Reminder","Training","Poster"],
  },
  {
    index: 11,
    name:  { en: "Christmas Greetings 2026", fr: "Vœux de Noël 2026" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-12.jpg",
    desc:  { en: "A Christmas greeting from UBUCHANGE centered on community, creativity and shared progress.", fr: "Un message de Noël d’UBUCHANGE autour de la communauté, de la créativité et du progrès collectif." },
    tags:  ["Holiday Campaign","Community","Social Post"],
  },
  {
    index: 12,
    name:  { en: "Welcome 2027", fr: "Bienvenue 2027" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-13.jpg",
    desc:  { en: "A New Year 2027 greeting from UBUCHANGE celebrating new opportunities, creativity and community.", fr: "Un message du Nouvel An 2027 d’UBUCHANGE célébrant les nouvelles possibilités, la créativité et la communauté." },
    tags:  ["New Year","Community","Social Post"],
  },
  {
    index: 13,
    name:  { en: "Your Talent Can Change the World", fr: "Ton talent peut changer le monde" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-14.jpg",
    desc:  { en: "A learner-focused campaign poster connecting practical skills and creativity with confidence and opportunity.", fr: "Une affiche de campagne destinée aux apprenants, qui relie compétences pratiques et créativité à la confiance et aux opportunités." },
    tags:  ["Skills Training","Creative Learning","Campaign"],
  },
  {
    index: 14,
    name:  { en: "From Banana Bark to Beautiful Creations", fr: "De l’écorce de bananier à de belles créations" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-15.jpg",
    desc:  { en: "A story poster about transforming banana bark into handmade creations, featuring artisan Kalonda Blandine.", fr: "Une affiche récit sur la transformation de l’écorce de bananier en créations artisanales, mettant en avant l’artisane Kalonda Blandine." },
    tags:  ["Artisan Story","Banana Fiber","Campaign"],
  },
  {
    index: 15,
    name:  { en: "Woven Basket Product Spotlight", fr: "Focus produit — Paniers tressés" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-16.jpg",
    desc:  { en: "A product spotlight showing handmade woven baskets and the natural texture of banana-fiber craft.", fr: "Un visuel produit présentant des paniers tressés à la main et la texture naturelle de l’artisanat en fibre de bananier." },
    tags:  ["Product Photography","Handmade","Banana Fiber"],
  },
  {
    index: 16,
    name:  { en: "Learning and Making Together", fr: "Apprendre et créer ensemble" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-17.jpg",
    desc:  { en: "A behind-the-scenes workshop image showing UBUCHANGE learners and makers working together on handmade products.", fr: "Une image d’atelier montrant les apprenants et artisanes d’UBUCHANGE travailler ensemble à la fabrication de produits faits main." },
    tags:  ["Workshop","Community","Artisan Skills"],
  },
  {
    index: 17,
    name:  { en: "From Raw Material to Handmade Products", fr: "De la matière première aux produits artisanaux" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-18.jpg",
    desc:  { en: "An educational infographic tracing banana bark from collection and preparation to finished handmade products.", fr: "Une infographie pédagogique qui suit l’écorce de bananier, de sa collecte et sa préparation jusqu’aux produits artisanaux finis." },
    tags:  ["Infographic","Process","Sustainable Craft"],
  },
  {
    index: 18,
    name:  { en: "More Than Just Learning a Skill", fr: "Bien plus qu’un simple apprentissage" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-19.jpg",
    desc:  { en: "A trainer profile about Sophia Blessing and how practical basket-making skills can build confidence and income opportunities.", fr: "Un portrait de la formatrice Sophia Blessing et de la façon dont le tressage de paniers peut renforcer la confiance et ouvrir des possibilités de revenus." },
    tags:  ["Trainer Profile","Skills","Artisan Training"],
  },
  {
    index: 19,
    name:  { en: "Creating Opportunities Through Creativity", fr: "Créer des opportunités grâce à la créativité" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-20.jpg",
    desc:  { en: "A campaign story showing how creativity and practical skills can turn local materials into livelihood opportunities.", fr: "Un récit de campagne montrant comment la créativité et les compétences pratiques peuvent transformer des matières locales en opportunités de revenus." },
    tags:  ["Creative Economy","Artisan Skills","Campaign"],
  },
  {
    index: 20,
    name:  { en: "Learning Through Creativity — Cohort 6", fr: "Apprendre par la créativité — Cohorte 6" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-21.jpg",
    desc:  { en: "A Cohort 6 poster introducing hands-on creative-skills training at Bwizibera Centre, New Congo.", fr: "Une affiche de la Cohorte 6 présentant une formation pratique aux compétences créatives au centre Bwizibera, à New Congo." },
    tags:  ["Cohort 6","Practical Skills","Training"],
  },
  {
    index: 21,
    name:  { en: "Education Grows When We Share", fr: "Le savoir grandit quand on le partage" },
    cat:   { en: "Social Media Design", fr: "Visuel pour les réseaux sociaux" },
    img:   "assets/images/portfolio/project-22.jpg",
    desc:  { en: "A quote graphic featuring Kalonda Blandine on sharing knowledge and helping communities move forward.", fr: "Un visuel citation avec Kalonda Blandine sur le partage du savoir et le développement des communautés." },
    tags:  ["Quote Graphic","Community","Education"],
  }
];

/* ═══════════════════════════════════════════════
   LOADER
   ═══════════════════════════════════════════════ */
function initLoader() {
  const loader   = document.getElementById('loader');
  const progress = document.getElementById('loader-progress');
  if (!loader) return;

  let pct = 0;
  const tick = setInterval(() => {
    pct += Math.random() * 18 + 6;
    if (pct >= 100) {
      pct = 100;
      clearInterval(tick);
      progress.style.width = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.add('hero-loaded');
        triggerHeroAnimations();
      }, 400);
    } else {
      progress.style.width = pct + '%';
    }
  }, 100);
}

function triggerHeroAnimations() {
  // Trigger reveal-up elements in hero
  document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach(el => {
    el.classList.add('visible');
  });
  // Start counter
  initCounters();
}

/* ═══════════════════════════════════════════════
   CUSTOM CURSOR
   ═══════════════════════════════════════════════ */
function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = 0, mouseY = 0;
  let follX  = 0, follY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    follX += (mouseX - follX) * 0.12;
    follY += (mouseY - follY) * 0.12;
    follower.style.left = follX + 'px';
    follower.style.top  = follY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effect on interactive elements
  const hoverTargets = 'a, button, .portfolio-card, .service-card, .filter-btn';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovering');
      follower.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovering');
      follower.classList.remove('hovering');
    });
  });
}

/* ═══════════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════════ */
function initNav() {
  const nav    = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const mMenu  = document.getElementById('mobile-menu');
  const mLinks = document.querySelectorAll('.mobile-link');

  // Scroll behaviour
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 60);
    lastScroll = y;
    updateActiveLink();
  }, { passive: true });

  // Burger
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    mMenu.classList.toggle('open', open);
    mMenu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on mobile link click
  mLinks.forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', false);
      mMenu.classList.remove('open');
      mMenu.setAttribute('aria-hidden', true);
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  mMenu.addEventListener('click', e => {
    if (e.target === mMenu) {
      burger.classList.remove('open');
      mMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

function updateActiveLink() {
  const sections = ['hero','about','services','portfolio','skills','testimonials','contact'];
  const offset   = 120;
  let current    = 'hero';

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - offset) current = id;
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href').replace('#', '');
    link.classList.toggle('active', href === current);
  });
}

/* ═══════════════════════════════════════════════
   LANGUAGE SWITCHER
   ═══════════════════════════════════════════════ */
function initLang() {
  // All lang buttons (nav + mobile)
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang === currentLang) return;
      setLang(lang);
    });
  });

  // Load from localStorage or default EN
  const saved = localStorage.getItem('gdl_lang') || 'en';
  setLang(saved, false);
}

function setLang(lang, animate = true) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  localStorage.setItem('gdl_lang', lang);

  // Update <html> lang
  document.documentElement.lang = lang;

  // Update meta description for SEO
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && lang === 'fr') {
    metaDesc.content = "Ghost Design Lab par Prosper Mutamba Joseph. Création de logo premium, identité de marque, UI/UX, design réseaux sociaux et montage vidéo. Disponible pour projets freelance.";
  } else if (metaDesc) {
    metaDesc.content = "Ghost Design Lab by Prosper Mutamba Joseph. Premium logo design, brand identity, UI/UX, social media design and video editing. Available for freelance projects worldwide.";
  }

  // Translate all data-key elements
  const t = TRANSLATIONS[lang];
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.dataset.key;
    if (!t[key]) return;
    const value = t[key];

    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = value;
    } else if (el.tagName === 'OPTION') {
      el.textContent = value;
    } else {
      // Support \n line breaks
      el.innerHTML = value.replace(/\n/g, '<br>');
    }
  });

  // Translate project card titles and captions
  document.querySelectorAll('[data-project-title]').forEach(el => {
    const project = PROJECTS[Number(el.dataset.projectTitle)];
    if (project) el.textContent = project.name[lang];
  });
  document.querySelectorAll('[data-project-caption]').forEach(el => {
    const project = PROJECTS[Number(el.dataset.projectCaption)];
    if (project) el.textContent = project.desc[lang];
  });
  document.querySelectorAll('[data-project-card]').forEach(button => {
    const project = PROJECTS[Number(button.dataset.projectCard)];
    if (project) {
      const prefix = lang === 'fr' ? 'Ouvrir le projet' : 'Open project';
      button.setAttribute('aria-label', prefix + ': ' + project.name[lang] + ' — ' + project.cat[lang]);
    }
  });
  // Update active lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });

  // Animate body on lang change
  if (animate) {
    document.body.style.opacity = '0.85';
    setTimeout(() => { document.body.style.opacity = '1'; }, 200);
  }
}

/* ═══════════════════════════════════════════════
   SCROLL REVEAL
   ═══════════════════════════════════════════════ */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.reveal-up:not(.hero .reveal-up), .reveal-right:not(.hero .reveal-right), .service-card, .portfolio-item'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════════════
   COUNTER ANIMATION
   ═══════════════════════════════════════════════ */
function initCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target  = parseInt(el.dataset.count, 10);
    const dur     = 1600;
    const start   = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / dur, 1);
      // ease out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  });
}

/* ═══════════════════════════════════════════════
   PORTFOLIO FILTER
   ═══════════════════════════════════════════════ */
function initPortfolio() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items      = document.querySelectorAll('.portfolio-item');

  // Start with every project visible. The scroll-reveal observer is an
  // enhancement only; it must not leave the whole grid clipped on load.
  items.forEach(item => {
    item.classList.remove('hidden');
    item.classList.add('visible');
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      if (filter === currentFilter) return;
      currentFilter = filter;

      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show/hide items
      items.forEach((item, i) => {
        const cats = item.dataset.category || '';
        const show = filter === 'all' || cats.includes(filter);

        if (show) {
          item.classList.remove('hidden');
          // stagger reveal
          setTimeout(() => item.classList.add('visible'), i * 60);
        } else {
          item.classList.add('hidden');
          item.classList.remove('visible');
        }
      });
    });
  });

  // Open modal on portfolio card click
  document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('click', () => {
      const item  = card.closest('.portfolio-item');
      const index = parseInt(item.dataset.index, 10);
      openModal(index);
    });
  });
}

/* ═══════════════════════════════════════════════
   MODAL
   ═══════════════════════════════════════════════ */
function openModal(index) {
  const overlay = document.getElementById('modal-overlay');
  const body    = document.getElementById('modal-body');
  const project = PROJECTS[index];
  if (!project || !overlay || !body) return;

  const lang = currentLang;
  body.innerHTML = `
    <img src="${project.img}" alt="${project.name[lang]}" class="modal-img" loading="lazy" />
    <p class="modal-cat">${project.cat[lang]}</p>
    <h2 class="modal-title">${project.name[lang]}</h2>
    <p class="modal-desc">${project.desc[lang]}</p>
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:1.5rem;">
      ${project.tags.map(t => `<span style="font-size:.7rem;padding:4px 12px;border:1px solid rgba(255,255,255,.12);border-radius:100px;color:#888;letter-spacing:.08em;">${t}</span>`).join('')}
    </div>
  `;

  overlay.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  // Focus trap
  setTimeout(() => {
    document.getElementById('modal-close').focus();
  }, 50);
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.setAttribute('hidden', '');
  document.body.style.overflow = '';
}

function initModal() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');
  if (!overlay || !closeBtn) return;

  closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ═══════════════════════════════════════════════
   SKILL BARS
   ═══════════════════════════════════════════════ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const pct  = fill.dataset.pct;
        fill.style.width = pct + '%';
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
}

/* ═══════════════════════════════════════════════
   TESTIMONIALS SLIDER
   ═══════════════════════════════════════════════ */
function initTestimonials() {
  const slides   = document.querySelectorAll('.testi-slide');
  const dots     = document.querySelectorAll('.testi-dot');
  const prevBtn  = document.getElementById('testi-prev');
  const nextBtn  = document.getElementById('testi-next');
  if (!slides.length) return;

  function goTo(i) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (i + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  prevBtn.addEventListener('click', () => { clearInterval(testiTimer); goTo(currentSlide - 1); startAutoplay(); });
  nextBtn.addEventListener('click', () => { clearInterval(testiTimer); goTo(currentSlide + 1); startAutoplay(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(testiTimer);
      goTo(parseInt(dot.dataset.index, 10));
      startAutoplay();
    });
  });

  function startAutoplay() {
    testiTimer = setInterval(() => goTo(currentSlide + 1), 5000);
  }
  startAutoplay();
}

/* ═══════════════════════════════════════════════
   CONTACT FORM
   ═══════════════════════════════════════════════ */
function initContactForm() {
  const form    = document.getElementById('contact-form');
  const submit  = document.getElementById('form-submit');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const t = TRANSLATIONS[currentLang];

    // Validation
    let valid = true;

    const name    = form.querySelector('#contact-name');
    const email   = form.querySelector('#contact-email');
    const message = form.querySelector('#contact-message');

    const errName    = document.getElementById('error-name');
    const errEmail   = document.getElementById('error-email');
    const errMessage = document.getElementById('error-message');

    [errName, errEmail, errMessage].forEach(e => { if (e) e.textContent = ''; });

    if (!name.value.trim()) {
      if (errName) errName.textContent = t.form_error_name;
      name.focus();
      valid = false;
    }
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRx.test(email.value.trim())) {
      if (errEmail) errEmail.textContent = t.form_error_email;
      if (valid) email.focus();
      valid = false;
    }
    if (!message.value.trim()) {
      if (errMessage) errMessage.textContent = t.form_error_message;
      if (valid) message.focus();
      valid = false;
    }

    if (!valid) return;

    // Submit (Formspree or Netlify — configure endpoint below)
    submit.classList.add('loading');
    submit.disabled = true;

    // ── OPTION A: Formspree ──────────────────────
    // 1. Create a free account at https://formspree.io
    // 2. Create a form and get your endpoint (e.g. https://formspree.io/f/xxxxxabc)
    // 3. Replace the URL below:
    const FORM_ENDPOINT = 'https://formspree.io/f/mljnoqee';

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name:    name.value.trim(),
          email:   email.value.trim(),
          service: form.querySelector('#contact-service').value,
          message: message.value.trim(),
        })
      });

      if (res.ok) {
        form.reset();
        success.hidden = false;
        success.textContent = t.form_success;
      } else {
        throw new Error('Network error');
      }
    } catch {
      // Fallback: open mailto
      const mailBody = encodeURIComponent(
        `Name: ${name.value}\nEmail: ${email.value}\nMessage: ${message.value}`
      );
      window.location.href = `mailto:prosprmutamba@gmail.com?subject=Project Inquiry&body=${mailBody}`;
    } finally {
      submit.classList.remove('loading');
      submit.disabled = false;
    }
  });
}

/* ═══════════════════════════════════════════════
   SMOOTH SCROLL (anchor links)
   ═══════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
}

/* ═══════════════════════════════════════════════
   FOOTER YEAR
   ═══════════════════════════════════════════════ */
function initFooter() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ═══════════════════════════════════════════════
   PARALLAX (subtle, on desktop only)
   ═══════════════════════════════════════════════ */
function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.innerWidth < 768) return;

  const grid = document.querySelector('.hero-bg-grid');
  window.addEventListener('scroll', () => {
    if (!grid) return;
    const y = window.scrollY;
    grid.style.transform = `translateY(${y * 0.3}px)`;
  }, { passive: true });
}

/* ═══════════════════════════════════════════════
   SEASONAL HOLIDAY DECORATIONS
   ═══════════════════════════════════════════════ */
function initHolidayDecorations() {
  const month = new Date().getMonth();
  const day = new Date().getDate();
  const inHolidaySeason = (month === 10 && day >= 20) || month === 11 || (month === 0 && day <= 7);
  if (!inHolidaySeason) return;

  const toggle = document.getElementById('holiday-toggle');
  if (!toggle) return;
  document.body.classList.add('holiday-season');

  const icon = toggle.querySelector('[aria-hidden="true"]');
  const updateToggle = paused => {
    document.body.classList.toggle('holiday-paused', paused);
    toggle.setAttribute('aria-pressed', String(paused));
    const label = currentLang === 'fr'
      ? (paused ? 'Reprendre les animations de Noël' : 'Mettre en pause les animations de Noël')
      : (paused ? 'Resume holiday animations' : 'Pause holiday animations');
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    if (icon) icon.textContent = paused ? '▶' : 'Ⅱ';
  };

  updateToggle(false);
  toggle.addEventListener('click', () => updateToggle(!document.body.classList.contains('holiday-paused')));
}

/* ═══════════════════════════════════════════════
   INIT ALL
   ═══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initNav();
  initLang();
  initHolidayDecorations();
  initScrollReveal();
  initPortfolio();
  initModal();
  initSkillBars();
  initTestimonials();
  initContactForm();
  initSmoothScroll();
  initFooter();
  initParallax();
});
