(() => {
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onReady = (fn) => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  };

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  const smoothScrollInit = () => {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });

        const nav = document.querySelector('.navbar-collapse');
        if (nav && nav.classList.contains('show')) {
          const toggler = document.querySelector('.navbar-toggler');
          if (toggler) toggler.click();
        }
      });
    });
  };

  const glowButtonsInit = () => {
    const btns = document.querySelectorAll('.btn-glow');
    btns.forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        btn.style.setProperty('--glow-x', `${clamp(x, 0, 100)}%`);
        btn.style.setProperty('--glow-y', `${clamp(y, 0, 100)}%`);
      });
    });
  };

  const countersInit = () => {
    const nums = document.querySelectorAll('[data-counter]');
    if (!nums.length) return;

    const animate = (el) => {
      const to = Number(el.getAttribute('data-counter'));
      if (!Number.isFinite(to)) return;

      const duration = prefersReducedMotion ? 1 : 900;
      const start = performance.now();

      const step = (t) => {
        const p = clamp((t - start) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.floor(eased * to));
        if (p < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    };

    const seen = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (seen.has(el)) return;
          seen.add(el);
          animate(el);
        });
      },
      { threshold: 0.35 }
    );

    nums.forEach((n) => io.observe(n));
  };

  const skillsInit = () => {
    const skills = document.querySelectorAll('.skill');
    if (!skills.length) return;

    const fillSkill = (skill) => {
      const pct = Number(skill.getAttribute('data-skill'));
      const fill = skill.querySelector('.skill-fill');
      if (!fill || !Number.isFinite(pct)) return;
      fill.style.width = `${clamp(pct, 0, 100)}%`;
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          fillSkill(entry.target);
        });
      },
      { threshold: 0.35 }
    );

    skills.forEach((s) => io.observe(s));
  };

  const faqInit = () => {
    const accordion = document.getElementById('faqAccordion');
    if (!accordion) return;

    accordion.addEventListener('shown.bs.collapse', (e) => {
      const item = e.target.closest('.accordion-item');
      if (item) item.classList.add('is-open');
    });

    accordion.addEventListener('hidden.bs.collapse', (e) => {
      const item = e.target.closest('.accordion-item');
      if (item) item.classList.remove('is-open');
    });
  };

  const testimonialsInit = () => {
    const tText = document.getElementById('tText');
    const tName = document.getElementById('tName');
    const tRole = document.getElementById('tRole');
    const tDots = document.getElementById('tDots');
    const card = document.getElementById('testimonialCard');
    if (!tText || !tName || !tRole || !tDots || !card) return;

    const data = [
      {
        text: 'Fast delivery, premium UI, and clean engineering. The neon theme looks incredible and loads lightning-fast.',
        name: 'Mina Carter',
        role: 'Product Manager'
      },
      {
        text: 'Great communication and strong architecture. We shipped the MVP in weeks and scaled it without rewrites.',
        name: 'Omar Ali',
        role: 'Founder, SaaS Studio'
      },
      {
        text: 'Polished visuals + pragmatic implementation. The dashboard is smooth, accessible, and easy to maintain.',
        name: 'Priya N.',
        role: 'Design Lead'
      }
    ];

    let idx = 0;
    let timer = null;

    const renderDots = () => {
      tDots.innerHTML = '';
      data.forEach((_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        if (i === idx) b.classList.add('active');
        b.addEventListener('click', () => {
          idx = i;
          render();
          restart();
        });
        tDots.appendChild(b);
      });
    };

    const render = () => {
      const item = data[idx];
      tText.textContent = item.text;
      tName.textContent = item.name;
      tRole.textContent = item.role;
      renderDots();

      if (!prefersReducedMotion) {
        card.animate(
          [{ opacity: 0.7, transform: 'translateY(2px)' }, { opacity: 1, transform: 'translateY(0px)' }],
          { duration: 260, easing: 'ease-out' }
        );
      }
    };

    const restart = () => {
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(() => {
        idx = (idx + 1) % data.length;
        render();
      }, 4200);
    };

    render();
    restart();
  };

  const footerYearInit = () => {
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  };

  const contactFormInit = () => {
    const form = document.getElementById('contactForm');
    const hint = document.getElementById('formHint');
    if (!form || !hint) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      hint.textContent = 'Message queued. I’ll get back to you soon.';
      form.reset();

      window.setTimeout(() => {
        hint.textContent = 'I’ll reply within 24–48 hours.';
      }, 4000);
    });
  };

  onReady(() => {
    smoothScrollInit();
    glowButtonsInit();
    countersInit();
    skillsInit();
    faqInit();
    testimonialsInit();
    footerYearInit();
    contactFormInit();
  });
})();
