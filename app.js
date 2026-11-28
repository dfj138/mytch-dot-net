(function () {
  'use strict';

  const SVG_FONT = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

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
        <rect x="8" y="16" width="150" height="40" fill="#FAFAFA" stroke="#111111"/>
        <text x="83" y="40" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">Housekeeping Mobile</text>
        <rect x="8" y="74" width="150" height="40" fill="#FAFAFA" stroke="#111111"/>
        <text x="83" y="98" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">Billing &amp; Compliance</text>
        <line x1="158" y1="36" x2="205" y2="65" stroke="#8A7662" stroke-width="1.5"/>
        <line x1="158" y1="94" x2="205" y2="65" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="205" y="35" width="150" height="60" fill="#111111"/>
        <text x="280" y="62" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#FAFAFA">Core Ops &amp; Finance Hub</text>
        <text x="280" y="78" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#B29D87">100+ Properties</text>
        <line x1="355" y1="65" x2="402" y2="65" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="402" y="35" width="150" height="60" fill="#FAFAFA" stroke="#111111"/>
        <text x="477" y="62" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">Enterprise AI Layer</text>
        <text x="477" y="78" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#5E5D58">2 Live Data Connectors</text>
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
        <rect x="10" y="30" width="155" height="60" fill="#111111"/>
        <text x="87" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#FAFAFA">Modular Block CMS</text>
        <text x="87" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#B29D87">5 Regional Teams</text>
        <line x1="165" y1="60" x2="215" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="215" y="30" width="145" height="60" fill="#FAFAFA" stroke="#111111"/>
        <text x="287" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">6 Brand Design Systems</text>
        <text x="287" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#5E5D58">UK · US · LATAM</text>
        <line x1="360" y1="60" x2="405" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="405" y="30" width="145" height="60" fill="#FAFAFA" stroke="#111111"/>
        <text x="477" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">10 Digital Flagships</text>
        <text x="477" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#5E5D58">Direct Booking Engine</text>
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
        <rect x="10" y="20" width="145" height="34" fill="#FAFAFA" stroke="#111111"/>
        <text x="82" y="41" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">iOS Member App</text>
        <rect x="10" y="66" width="145" height="34" fill="#FAFAFA" stroke="#111111"/>
        <text x="82" y="87" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">Public &amp; Club Web</text>
        <line x1="155" y1="37" x2="210" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <line x1="155" y1="83" x2="210" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="210" y="30" width="140" height="60" fill="#111111"/>
        <text x="280" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#FAFAFA">REST API &amp; Headless</text>
        <text x="280" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#B29D87">8 Vendor Integrations</text>
        <line x1="350" y1="60" x2="405" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="405" y="30" width="145" height="60" fill="#FAFAFA" stroke="#111111"/>
        <text x="477" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">CRM, Dining &amp; POS</text>
        <text x="477" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#5E5D58">Front &amp; Back of House</text>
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
        <rect x="10" y="30" width="150" height="60" fill="#FAFAFA" stroke="#111111"/>
        <text x="85" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">4 Distributed Squads</text>
        <text x="85" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#5E5D58">UK &amp; North America</text>
        <line x1="160" y1="60" x2="210" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="210" y="30" width="145" height="60" fill="#111111"/>
        <text x="282" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#FAFAFA">Web, iOS &amp; CRM Stack</text>
        <text x="282" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#B29D87">+120% Speed &amp; UX</text>
        <line x1="355" y1="60" x2="405" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="405" y="30" width="145" height="60" fill="#FAFAFA" stroke="#111111"/>
        <text x="477" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">9 Club Locations</text>
        <text x="477" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#5E5D58">London · NYC · LA</text>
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
        <rect x="10" y="30" width="150" height="60" fill="#111111"/>
        <text x="85" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#FAFAFA">Broadcast &amp; Studio IP</text>
        <text x="85" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#B29D87">Primetime &amp; Film</text>
        <line x1="160" y1="60" x2="210" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="210" y="30" width="145" height="60" fill="#FAFAFA" stroke="#111111"/>
        <text x="282" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">Interactive &amp; Voting</text>
        <text x="282" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#5E5D58">iOS · Android · Web</text>
        <line x1="355" y1="60" x2="405" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="405" y="30" width="145" height="60" fill="#FAFAFA" stroke="#111111"/>
        <text x="477" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">Fan Commerce &amp; VOD</text>
        <text x="477" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#5E5D58">+26% Merch Revenue</text>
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
        <rect x="10" y="30" width="150" height="60" fill="#FAFAFA" stroke="#111111"/>
        <text x="85" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">100+ UX Experiments</text>
        <text x="85" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#5E5D58">9–12 Cycles / Month</text>
        <line x1="160" y1="60" x2="210" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="210" y="30" width="145" height="60" fill="#111111"/>
        <text x="282" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#FAFAFA">Booking &amp; Funnel UX</text>
        <text x="282" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#B29D87">Retail &amp; Luxury Travel</text>
        <line x1="355" y1="60" x2="405" y2="60" stroke="#8A7662" stroke-width="1.5"/>
        <rect x="405" y="30" width="145" height="60" fill="#FAFAFA" stroke="#111111"/>
        <text x="477" y="57" text-anchor="middle" font-family="${SVG_FONT}" font-size="10" fill="#111111">£1M–£2M Uplift</text>
        <text x="477" y="73" text-anchor="middle" font-family="${SVG_FONT}" font-size="9" fill="#5E5D58">Validated ROI</text>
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

  // Slide-Over Architecture Drawer
  const drawer = document.getElementById('caseDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const panel = document.getElementById('drawerPanel');
  const closeBtn = document.getElementById('closeDrawerBtn');
  const pageLandmarks = document.querySelectorAll('header, main, footer');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let lastFocused = null;
  let closeTimer = null;

  function setPageInert(isInert) {
    pageLandmarks.forEach((el) => {
      if (isInert) {
        el.setAttribute('inert', '');
      } else {
        el.removeAttribute('inert');
      }
    });
  }

  function openDrawer(caseKey) {
    const data = CASE_STUDIES[caseKey];
    if (!data || !drawer) return;

    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }

    lastFocused = document.activeElement;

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
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    setPageInert(true);

    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
    });

    closeBtn.focus();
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
      closeTimer = window.setTimeout(finishClose, 280);
    }
  }

  document.querySelectorAll('.case-card__trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => openDrawer(trigger.dataset.case));
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeDrawer);
  }
  if (backdrop) {
    backdrop.addEventListener('click', closeDrawer);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && !drawer.hidden) {
      closeDrawer();
    }
  });
})();
