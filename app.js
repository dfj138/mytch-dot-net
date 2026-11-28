(function () {
  'use strict';

  const SVG_FONT = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

  // Formspree AJAX endpoint — keeps the destination email address private on Formspree's servers.
  const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/xgakbnqr';

  const CASE_ORDER = [
    'coownership',
    'lifestyle-hotels',
    'music-club',
    'workspace-club',
    'broadcast-studio',
    'growth-commerce'
  ];

  const CASE_STUDIES = {
    coownership: {
      sector: 'Hospitality & Co-Ownership · 11 Markets',
      title: 'Proprietary Operations, Automated Billing & Enterprise AI Architecture',
      context:
        'Rapid portfolio growth across 11 international markets exposed heavy manual overhead, fragmented spreadsheet tracking, and costly third-party software licenses across property housekeeping, supplier compliance, and annual owner billing.',
      execution:
        'Designed and shipped a mobile-first field workflow app for housekeeping teams across 5+ markets, a proprietary supplier compliance and automated billing engine for 100+ properties, a unified Marketing/Finance/Resale hub, and org-wide AI governance with 2 custom operational data connectors.',
      outcomes: [
        '47 custom product & workflow initiatives delivered in 12 months',
        'Annual maintenance billing cut from hours to minutes per property collection',
        '2 licensed vendor platforms retired, eliminating recurring SaaS fees',
        '43% reduction in website bandwidth alongside 2FA & code-review security rollout'
      ],
      diagram: `<svg viewBox="0 0 560 130" role="img" aria-label="Architecture topology: Housekeeping Mobile and Billing and Compliance feed into the Core Ops and Finance Hub for 100+ properties, connected to the Enterprise AI Layer with 2 live data connectors." fill="none">
        <rect x="8" y="16" width="150" height="40" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="83" y="40" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">Housekeeping Mobile</text>
        <rect x="8" y="74" width="150" height="40" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="83" y="98" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">Billing &amp; Compliance</text>
        <line x1="158" y1="36" x2="205" y2="65" stroke="#6E5B48" stroke-width="1.5"/>
        <line x1="158" y1="94" x2="205" y2="65" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="205" y="35" width="150" height="60" fill="#151413"/>
        <text x="280" y="61" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#FAF9F7">Core Ops &amp; Finance Hub</text>
        <text x="280" y="79" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#D5C4B2">100+ Properties</text>
        <line x1="355" y1="65" x2="402" y2="65" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="402" y="35" width="150" height="60" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="477" y="61" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">Enterprise AI Layer</text>
        <text x="477" y="79" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#4E4C48">2 Live Data Connectors</text>
      </svg>`
    },
    'lifestyle-hotels': {
      sector: 'International Lifestyle Hospitality · 6 Brands',
      title: 'Multi-Brand Digital Flagships & In-House Publishing Engine',
      context:
        'Six distinct lifestyle and luxury hotel brands across the UK, North America, and South America required cohesive rebrands, faster direct booking journeys, and independence from external agency bottlenecks for day-to-day content publishing.',
      execution:
        'Coordinated requirements across brand directors, general managers, design, and executive stakeholders to launch 10 flagship websites on a modular block-based CMS architecture, training 5 international brand teams in self-sufficient editorial workflows.',
      outcomes: [
        '10 flagship hospitality websites delivered across 6 global brands',
        'Measurable uplift in direct online room and F&B booking conversion',
        '100% of routine content updates transitioned in-house across 5 regional teams'
      ],
      diagram: `<svg viewBox="0 0 560 120" role="img" aria-label="Architecture topology: Modular Block CMS operated by 5 regional teams feeds 6 Brand Design Systems across UK, US, and LATAM, powering 10 Digital Flagships with a Direct Booking Engine." fill="none">
        <rect x="10" y="30" width="155" height="60" fill="#151413"/>
        <text x="87" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#FAF9F7">Modular Block CMS</text>
        <text x="87" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#D5C4B2">5 Regional Teams</text>
        <line x1="165" y1="60" x2="215" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="215" y="30" width="145" height="60" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="287" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">6 Brand Systems</text>
        <text x="287" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#4E4C48">UK · US · LATAM</text>
        <line x1="360" y1="60" x2="405" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="405" y="30" width="145" height="60" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="477" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">10 Flagships</text>
        <text x="477" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#4E4C48">Direct Booking Engine</text>
      </svg>`
    },
    'music-club': {
      sector: "Members' Club & Live Music Venue",
      title: 'Unified Member App, Headless CMS & Front-of-House Ecosystem',
      context:
        "A multi-vertical cultural institution combining a private members' club, live music venue, dining, and recording studio needed a single digital backbone connecting member mobile apps with front-of-house hospitality operations.",
      execution:
        'Owned the end-to-end digital ecosystem across web, iOS member app, CRM, table reservations, and venue POS—unifying 8 external technology partners onto a distributed REST API and headless content layer.',
      outcomes: [
        'Launched flagship web and iOS member experience on a unified REST API',
        'Integrated CRM, table reservations, ticketing, and venue POS across 5 verticals',
        'Enabled distributed content publishing across Membership, Studio, and Marketing'
      ],
      diagram: `<svg viewBox="0 0 560 120" role="img" aria-label="Architecture topology: iOS Member App and Public and Club Web connect through a REST API and Headless layer integrating 8 vendors into CRM, Dining, and POS operations." fill="none">
        <rect x="10" y="20" width="145" height="34" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="82" y="41" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">iOS Member App</text>
        <rect x="10" y="66" width="145" height="34" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="82" y="87" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">Public &amp; Club Web</text>
        <line x1="155" y1="37" x2="210" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <line x1="155" y1="83" x2="210" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="210" y="30" width="140" height="60" fill="#151413"/>
        <text x="280" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#FAF9F7">REST API &amp; Headless</text>
        <text x="280" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#D5C4B2">8 Vendor Integrations</text>
        <line x1="350" y1="60" x2="405" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="405" y="30" width="145" height="60" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="477" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">CRM, Dining &amp; POS</text>
        <text x="477" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#4E4C48">Front &amp; Back of House</text>
      </svg>`
    },
    'workspace-club': {
      sector: "Private Members' Workspace Network · UK & US",
      title: 'Scaling Member Journeys Across Transatlantic Locations',
      context:
        "Rapid physical expansion from 2 to 9 private members' workspace clubs across London, New York, and Los Angeles required higher digital speed, seamless booking reliability, and personalized member tooling.",
      execution:
        'Led 4 Agile engineering squads across North America and the UK, modernizing the web, iOS, CRM, and property management stack through continuous user research and iterative releases.',
      outcomes: [
        '+120% performance improvement across web and iOS member journeys',
        'Scaled digital product footprint from 2 to 9 UK and US locations',
        'Continuous user-testing program informing personalized member experiences'
      ],
      diagram: `<svg viewBox="0 0 560 120" role="img" aria-label="Architecture topology: 4 Distributed Squads across UK and North America deliver the Web, iOS, and CRM Stack with +120% speed and UX across 9 Club Locations in London, NYC, and LA." fill="none">
        <rect x="10" y="30" width="150" height="60" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="85" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">4 Distributed Squads</text>
        <text x="85" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#4E4C48">UK &amp; North America</text>
        <line x1="160" y1="60" x2="210" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="210" y="30" width="145" height="60" fill="#151413"/>
        <text x="282" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#FAF9F7">Web, iOS &amp; CRM Stack</text>
        <text x="282" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#D5C4B2">+120% Speed &amp; UX</text>
        <line x1="355" y1="60" x2="405" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="405" y="30" width="145" height="60" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="477" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">9 Club Locations</text>
        <text x="477" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#4E4C48">London · NYC · LA</text>
      </svg>`
    },
    'broadcast-studio': {
      sector: 'US Broadcast & Global Studio Entertainment',
      title: 'Primetime Interactive Networks, Fan Communities & Cross-Device Film Catalogues',
      context:
        'National television audiences and multi-studio film catalogues demanded high-concurrency interactive hubs, second-screen live voting, and frictionless cross-platform streaming experiences.',
      execution:
        'Managed multidisciplinary UX, UI, and engineering teams across primetime network web properties, custom fan community networks, live tablet/mobile voting interfaces, and multi-platform digital film storefronts.',
      outcomes: [
        '26% merchandise sales lift via character-driven e-commerce experiences',
        'High-concurrency live voting & second-screen mobile/tablet experiences',
        '3× Ovation Awards for digital imagination and execution'
      ],
      diagram: `<svg viewBox="0 0 560 120" role="img" aria-label="Architecture topology: Broadcast and Studio IP drives Interactive and Voting platforms across iOS, Android, and Web, feeding Fan Commerce and VOD with +26% merchandise revenue." fill="none">
        <rect x="10" y="30" width="150" height="60" fill="#151413"/>
        <text x="85" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#FAF9F7">Broadcast &amp; Studio IP</text>
        <text x="85" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#D5C4B2">Primetime &amp; Film</text>
        <line x1="160" y1="60" x2="210" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="210" y="30" width="145" height="60" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="282" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">Interactive &amp; Voting</text>
        <text x="282" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#4E4C48">iOS · Android · Web</text>
        <line x1="355" y1="60" x2="405" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="405" y="30" width="145" height="60" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="477" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">Fan Commerce &amp; VOD</text>
        <text x="477" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#4E4C48">+26% Merch Revenue</text>
      </svg>`
    },
    'growth-commerce': {
      sector: 'Optimization & Luxury Travel Commerce',
      title: 'High-Velocity Conversion Experimentation & Luxury Travel Platforms',
      context:
        'Global retail and luxury travel brands needed disciplined, data-driven experimentation and modernized online booking ecosystems to convert high-intent digital traffic.',
      execution:
        'Ran 9–12 monthly UX/UI experimentation cycles across international retail accounts and directed interactive booking, segmentation, and onboard digital experiences for luxury river cruise travel.',
      outcomes: [
        '£1M–£2M international revenue uplift from 100+ validated UX experiments',
        'Doubled segmented email click-through rates from 6% to 12% in 4 months',
        '+56% customer reach growth across digital channels in 60 days'
      ],
      diagram: `<svg viewBox="0 0 560 120" role="img" aria-label="Architecture topology: 100+ UX Experiments running 9 to 12 cycles per month optimize Booking and Funnel UX across Retail and Luxury Travel, delivering £1M to £2M validated ROI." fill="none">
        <rect x="10" y="30" width="150" height="60" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="85" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">100+ UX Experiments</text>
        <text x="85" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#4E4C48">9–12 Cycles / Month</text>
        <line x1="160" y1="60" x2="210" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="210" y="30" width="145" height="60" fill="#151413"/>
        <text x="282" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#FAF9F7">Booking &amp; Funnel UX</text>
        <text x="282" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#D5C4B2">Retail &amp; Luxury Travel</text>
        <line x1="355" y1="60" x2="405" y2="60" stroke="#6E5B48" stroke-width="1.5"/>
        <rect x="405" y="30" width="145" height="60" fill="#FAF9F7" stroke="#1A1918"/>
        <text x="477" y="56" text-anchor="middle" font-family="${SVG_FONT}" font-size="10.5" fill="#1A1918">£1M–£2M Uplift</text>
        <text x="477" y="74" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#4E4C48">Validated ROI</text>
      </svg>`
    }
  };

  // Sector Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.case-card');
  const statusCount = document.getElementById('filterStatusCount');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.setAttribute('aria-pressed', String(isActive));
        b.classList.toggle('is-active', isActive);
      });

      let visible = 0;
      caseCards.forEach((card) => {
        const match = selected === 'all' || card.dataset.category === selected;
        card.hidden = !match;
        if (match) visible++;
      });

      if (statusCount) {
        statusCount.textContent = `Showing ${visible} of ${caseCards.length} case studies`;
      }
    });
  });

  // Slide-Over Architecture Drawer with Sequential Navigation
  const drawer = document.getElementById('caseDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const panel = document.getElementById('drawerPanel');
  const closeBtn = document.getElementById('closeDrawerBtn');
  const prevBtn = document.getElementById('drawerPrevBtn');
  const nextBtn = document.getElementById('drawerNextBtn');
  const pageLandmarks = document.querySelectorAll('header, main, footer');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let lastFocused = null;
  let closeTimer = null;
  let currentCaseKey = null;

  function setPageInert(isInert) {
    pageLandmarks.forEach((el) => {
      if (isInert) {
        el.setAttribute('inert', '');
      } else {
        el.removeAttribute('inert');
      }
    });
  }

  function renderCaseContent(caseKey) {
    const data = CASE_STUDIES[caseKey];
    if (!data) return;

    currentCaseKey = caseKey;
    const index = CASE_ORDER.indexOf(caseKey);
    const posLabel = `Case ${String(index + 1).padStart(2, '0')} / ${String(CASE_ORDER.length).padStart(2, '0')}`;

    document.getElementById('drawerPosition').textContent = posLabel;
    document.getElementById('drawerSector').textContent = data.sector;
    document.getElementById('drawerTitle').textContent = data.title;
    document.getElementById('drawerDiagram').innerHTML = data.diagram;
    document.getElementById('drawerContext').textContent = data.context;
    document.getElementById('drawerExecution').textContent = data.execution;

    const outcomesList = document.getElementById('drawerOutcomes');
    outcomesList.textContent = '';
    data.outcomes.forEach((item) => {
      const li = document.createElement('li');
      const dash = document.createElement('span');
      dash.className = 'drawer__outcome-dash';
      dash.setAttribute('aria-hidden', 'true');
      dash.textContent = '—';

      const text = document.createElement('span');
      text.textContent = item;

      li.append(dash, text);
      outcomesList.appendChild(li);
    });

    panel.scrollTop = 0;
  }

  function openDrawer(caseKey) {
    if (!CASE_STUDIES[caseKey] || !drawer) return;

    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }

    lastFocused = document.activeElement;
    renderCaseContent(caseKey);

    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    setPageInert(true);

    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
    });

    closeBtn.focus();
  }

  function stepCase(delta) {
    if (!currentCaseKey) return;
    const idx = CASE_ORDER.indexOf(currentCaseKey);
    const nextIdx = (idx + delta + CASE_ORDER.length) % CASE_ORDER.length;
    renderCaseContent(CASE_ORDER[nextIdx]);
  }

  function closeDrawer() {
    if (!drawer || drawer.hidden) return;

    drawer.classList.remove('is-open');
    document.body.style.overflow = '';
    setPageInert(false);

    const finishClose = () => {
      drawer.hidden = true;
      closeTimer = null;
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    if (reducedMotionQuery.matches) {
      finishClose();
    } else {
      closeTimer = window.setTimeout(finishClose, 300);
    }
  }

  document.querySelectorAll('.case-card__trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => openDrawer(trigger.dataset.case));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  if (prevBtn) prevBtn.addEventListener('click', () => stepCase(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepCase(1));

  document.addEventListener('keydown', (e) => {
    if (drawer && !drawer.hidden) {
      if (e.key === 'Escape') {
        closeDrawer();
      } else if (e.key === 'ArrowLeft') {
        stepCase(-1);
      } else if (e.key === 'ArrowRight') {
        stepCase(1);
      }
    } else if (contactDrawer && !contactDrawer.hidden && e.key === 'Escape') {
      closeContactDrawer();
    }
  });

  // Slide-Over Contact Form Drawer
  const contactDrawer = document.getElementById('contactDrawer');
  const contactBackdrop = document.getElementById('contactBackdrop');
  const contactPanel = document.getElementById('contactPanel');
  const closeContactBtn = document.getElementById('closeContactBtn');
  const contactForm = document.getElementById('contactForm');
  const contactNameInput = document.getElementById('contactName');
  const contactStatus = document.getElementById('contactStatus');
  const contactSubmitBtn = document.getElementById('contactSubmitBtn');

  let contactLastFocused = null;
  let contactCloseTimer = null;

  function showContactStatus(message, type) {
    if (!contactStatus) return;
    contactStatus.textContent = message;
    contactStatus.classList.remove('is-error', 'is-success');
    if (type) contactStatus.classList.add(type);
    contactStatus.hidden = false;
  }

  function openContactDrawer() {
    if (!contactDrawer) return;

    if (contactCloseTimer) {
      clearTimeout(contactCloseTimer);
      contactCloseTimer = null;
    }

    contactLastFocused = document.activeElement;
    if (contactStatus) contactStatus.hidden = true;
    contactPanel.scrollTop = 0;

    contactDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
    setPageInert(true);

    requestAnimationFrame(() => {
      contactDrawer.classList.add('is-open');
    });

    if (contactNameInput) {
      contactNameInput.focus();
    } else if (closeContactBtn) {
      closeContactBtn.focus();
    }
  }

  function closeContactDrawer() {
    if (!contactDrawer || contactDrawer.hidden) return;

    contactDrawer.classList.remove('is-open');
    document.body.style.overflow = '';
    setPageInert(false);

    const finishClose = () => {
      contactDrawer.hidden = true;
      contactCloseTimer = null;
      if (contactLastFocused && typeof contactLastFocused.focus === 'function') {
        contactLastFocused.focus();
      }
    };

    if (reducedMotionQuery.matches) {
      finishClose();
    } else {
      contactCloseTimer = window.setTimeout(finishClose, 300);
    }
  }

  document.querySelectorAll('[data-open-contact]').forEach((trigger) => {
    trigger.addEventListener('click', openContactDrawer);
  });

  if (closeContactBtn) closeContactBtn.addEventListener('click', closeContactDrawer);
  if (contactBackdrop) contactBackdrop.addEventListener('click', closeContactDrawer);

  if (contactForm) {
    const contactFields = [
      document.getElementById('contactName'),
      document.getElementById('contactEmail'),
      document.getElementById('contactMessage')
    ].filter(Boolean);

    contactFields.forEach((field) => {
      field.addEventListener('input', () => {
        field.removeAttribute('aria-invalid');
      });
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      contactFields.forEach((field) => field.removeAttribute('aria-invalid'));

      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const message = String(formData.get('message') || '').trim();
      const honeypot = String(formData.get('_gotcha') || '').trim();

      if (honeypot) {
        contactForm.reset();
        showContactStatus('Thank you — your message has been received.', 'is-success');
        return;
      }

      if (!name || !email || !message) {
        if (!name && contactFields[0]) contactFields[0].setAttribute('aria-invalid', 'true');
        if (!email && contactFields[1]) contactFields[1].setAttribute('aria-invalid', 'true');
        if (!message && contactFields[2]) contactFields[2].setAttribute('aria-invalid', 'true');
        showContactStatus('Please complete your name, email address, and message.', 'is-error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (contactFields[1]) contactFields[1].setAttribute('aria-invalid', 'true');
        showContactStatus('Please enter a valid email address.', 'is-error');
        return;
      }

      const endpoint = CONTACT_FORM_ENDPOINT || contactForm.getAttribute('action');
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.textContent = 'Sending…';

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: 'New inquiry via MYTCH.NET'
          })
        });

        if (response.ok) {
          contactForm.reset();
          showContactStatus('Thank you — your message has been sent. I will follow up shortly.', 'is-success');
        } else {
          let errorMessage = 'Unable to send right now. Please try again in a moment.';
          try {
            const payload = await response.json();
            if (payload && Array.isArray(payload.errors) && payload.errors.length > 0) {
              errorMessage = payload.errors.map((err) => err.message).join(' ');
            }
          } catch (_parseErr) {
            // Fall back to generic message if response body isn't JSON
          }
          showContactStatus(errorMessage, 'is-error');
        }
      } catch (_err) {
        showContactStatus('Network error while sending. Please check your connection and try again.', 'is-error');
      } finally {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = 'Send Message →';
      }
    });
  }
})();
