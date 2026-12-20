/**
* Template Name: iPortfolio
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    const header = document.querySelector('#header');
    if (!header || !headerToggleBtn) return;
    header.classList.toggle('header-show');
    const icon = headerToggleBtn.querySelector('i') || headerToggleBtn;
    icon.classList.toggle('bi-list');
    icon.classList.toggle('bi-x');
  }
  if (headerToggleBtn) {
    headerToggleBtn.addEventListener('click', headerToggle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Scroll progress bar
   */
  const scrollProgress = document.querySelector('#scroll-progress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTopVal = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTopVal / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('load', updateScrollProgress);

  /**
   * 3D Tilt effect on [data-tilt-3d] cards
   */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (!prefersReducedMotion && !isTouchDevice) {
    document.querySelectorAll('[data-tilt-3d]').forEach(card => {
      const maxTilt = 10;
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  }

  /**
   * 3D Hero Canvas: Rotating 3D Icosahedron & Depth Particle Field
   */
  const heroCanvas = document.getElementById('hero-3d-canvas');
  if (heroCanvas && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    function resizeCanvas() {
      const heroEl = heroCanvas.parentElement;
      width = heroCanvas.width = heroEl ? heroEl.clientWidth : window.innerWidth;
      height = heroCanvas.height = heroEl ? heroEl.clientHeight : window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    window.addEventListener('mousemove', (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    // Icosahedron vertices & edges
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1,  phi, 0], [ 1,  phi, 0], [-1, -phi, 0], [ 1, -phi, 0],
      [ 0, -1,  phi], [ 0,  1,  phi], [ 0, -1, -phi], [ 0,  1, -phi],
      [ phi, 0, -1], [ phi, 0,  1], [-phi, 0, -1], [-phi, 0,  1]
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: x / len, y: y / len, z: z / len };
    });

    const edges = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const d = Math.hypot(
          rawVerts[i].x - rawVerts[j].x,
          rawVerts[i].y - rawVerts[j].y,
          rawVerts[i].z - rawVerts[j].z
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Inner counter-rotating Octahedron
    const octVerts = [
      { x: 0, y: 0.55, z: 0 }, { x: 0, y: -0.55, z: 0 },
      { x: 0.55, y: 0, z: 0 }, { x: -0.55, y: 0, z: 0 },
      { x: 0, y: 0, z: 0.55 }, { x: 0, y: 0, z: -0.55 }
    ];
    const octEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2]
    ];

    // 3D floating particles
    const particleCount = 65;
    const particles = Array.from({ length: particleCount }, () => ({
      x: (Math.random() - 0.5) * 2.4,
      y: (Math.random() - 0.5) * 1.8,
      z: Math.random() * 2 + 0.4,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.0015,
      vy: (Math.random() - 0.5) * 0.0015
    }));

    function rotate3D(v, ax, ay, az) {
      // Rotate X
      let y1 = v.y * Math.cos(ax) - v.z * Math.sin(ax);
      let z1 = v.y * Math.sin(ax) + v.z * Math.cos(ax);
      // Rotate Y
      let x2 = v.x * Math.cos(ay) + z1 * Math.sin(ay);
      let z2 = -v.x * Math.sin(ay) + z1 * Math.cos(ay);
      // Rotate Z
      let x3 = x2 * Math.cos(az) - y1 * Math.sin(az);
      let y3 = x2 * Math.sin(az) + y1 * Math.cos(az);
      return { x: x3, y: y3, z: z2 };
    }

    let angle = 0;
    function render3D() {
      ctx.clearRect(0, 0, width, height);
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;
      angle += 0.006;

      // Render 3D depth particles
      const fov = 550;
      const projectedParticles = [];
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x > 1.3) p.x = -1.3;
        if (p.x < -1.3) p.x = 1.3;
        if (p.y > 1.0) p.y = -1.0;
        if (p.y < -1.0) p.y = 1.0;

        const scale = fov / (fov + p.z * 280);
        const px = width * 0.5 + (p.x * width * 0.5 - mouseX * 45) * scale;
        const py = height * 0.5 + (p.y * height * 0.5 - mouseY * 45) * scale;
        projectedParticles.push({ px, py, scale, r: p.r });

        ctx.beginPath();
        ctx.arc(px, py, p.r * scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${0.25 + scale * 0.45})`;
        ctx.fill();
      }

      // Connect nearby particles
      for (let i = 0; i < projectedParticles.length; i++) {
        for (let j = i + 1; j < projectedParticles.length; j++) {
          const dx = projectedParticles[i].px - projectedParticles[j].px;
          const dy = projectedParticles[i].py - projectedParticles[j].py;
          const dist = Math.hypot(dx, dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(projectedParticles[i].px, projectedParticles[i].py);
            ctx.lineTo(projectedParticles[j].px, projectedParticles[j].py);
            ctx.strokeStyle = `rgba(20, 157, 221, ${(1 - dist / 110) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Render 3D rotating Icosahedron
      const radius = Math.min(width, height) * (width > 768 ? 0.22 : 0.28);
      const centerX = width > 992 ? width * 0.74 : width * 0.5;
      const centerY = width > 992 ? height * 0.5 : height * 0.28;
      const ax = angle * 0.7 + mouseY * 0.45;
      const ay = angle + mouseX * 0.55;
      const az = angle * 0.3;

      const projVerts = rawVerts.map(v => {
        const rv = rotate3D(v, ax, ay, az);
        const perspective = 3.2 / (3.2 - rv.z);
        return {
          x: centerX + rv.x * radius * perspective,
          y: centerY + rv.y * radius * perspective,
          z: rv.z
        };
      });

      // Draw wireframe edges
      for (const [i, j] of edges) {
        const v1 = projVerts[i];
        const v2 = projVerts[j];
        const depthAlpha = 0.22 + ((v1.z + v2.z + 2) / 4) * 0.48;
        ctx.beginPath();
        ctx.moveTo(v1.x, v1.y);
        ctx.lineTo(v2.x, v2.y);
        ctx.strokeStyle = `rgba(56, 189, 248, ${depthAlpha.toFixed(2)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Draw glowing vertices
      for (const v of projVerts) {
        const depthAlpha = 0.35 + ((v.z + 1) / 2) * 0.65;
        ctx.beginPath();
        ctx.arc(v.x, v.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(165, 180, 252, ${depthAlpha.toFixed(2)})`;
        ctx.fill();
      }

      // Draw counter-rotating inner Octahedron
      const projOct = octVerts.map(v => {
        const rv = rotate3D(v, -ax * 1.4, -ay * 1.2, az * 1.5);
        const perspective = 3.2 / (3.2 - rv.z);
        return {
          x: centerX + rv.x * radius * perspective,
          y: centerY + rv.y * radius * perspective,
          z: rv.z
        };
      });

      for (const [i, j] of octEdges) {
        const v1 = projOct[i];
        const v2 = projOct[j];
        ctx.beginPath();
        ctx.moveTo(v1.x, v1.y);
        ctx.lineTo(v2.x, v2.y);
        ctx.strokeStyle = 'rgba(165, 180, 252, 0.52)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      requestAnimationFrame(render3D);
    }

    render3D();
  }

  /**
   * Custom Animated Cursor, Particle Trail & Magnetic Interactions
   */
  const cursorGlow = document.getElementById('cursor-glow');
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  const cursorLabel = cursorRing ? cursorRing.querySelector('.cursor-label') : null;
  const trailCanvas = document.getElementById('cursor-trail-canvas');

  if (!isTouchDevice && !prefersReducedMotion && cursorDot && cursorRing) {
    document.body.classList.add('custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;
    let isVisible = false;

    // Particle trail canvas setup
    let tCtx = null;
    const trailParticles = [];
    const sparkColors = ['#6366f1', '#818cf8', '#a5b4fc', '#e0e7ff'];

    if (trailCanvas) {
      tCtx = trailCanvas.getContext('2d');
      const resizeTrail = () => {
        trailCanvas.width = window.innerWidth;
        trailCanvas.height = window.innerHeight;
      };
      resizeTrail();
      window.addEventListener('resize', resizeTrail);
    }

    function spawnParticles(x, y, count, speedScale = 1, sizeScale = 1) {
      if (!tCtx) return;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (Math.random() * 1.6 + 0.4) * speedScale;
        trailParticles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: Math.random() * 0.025 + 0.022,
          size: (Math.random() * 2.4 + 1.2) * sizeScale,
          color: sparkColors[Math.floor(Math.random() * sparkColors.length)]
        });
      }
      if (trailParticles.length > 90) {
        trailParticles.splice(0, trailParticles.length - 90);
      }
    }

    let lastSpawnX = mouseX;
    let lastSpawnY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;

      if (!isVisible) {
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
        if (cursorGlow) cursorGlow.style.opacity = '1';
        isVisible = true;
      }

      const dist = Math.hypot(mouseX - lastSpawnX, mouseY - lastSpawnY);
      if (dist > 8) {
        spawnParticles(mouseX, mouseY, 2, 0.7, 0.9);
        lastSpawnX = mouseX;
        lastSpawnY = mouseY;
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
      if (cursorGlow) cursorGlow.style.opacity = '0';
      isVisible = false;
    });

    window.addEventListener('mousedown', (e) => {
      cursorRing.classList.add('is-clicking');
      cursorDot.classList.add('is-clicking');
      spawnParticles(e.clientX, e.clientY, 14, 2.6, 1.3);
    });

    window.addEventListener('mouseup', () => {
      cursorRing.classList.remove('is-clicking');
      cursorDot.classList.remove('is-clicking');
    });

    // Contextual hover states
    const interactiveSelectors = 'a, button, .btn-3d-primary, .btn-3d-ghost, .project-btn, .scroll-top, .header-toggle';
    const cardSelectors = '.project-card-3d, .about-img-3d-wrap';
    const chipSelectors = '.tech-chip, .about-info-card, .social-links a, .resume-item';
    const inputSelectors = 'input, textarea';

    document.addEventListener('mouseover', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      if (target.closest(inputSelectors)) {
        cursorRing.classList.add('is-text');
        cursorRing.classList.remove('is-hover', 'is-card');
        if (cursorLabel) cursorLabel.textContent = '';
      } else if (target.closest(cardSelectors) && !target.closest('a, button')) {
        cursorRing.classList.add('is-card');
        cursorRing.classList.remove('is-hover', 'is-text');
        if (cursorLabel) cursorLabel.textContent = target.closest('.project-card-3d') ? 'VIEW' : '3D';
      } else if (target.closest(interactiveSelectors) || target.closest(chipSelectors)) {
        cursorRing.classList.add('is-hover');
        cursorRing.classList.remove('is-card', 'is-text');
        if (cursorLabel) cursorLabel.textContent = '';
      }
    });

    document.addEventListener('mouseout', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest(`${interactiveSelectors}, ${cardSelectors}, ${chipSelectors}, ${inputSelectors}`)) {
        cursorRing.classList.remove('is-hover', 'is-card', 'is-text');
        if (cursorLabel) cursorLabel.textContent = '';
      }
    });

    function animateCursorLoop() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;

      if (cursorGlow) {
        glowX += (mouseX - glowX) * 0.1;
        glowY += (mouseY - glowY) * 0.1;
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
      }

      if (tCtx) {
        tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
        for (let i = trailParticles.length - 1; i >= 0; i--) {
          const p = trailParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.life -= p.decay;

          if (p.life <= 0) {
            trailParticles.splice(i, 1);
            continue;
          }

          tCtx.save();
          tCtx.globalAlpha = p.life * 0.85;
          tCtx.fillStyle = p.color;
          tCtx.shadowColor = p.color;
          tCtx.shadowBlur = 8;
          tCtx.beginPath();
          tCtx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          tCtx.fill();
          tCtx.restore();
        }
      }

      requestAnimationFrame(animateCursorLoop);
    }
    animateCursorLoop();
  }

  if (!prefersReducedMotion) {
    document.querySelectorAll('.btn-3d-primary, .btn-3d-ghost, .project-btn, .social-links a').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 3).toFixed(1)}px) scale(1.04)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });

    // Subtle mouse parallax for hero orbs
    const heroOrbs = document.querySelectorAll('.hero-orb');
    if (heroOrbs.length) {
      window.addEventListener('mousemove', (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        heroOrbs.forEach((orb, idx) => {
          const factor = idx === 0 ? 28 : -22;
          orb.style.transform = `translate3d(${(nx * factor).toFixed(1)}px, ${(ny * factor).toFixed(1)}px, 0)`;
        });
      }, { passive: true });
    }
  }

  /**
   * About Me Interactive Story Tabs
   */
  const storyTabs = document.querySelectorAll('.story-tab');
  const storyPanels = document.querySelectorAll('.story-panel');
  if (storyTabs.length && storyPanels.length) {
    storyTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = `story-${tab.dataset.story}`;
        storyTabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        storyPanels.forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        const nextPanel = document.getElementById(targetId);
        if (nextPanel) nextPanel.classList.add('active');
      });
    });
  }

  /**
   * Animated Stat Counters on Scroll
   */
  const counterEls = document.querySelectorAll('.counter-num[data-target]');
  if (counterEls.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        if (isNaN(target)) return;
        obs.unobserve(el);

        if (prefersReducedMotion) {
          el.textContent = target;
          return;
        }

        const duration = 900;
        const startTime = performance.now();
        function tick(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target);
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });

    counterEls.forEach(el => counterObserver.observe(el));
  }

})();