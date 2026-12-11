const STORE_KEY = 'site-motion-pref';

export function getMotionPref() {
  try {
    return localStorage.getItem(STORE_KEY) || 'auto';
  } catch {
    return 'auto';
  }
}

export function isMotionEnabled(pref) {
  return pref === 'auto'
    ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : pref === 'on';
}

/* ==========================================================================
   Split Text Words ([data-split])
   ========================================================================== */
function prepareSplits() {
  document.querySelectorAll('[data-split]').forEach((el) => {
    if (el.dataset.splitReady === '1') return;
    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue;
        if (!text || !text.trim()) return;
        const frag = document.createDocumentFragment();
        const parts = text.split(/(\s+)/);
        for (const part of parts) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const outer = document.createElement('span');
            outer.className = 'w';
            const inner = document.createElement('span');
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
          }
        }
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        [...node.childNodes].forEach(walk);
      }
    };
    walk(el);
    el.dataset.splitReady = '1';
  });
}

/* ==========================================================================
   Quartic Counters ([data-count])
   ========================================================================== */
function formatCounter(el, val) {
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const formatted = val.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  el.textContent = `${prefix}${formatted}${suffix}`;
}

function initCounters(motionOn) {
  const els = [...document.querySelectorAll('[data-count]')];
  if (!els.length) return;

  if (!motionOn) {
    els.forEach((el) => formatCounter(el, parseFloat(el.dataset.count || '0')));
    return;
  }

  const seen = new WeakSet();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || seen.has(entry.target)) continue;
        seen.add(entry.target);
        const el = entry.target;
        const target = parseFloat(el.dataset.count || '0');
        const duration = 1600;
        const start = performance.now();

        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          formatCounter(el, target * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    },
    { threshold: 0.25 }
  );

  els.forEach((el) => io.observe(el));
}

/* ==========================================================================
   Animated Marquees ([data-marquee])
   ========================================================================== */
function initMarquees(motionOn) {
  const tracks = [...document.querySelectorAll('[data-marquee]')];
  if (!tracks.length) return () => {};

  tracks.forEach((track) => {
    if (track.dataset.cloned !== '1') {
      track.innerHTML += track.innerHTML;
      track.dataset.cloned = '1';
    }
    track.style.transform = '';
    track.style.animationDuration = '';
    track.style.animationPlayState = motionOn ? 'running' : 'paused';
    track.style.animationDirection = track.dataset.dir === 'right' ? 'reverse' : 'normal';
  });

  if (!motionOn) {
    tracks.forEach((track) => {
      track.style.animationPlayState = 'paused';
      track.style.transform = 'translate3d(0,0,0)';
    });
    return () => {};
  }

  return () => {};
}

/* ==========================================================================
   Mouse Glow ([data-glow]) & Magnetic Buttons ([data-magnet])
   ========================================================================== */
function initPointerFX() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('[data-glow]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - r.left}px`);
      card.style.setProperty('--y', `${e.clientY - r.top}px`);
    });
  });

  document.querySelectorAll('[data-magnet]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      if (document.documentElement.classList.contains('motion-off')) return;
      const r = btn.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 14;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 10;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ==========================================================================
   Header, Mobile Drawer & Horizontal Gallery
   ========================================================================== */
function initChrome() {
  const top = document.querySelector('.top');
  const syncHeader = () => {
    if (!top) return;
    top.classList.toggle('solid', window.scrollY > 40);
  };
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  const sectionLinks = [...document.querySelectorAll('.nav a[href^="#"], .mnav-links a[href^="#"]')];
  const sections = [...new Set(sectionLinks.map((link) => document.getElementById(link.hash.slice(1))).filter(Boolean))];
  const syncActiveSection = () => {
    let active = sections[0]?.id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= Math.min(window.innerHeight * 0.45, 320)) {
        active = section.id;
      }
    }
    sectionLinks.forEach((link) => {
      link.classList.toggle('is-active', link.hash === `#${active}`);
    });
  };
  syncActiveSection();
  window.addEventListener('scroll', syncActiveSection, { passive: true });
  window.addEventListener('hashchange', syncActiveSection);

  const burger = document.querySelector('.burger');
  const mnav = document.querySelector('.mnav');
  const closeBtn = document.querySelector('.mnav-close');

  const toggleMenu = (open) => {
    if (!mnav) return;
    mnav.classList.toggle('is-open', open);
    mnav.setAttribute('aria-hidden', open ? 'false' : 'true');
    burger?.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  burger?.addEventListener('click', () => toggleMenu(true));
  closeBtn?.addEventListener('click', () => toggleMenu(false));
  mnav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mnav?.classList.contains('is-open')) {
      toggleMenu(false);
      burger?.focus();
    }
  });

  // Horizontal gallery scroll-snap controls
  const track = document.querySelector('.gal-track');
  const prev = document.querySelector('[data-gal-prev]');
  const next = document.querySelector('[data-gal-next]');
  if (track && prev && next) {
    const items = [...track.querySelectorAll('.gal-item')];
    const dots = [...document.querySelectorAll('[data-gal-dot]')];
    let activeIndex = 0;
    const goToItem = (index) => {
      const item = items[index];
      if (!item) return;
      track.scrollTo({ left: item.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    };
    const updateBtns = () => {
      prev.disabled = track.scrollLeft <= 10;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 10;
      const trackLeft = track.getBoundingClientRect().left;
      activeIndex = items.reduce((closestIndex, item, index) => {
        const distance = Math.abs(item.getBoundingClientRect().left - trackLeft);
        const closestDistance = Math.abs(items[closestIndex].getBoundingClientRect().left - trackLeft);
        return distance < closestDistance ? index : closestIndex;
      }, 0);
      dots.forEach((dot, index) => {
        dot.setAttribute('aria-pressed', String(index === activeIndex));
      });
    };
    prev.addEventListener('click', () => {
      goToItem(Math.max(0, activeIndex - 1));
    });
    next.addEventListener('click', () => {
      goToItem(Math.min(items.length - 1, activeIndex + 1));
    });
    dots.forEach((dot, index) => dot.addEventListener('click', () => goToItem(index)));
    track.addEventListener('scroll', updateBtns, { passive: true });
    window.addEventListener('resize', updateBtns);
    updateBtns();
  }
}

/* ==========================================================================
   Page Curtain Transitions (.curtain)
   ========================================================================== */
function initCurtain(motionOn) {
  const curtain = document.querySelector('.curtain');
  const bars = curtain ? [...curtain.querySelectorAll('span')] : [];
  const gsap = window.gsap;

  if (curtain && bars.length && motionOn && gsap) {
    if (sessionStorage.getItem('curtain-enter') === '1') {
      sessionStorage.removeItem('curtain-enter');
      gsap.set(bars, { scaleY: 1, transformOrigin: 'bottom center' });
      gsap.to(bars, {
        scaleY: 0,
        duration: 0.45,
        stagger: 0.045,
        ease: 'power3.inOut',
      });
    }
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target === '_blank') return;

    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return;
    }

    if (!motionOn || !gsap || !bars.length) return;

    e.preventDefault();
    sessionStorage.setItem('curtain-enter', '1');
    gsap.set(bars, { scaleY: 0, transformOrigin: 'top center' });
    gsap.to(bars, {
      scaleY: 1,
      duration: 0.36,
      stagger: 0.04,
      ease: 'power3.inOut',
      onComplete: () => {
        window.location.href = href;
      },
    });
  });
}

/* ==========================================================================
   BTU & Service Simulator (#calc on planos.html)
   ========================================================================== */
function initSimulator() {
  const calc = document.getElementById('calc');
  if (!calc) return;

  const areaInput = document.getElementById('sim-area');
  const areaOut = document.getElementById('sim-area-out');
  const sunButtons = [...calc.querySelectorAll('[data-sun]')];
  const svcButtons = [...calc.querySelectorAll('[data-svc]')];

  const btuOut = document.getElementById('sim-btu');
  const pkgOut = document.getElementById('sim-pkg');
  const saveOut = document.getElementById('sim-save');
  const waBtn = document.getElementById('sim-wa');

  let sunFactor = 600; // 600 shadow, 750 moderate, 900 strong sun
  let sunLabel = 'Sombra / Pouco sol';
  let svcMode = 'instalacao'; // instalacao, higienizacao, combo

  function recommendBTU(raw) {
    if (raw <= 9500) return 9000;
    if (raw <= 12500) return 12000;
    if (raw <= 18500) return 18000;
    if (raw <= 24500) return 24000;
    if (raw <= 30500) return 30000;
    return 36000;
  }

  function update() {
    const area = parseInt(areaInput.value, 10) || 18;
    if (areaOut) areaOut.textContent = `${area} m²`;

    // Standard thermal load: area * sunFactor + 1200 (2 people + electronics)
    const rawBtu = area * sunFactor + 1200;
    const btu = recommendBTU(rawBtu);

    let pkgTitle = 'Instalação Padrão Inverter';
    let savings = 'Garantia de 12 meses + Vácuo digital';

    if (svcMode === 'higienizacao') {
      pkgTitle = 'Higienização Completa + Bactericida';
      savings = 'Até 25% menos consumo de energia';
    } else if (svcMode === 'combo') {
      pkgTitle = 'Combo Instalação + 1ª Revisão Preventiva';
      savings = 'Economia de 20% na 1ª higienização';
    }

    if (btuOut) btuOut.textContent = `${btu.toLocaleString('pt-BR')} BTUs`;
    if (pkgOut) pkgOut.textContent = pkgTitle;
    if (saveOut) saveOut.textContent = savings;

    if (waBtn) {
      const msg = encodeURIComponent(
        `Olá equipe Século XXI! Fiz a simulação no site:\n` +
        `• Ambiente: ${area} m² (${sunLabel})\n` +
        `• Capacidade estimada: ${btu.toLocaleString('pt-BR')} BTUs\n` +
        `• Serviço desejado: ${pkgTitle}\n` +
        `Gostaria de agendar uma avaliação/orçamento.`
      );
      waBtn.href = `https://wa.me/5561995850991?text=${msg}`;
    }
  }

  areaInput?.addEventListener('input', update);

  sunButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sunButtons.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      sunFactor = parseInt(btn.dataset.sun || '600', 10);
      sunLabel = btn.textContent.trim();
      update();
    });
  });

  svcButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      svcButtons.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      svcMode = btn.dataset.svc || 'instalacao';
      update();
    });
  });

  update();
}

/* ==========================================================================
   Interactive SVG Coverage Map (contato.html)
   ========================================================================== */
function initCoverageMap() {
  const pins = [...document.querySelectorAll('.map-pin[data-zone]')];
  const cards = [...document.querySelectorAll('.unit-card[data-zone]')];
  if (!pins.length || !cards.length) return;

  function activate(zone) {
    pins.forEach((p) => p.classList.toggle('is-active', p.dataset.zone === zone));
    cards.forEach((c) => c.classList.toggle('hl', c.dataset.zone === zone));
  }

  pins.forEach((pin) => {
    pin.addEventListener('click', () => activate(pin.dataset.zone));
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(pin.dataset.zone);
      }
    });
  });

  cards.forEach((card) => {
    card.addEventListener('click', () => activate(card.dataset.zone));
  });
}

function initMobileContactFloat() {
  const hero = document.querySelector('.hero');
  const contact = document.querySelector('.wa-float');

  if (!hero || !contact || !('IntersectionObserver' in window)) return;

  const hiddenZones = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) hiddenZones.add(entry.target);
      else hiddenZones.delete(entry.target);
    });
    contact.classList.toggle('is-hidden-near-content', hiddenZones.size > 0);
  });
  [hero, document.querySelector('.gal-carousel')].filter(Boolean).forEach((zone) => observer.observe(zone));
}

function initImmersiveAtmosphere() {
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<span></span>';
  document.body.appendChild(progress);
  const progressBar = progress.querySelector('span');

  const rail = document.createElement('nav');
  rail.className = 'scene-rail';
  rail.setAttribute('aria-label', 'Navegação por seções');

  const sections = [...document.querySelectorAll('main section')].filter((section) => section.id !== '');
  if (!sections.length) {
    const hero = document.querySelector('.hero');
    const allSections = [...document.querySelectorAll('main section')];
    allSections.forEach((section) => {
      if (section === hero || section.classList.contains('sec') || section.classList.contains('promo') || section.classList.contains('nums')) {
        sections.push(section);
      }
    });
  } else {
    const allSections = [...document.querySelectorAll('main section')];
    allSections.forEach((section) => {
      if (section.id && sections.indexOf(section) === -1) sections.push(section);
    });
  }

  if (window.innerWidth > 960) {
    const railSections = [...document.querySelectorAll('main section')].filter((_, index, list) => index === 0 || index === list.length - 1 || index % 2 === 0);
    railSections.slice(0, 7).forEach((section, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Ir para seção ${index + 1}`);
      button.dataset.railTarget = String(index);
      button.addEventListener('click', () => section.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      rail.appendChild(button);
    });
    document.body.appendChild(rail);
  }

  let rafId = 0;
  const update = () => {
    rafId = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const amount = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    progressBar.style.transform = `scaleX(${amount})`;

    if (rail.isConnected) {
      const railButtons = [...rail.querySelectorAll('button')];
      const railSections = railButtons.map((button) => {
        const index = Number(button.dataset.railTarget);
        return [...document.querySelectorAll('main section')].filter((_, sectionIndex, list) => sectionIndex === 0 || sectionIndex === list.length - 1 || sectionIndex % 2 === 0)[index];
      });
      let activeIndex = 0;
      railSections.forEach((section, index) => {
        if (!section) return;
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.55) activeIndex = index;
      });
      railButtons.forEach((button, index) => button.classList.toggle('is-active', index === activeIndex));
    }
  };

  const onScroll = () => {
    if (!rafId) rafId = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  const heroVisual = document.querySelector('.hero-photo');
  if (heroVisual && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const heroStage = document.querySelector('.hero-stage');
    heroStage?.addEventListener('pointermove', (event) => {
      if (document.documentElement.classList.contains('motion-off')) return;
      const rect = heroStage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroVisual.style.setProperty('--mx', `${x * 5}deg`);
      heroVisual.style.setProperty('--my', `${y * -4}deg`);
    });
    heroStage?.addEventListener('pointerleave', () => {
      heroVisual.style.setProperty('--mx', '0deg');
      heroVisual.style.setProperty('--my', '0deg');
    });
  }

  update();
}

/* ==========================================================================
   Bootstrap & Motion Preference Controller
   ========================================================================== */
export function bootstrap() {
  prepareSplits();
  initChrome();
  initMobileContactFloat();
  initPointerFX();
  initSimulator();
  initCoverageMap();
  initImmersiveAtmosphere();

  let sceneCtrl;
  let sceneMotionEnabled = !document.documentElement.classList.contains('motion-off');
  import('./scene.js').then(({ initScene }) => {
    sceneCtrl = initScene();
    sceneCtrl?.setAnimate(sceneMotionEnabled);
  });

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  let lenis = null;
  let lenisTicker = null;
  let gsapCtx = null;
  let stopMarquee = () => {};

  function applyMotion(pref) {
    try {
      localStorage.setItem(STORE_KEY, pref);
    } catch {}

    const enabled = isMotionEnabled(pref);
    sceneMotionEnabled = enabled;
    document.documentElement.classList.toggle('motion-off', !enabled);

    // Update UI buttons
    document.querySelectorAll('.motion-switch button[data-motion]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.motion === pref);
      btn.setAttribute('aria-pressed', btn.dataset.motion === pref ? 'true' : 'false');
    });

    // Clean up previous motion engines
    stopMarquee();
    if (gsapCtx) {
      gsapCtx.revert();
      gsapCtx = null;
    }
    if (lenisTicker) {
      gsap?.ticker.remove(lenisTicker);
      lenisTicker = null;
    }
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
    gsap?.ticker.lagSmoothing(500, 33);

    sceneCtrl?.setAnimate(enabled);
    initCounters(enabled);
    stopMarquee = initMarquees(enabled);

    if (enabled && gsap) {
      const useMobileMotion = window.matchMedia('(max-width: 900px)').matches;
      const canUseLenis = window.innerWidth > 900
        && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (window.Lenis && canUseLenis) {
        lenis = new window.Lenis({
          lerp: 0.1,
          prevent: (n) => n.closest?.('[role="dialog"]') != null,
        });
        if (ScrollTrigger) {
          lenis.on('scroll', ScrollTrigger.update);
        }
        lenisTicker = (t) => lenis?.raf(t * 1000);
        gsap.ticker.add(lenisTicker);
        gsap.ticker.lagSmoothing(0);
      }

      gsapCtx = gsap.context(() => {
        if (document.querySelector('.hero')) {
          gsap.from('.hero-copy > *', {
            y: 24,
            opacity: 0,
            duration: 0.78,
            stagger: 0.09,
            ease: 'power3.out',
          });
          gsap.from('.hero-visual', {
            x: 38,
            opacity: 0,
            scale: 0.96,
            duration: 1.05,
            delay: 0.18,
            ease: 'expo.out',
          });
          gsap.from('.proof-item', {
            y: 14,
            opacity: 0,
            duration: 0.55,
            delay: 0.72,
            stagger: 0.08,
            ease: 'power2.out',
          });
        }

        if (document.querySelector('.sub-hero')) {
          gsap.from('.sub-hero .crumb, .sub-hero h1, .sub-hero p', {
            y: 22,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
          });
        }

        document.querySelectorAll('[data-split]').forEach((el, idx) => {
          const words = el.querySelectorAll('.w > span');
          if (!words.length) return;
          gsap.from(words, {
            yPercent: 110,
            skewY: 4,
            duration: useMobileMotion ? 0.5 : 0.95,
            ease: 'expo.out',
            stagger: useMobileMotion ? 0.02 : 0.045,
            clearProps: 'transform',
            scrollTrigger: idx === 0 || !ScrollTrigger
              ? undefined
              : {
                  trigger: el,
                  start: useMobileMotion ? 'top bottom' : 'top 88%',
                  once: true,
                  fastScrollEnd: true,
                },
          });
        });

        const revealGroups = [
          '.head',
          '.grid-3 .card',
          '.bento-card',
          '.svc-card',
          '.gal-item',
          '.faq',
          '.sim',
          '.split-media',
          '.split > div:last-child',
          '.cta',
          '.promo-grid',
        ];

        revealGroups.forEach((selector) => {
          gsap.utils.toArray(selector).forEach((el) => {
            gsap.from(el, {
              y: useMobileMotion ? 18 : 34,
              opacity: 0,
              scale: useMobileMotion ? 1 : 0.985,
              duration: useMobileMotion ? 0.48 : 0.82,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: useMobileMotion ? 'top bottom' : 'top 91%',
                once: true,
                fastScrollEnd: true,
              },
            });
          });
        });
      });
    }
  }

  const initialPref = getMotionPref();
  initCurtain(isMotionEnabled(initialPref));
  applyMotion(initialPref);

  document.querySelectorAll('.motion-switch button[data-motion]').forEach((btn) => {
    btn.addEventListener('click', () => applyMotion(btn.dataset.motion));
  });
}

