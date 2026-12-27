/* ==========================================================================
   FARHAN — Portfolio Interactive Logic (Vanilla JS)
   ========================================================================== */

(function () {
  'use strict';

  /* Editable profile configuration — update links here when ready */
  const PORTFOLIO_CONFIG = {
    name: 'Farhan',
    email: 'farhansolanki562@gmail.com',
    phone: '+917359842157',
    phoneDisplay: '7359842157',
    instagramHandle: '@fs_farhan___07',
    instagramUrl: 'https://www.instagram.com/fs_farhan___07?gwpx=MTZuNjR5cWpqdXRmbQ==',
    youtubeUrl: 'https://youtube.com',
    hostedCvEnabled: false, // Set to true after placing assets/Farhan-CV.pdf on the server
    hostedCvPath: 'assets/Farhan-CV.pdf'
  };

  /* Project showcase data */
  const PROJECTS = [
    {
      title: 'ZAYO MUSIC',
      category: 'Music Branding',
      image: 'assets/projects/zayo-music.jpg',
      description: 'Complete visual identity concept for an independent music label featuring bold black-and-crimson waveform geometry, vinyl packaging presentation, and cohesive digital release branding.'
    },
    {
      title: 'SOZ NAGAR MUSIC',
      category: 'YouTube Music Branding',
      image: 'assets/projects/soz-nagar-music.jpg',
      description: 'Atmospheric YouTube music channel branding crafted around dark studio contrast, glowing red acoustic pulse rings, and crisp typographic focus designed for instant viewer recognition.'
    },
    {
      title: 'M & Y',
      category: 'Personalized Printing & Gifting Brand',
      image: 'assets/projects/m-and-y-gifting.jpg',
      description: 'Clean brand identity mockup for a custom printing and gifting studio, showcasing minimalist monogram styling across gift boxes, stationery, and personalized ceramic merchandise.'
    },
    {
      title: 'MAHAKAALI MENSWEAR',
      category: 'Promotional Poster Design',
      image: 'assets/projects/mahakaali-menswear.jpg',
      description: 'Editorial menswear promotional poster layout combining crisp monochrome fashion framing, structured grid balance, and a vibrant diagonal red accent bar for high-impact visibility.'
    },
    {
      title: 'Indian Superhero Cinematic Poster',
      category: 'Cinematic Poster Design',
      image: 'assets/projects/indian-superhero.jpg',
      description: 'Dramatic concept poster blending heritage architecture silhouettes with fiery crimson storm skies, volumetric atmosphere, and blockbuster visual storytelling.'
    },
    {
      title: 'Free Fire Gaming Posters',
      category: 'Gaming Poster Design',
      image: 'assets/projects/free-fire-gaming.jpg',
      description: 'High-energy esports tournament poster composition featuring sharp diagonal shards, dramatic red rim lighting, smoke effects, and strong focal composition tailored for mobile gamers.'
    },
    {
      title: 'YouTube Music Thumbnails',
      category: 'YouTube Content Creation',
      image: 'assets/projects/youtube-thumbnails.jpg',
      description: 'Series of bold, readable YouTube music thumbnail concepts crafted to stop the scroll using cohesive studio photography, strong typography, and vibrant red visual hooks.'
    },
    {
      title: 'Creative AI Image Compositions',
      category: 'AI Image Creation',
      image: 'assets/projects/ai-compositions.jpg',
      description: 'Surreal editorial image composition exploring minimalist architecture, cosmic portals, sculptural red spheres, and dramatic atmospheric lighting guided by structured prompt writing.'
    }
  ];

  /* Storage keys */
  const THEME_KEY = 'farhan-theme';
  const CV_KEY = 'farhan-cv-data';
  const PROJECT_IMG_PREFIX = 'farhan-proj-img-';

  /* DOM Helpers */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Toast Notifications ---------- */
  let toastTimer = null;
  function showToast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  /* ---------- Apply Config Social Links & Year ---------- */
  function initConfig() {
    const yearEl = $('#footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const mailtoHref = `mailto:${PORTFOLIO_CONFIG.email}?subject=${encodeURIComponent('Portfolio Inquiry for Farhan')}`;
    const telHref = `tel:${PORTFOLIO_CONFIG.phone}`;

    function copyQuietly(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
    }

    $$('[data-social="instagram"]').forEach((a) => {
      a.setAttribute('href', PORTFOLIO_CONFIG.instagramUrl);
    });
    $$('[data-social="youtube"]').forEach((a) => {
      a.setAttribute('href', PORTFOLIO_CONFIG.youtubeUrl);
    });
    $$('[data-contact="email"]').forEach((a) => {
      a.setAttribute('href', mailtoHref);
      a.addEventListener('click', () => {
        copyQuietly(PORTFOLIO_CONFIG.email);
        showToast(`Opening email app… (${PORTFOLIO_CONFIG.email} copied)`);
      });
    });
    $$('[data-contact="phone"]').forEach((a) => {
      a.setAttribute('href', telHref);
      a.addEventListener('click', () => {
        copyQuietly(PORTFOLIO_CONFIG.phoneDisplay);
        showToast(`Opening call dialer for +91 ${PORTFOLIO_CONFIG.phoneDisplay}…`);
      });
    });
  }

  /* ---------- Dark / Light Mode ---------- */
  function initTheme() {
    const btn = $('#theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
      showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
    });
  }

  /* ---------- Sticky Header & ScrollSpy ---------- */
  function initNavigation() {
    const header = $('#site-header');
    const navLinks = $$('.nav-link');
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('data-section');
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    function onScroll() {
      if (header) {
        header.classList.toggle('scrolled', window.scrollY > 18);
      }
      const ordered = sections.slice().sort((a, b) => a.offsetTop - b.offsetTop);
      const scrollPos = window.scrollY + 160;
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      let currentId = ordered[0]?.id || 'home';
      if (nearBottom && ordered.length) {
        currentId = ordered[ordered.length - 1].id;
      } else {
        for (const sec of ordered) {
          if (sec.offsetTop <= scrollPos) {
            currentId = sec.id;
          }
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === currentId);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* Mobile Drawer */
    const menuBtn = $('#mobile-menu-btn');
    const closeBtn = $('#mobile-close-btn');
    const drawer = $('#mobile-drawer');
    const backdrop = $('#mobile-backdrop');

    function setDrawer(open) {
      if (!drawer || !backdrop || !menuBtn) return;
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      backdrop.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (menuBtn) menuBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));
    $$('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
    $('#mobile-cv-btn')?.addEventListener('click', () => {
      setDrawer(false);
      handleCvButtonClick();
    });
  }

  /* ---------- Scroll Reveal & Skill Bar Animation ---------- */
  function initReveals() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => observer.observe(el));
  }

  /* ---------- Modal Manager ---------- */
  let lastFocusedEl = null;

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const focusTarget = modal.querySelector('.modal-close');
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    const stillOpen = $$('.modal.open').length > 0;
    if (!stillOpen) document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus({ preventScroll: true });
    }
  }

  function initModals() {
    $$('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.getAttribute('data-close-modal')));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $$('.modal.open').forEach((m) => closeModal(m.id));
      }
      if ($('#project-modal')?.classList.contains('open')) {
        if (e.key === 'ArrowRight') showProject((activeProjectIndex + 1) % PROJECTS.length);
        if (e.key === 'ArrowLeft') showProject((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
      }
    });
  }

  /* ---------- Project Filtering & Lightbox ---------- */
  let activeProjectIndex = 0;

  function getProjectImageSrc(index) {
    try {
      const custom = localStorage.getItem(PROJECT_IMG_PREFIX + index);
      if (custom) return custom;
    } catch (e) {}
    return PROJECTS[index].image;
  }

  function syncCardThumbnail(index) {
    const card = $(`.project-card[data-index="${index}"] img`);
    if (card) card.src = getProjectImageSrc(index);
  }

  function showProject(index) {
    activeProjectIndex = index;
    const p = PROJECTS[index];
    const customExists = (() => {
      try {
        return Boolean(localStorage.getItem(PROJECT_IMG_PREFIX + index));
      } catch (e) {
        return false;
      }
    })();

    const imgEl = $('#pm-image');
    const catEl = $('#pm-cat');
    const titleEl = $('#pm-title');
    const descEl = $('#pm-desc');
    const counterEl = $('#pm-counter');
    const resetBtn = $('#pm-reset-img');

    if (imgEl) {
      imgEl.src = getProjectImageSrc(index);
      imgEl.alt = `${p.title} — ${p.category}`;
    }
    if (catEl) catEl.textContent = p.category;
    if (titleEl) titleEl.textContent = p.title;
    if (descEl) descEl.textContent = p.description;
    if (counterEl) {
      counterEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
    }
    if (resetBtn) resetBtn.hidden = !customExists;
  }

  function initProjects() {
    // Load any user-replaced custom thumbnails stored locally
    PROJECTS.forEach((_, idx) => syncCardThumbnail(idx));

    // Category filter tabs
    const filterBtns = $$('.filter-btn');
    const cards = $$('.project-card');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        cards.forEach((card) => {
          const cats = (card.getAttribute('data-category') || '').split(/\s+/);
          const show = filter === 'all' || cats.includes(filter);
          card.classList.toggle('filtered-out', !show);
        });
      });
    });

    // Open lightbox when clicking card or View Project button
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-index'));
        showProject(idx);
        openModal('project-modal');
      });
    });

    $$('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = Number(btn.getAttribute('data-open-project'));
        showProject(idx);
        openModal('project-modal');
      });
    });

    // Prev / Next lightbox controls
    $('#pm-prev')?.addEventListener('click', () => {
      showProject((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
    });
    $('#pm-next')?.addEventListener('click', () => {
      showProject((activeProjectIndex + 1) % PROJECTS.length);
    });

    // Replace image local preview
    $('#pm-image-input')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showToast('Please select a valid image file.');
        return;
      }
      if (file.size > 3 * 1024 * 1024) {
        showToast('Image too large (max 3 MB for local preview).');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          localStorage.setItem(PROJECT_IMG_PREFIX + activeProjectIndex, String(reader.result));
        } catch (err) {
          showToast('Browser storage full — image previewed for this session only.');
        }
        const imgEl = $('#pm-image');
        if (imgEl) imgEl.src = String(reader.result);
        const cardImg = $(`.project-card[data-index="${activeProjectIndex}"] img`);
        if (cardImg) cardImg.src = String(reader.result);
        const resetBtn = $('#pm-reset-img');
        if (resetBtn) resetBtn.hidden = false;
        showToast('Project thumbnail updated.');
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });

    // Reset image to default artwork
    $('#pm-reset-img')?.addEventListener('click', () => {
      try {
        localStorage.removeItem(PROJECT_IMG_PREFIX + activeProjectIndex);
      } catch (e) {}
      syncCardThumbnail(activeProjectIndex);
      showProject(activeProjectIndex);
      showToast('Restored default project artwork.');
    });

    // Jump from lightbox to Contact Modal
    $('#pm-inquire-btn')?.addEventListener('click', () => {
      const projTitle = PROJECTS[activeProjectIndex].title;
      closeModal('project-modal');
      openModal('contact-modal');
      const msg = $('#cf-message');
      if (msg && !msg.value.trim()) {
        msg.value = `Hi Farhan, I'd love to discuss a creative project inspired by "${projTitle}".`;
      }
    });
  }

  /* ---------- Contact Form Modal ---------- */
  function initContact() {
    $('#open-contact-btn')?.addEventListener('click', () => openModal('contact-modal'));

    const form = $('#contact-form');
    const errorEl = $('#cf-error');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#cf-name').value.trim();
      const email = $('#cf-email').value.trim();
      const projectType = $('#cf-project').value;
      const message = $('#cf-message').value.trim();

      if (!name || !email || !message) {
        if (errorEl) {
          errorEl.textContent = 'Please fill in your name, email address, and project details.';
          errorEl.hidden = false;
        }
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (errorEl) {
          errorEl.textContent = 'Please enter a valid email address.';
          errorEl.hidden = false;
        }
        return;
      }
      if (errorEl) errorEl.hidden = true;

      if (PORTFOLIO_CONFIG.email) {
        const subject = encodeURIComponent(`Portfolio Inquiry: ${projectType} — ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\n${message}`);
        window.location.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
        showToast('Opening your email app with the drafted message.');
      } else {
        showToast(`Thanks, ${name}! Message prepared — add your email in js/main.js to receive direct inquiries.`);
      }
      form.reset();
      closeModal('contact-modal');
    });
  }

  /* ---------- CV Upload & Download Flow ---------- */
  function getStoredCv() {
    try {
      const raw = localStorage.getItem(CV_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function triggerDownload(url, filename) {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function refreshCvModalUI() {
    const stored = getStoredCv();
    const statusText = $('#cv-status-text');
    const readyActions = $('#cv-ready-actions');
    if (stored && stored.dataUrl) {
      if (statusText) statusText.textContent = `Uploaded CV ready to download: ${stored.name}`;
      if (readyActions) readyActions.hidden = false;
    } else {
      if (statusText) {
        statusText.textContent = 'No CV file is uploaded yet. Upload your PDF or DOCX resume below to enable instant one-click downloads in this browser.';
      }
      if (readyActions) readyActions.hidden = true;
    }
  }

  async function handleCvButtonClick() {
    // 1. Check for locally uploaded CV first
    const stored = getStoredCv();
    if (stored && stored.dataUrl) {
      triggerDownload(stored.dataUrl, stored.name || 'Farhan-CV.pdf');
      showToast(`Downloading ${stored.name}...`);
      return;
    }

    // 2. Check if a permanent hosted CV is enabled at assets/Farhan-CV.pdf
    if (PORTFOLIO_CONFIG.hostedCvEnabled) {
      try {
        const res = await fetch(PORTFOLIO_CONFIG.hostedCvPath, { method: 'HEAD' });
        if (res.ok) {
          triggerDownload(PORTFOLIO_CONFIG.hostedCvPath, 'Farhan-CV.pdf');
          showToast('Downloading Farhan-CV.pdf...');
          return;
        }
      } catch (e) {}
    }

    // 3. Otherwise open friendly upload/download modal
    refreshCvModalUI();
    openModal('cv-modal');
  }

  function saveCvFile(file) {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      showToast('CV file must be under 3 MB for local browser storage.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        localStorage.setItem(
          CV_KEY,
          JSON.stringify({ name: file.name, dataUrl: String(reader.result) })
        );
        refreshCvModalUI();
        showToast(`CV uploaded! Ready to download: ${file.name}`);
      } catch (err) {
        showToast('Could not save CV to browser storage (size limit reached).');
      }
    };
    reader.readAsDataURL(file);
  }

  function initCv() {
    $('#nav-cv-btn')?.addEventListener('click', handleCvButtonClick);
    $('#about-cv-btn')?.addEventListener('click', handleCvButtonClick);

    const input = $('#cv-file-input');
    const dropzone = $('#cv-dropzone');

    input?.addEventListener('change', (e) => {
      saveCvFile(e.target.files?.[0]);
      e.target.value = '';
    });

    if (dropzone) {
      ['dragenter', 'dragover'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.add('dragover');
        });
      });
      ['dragleave', 'drop'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
        });
      });
      dropzone.addEventListener('drop', (e) => {
        saveCvFile(e.dataTransfer?.files?.[0]);
      });
    }

    $('#cv-download-now-btn')?.addEventListener('click', () => {
      const stored = getStoredCv();
      if (stored && stored.dataUrl) {
        triggerDownload(stored.dataUrl, stored.name || 'Farhan-CV.pdf');
        showToast(`Downloading ${stored.name}...`);
      }
    });

    $('#cv-remove-btn')?.addEventListener('click', () => {
      try {
        localStorage.removeItem(CV_KEY);
      } catch (e) {}
      refreshCvModalUI();
      showToast('Uploaded CV removed.');
    });
  }

  /* ---------- Initialize ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initConfig();
    initTheme();
    initNavigation();
    initReveals();
    initModals();
    initProjects();
    initContact();
    initCv();
  });
})();
