// ==========================================================================
// RACHEL MISHRA — PORTFOLIO SCRIPT
// Features: Dynamic Year, Sticky Nav, Mobile Menu, Dual Fluid Cursor,
// Interactive Gallery Switchers, Figma Token Sandbox, Scroll Reveals,
// and Accessible Clipboard Utility.
// ==========================================================================

// 1. Dynamic Footer Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 2. Active Nav Link Detection
const normalizePageName = (path) => {
  if (!path) return 'index';
  const clean = path.split('?')[0].split('#')[0].replace(/\.html$/, '');
  return clean === '' ? 'index' : clean;
};

const rawCurrent = window.location.pathname.split('/').filter(Boolean).pop() || 'index';
const normalizedCurrent = normalizePageName(rawCurrent);

document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('http') || href.endsWith('.pdf')) return;
  const linkNorm = normalizePageName(href.split('/').pop());
  if (linkNorm === normalizedCurrent) {
    link.classList.add('active');
  }
});

// 3. Sticky Navbar Elevation on Scroll
const navbar = document.querySelector('.nav');
if (navbar) {
  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

// 4. Mobile Nav Drawer Toggle & Accessibility
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
const navBackdrop = document.getElementById('navBackdrop');

const closeMobileNav = () => {
  if (navLinks) navLinks.classList.remove('open');
  if (navToggle) {
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
  if (navBackdrop) navBackdrop.classList.remove('active');
  document.body.classList.remove('no-scroll');
};

const openMobileNav = () => {
  if (navLinks) navLinks.classList.add('open');
  if (navToggle) {
    navToggle.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
  }
  if (navBackdrop) navBackdrop.classList.add('active');
  document.body.classList.add('no-scroll');
};

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');
    if (isOpen) {
      closeMobileNav();
    } else {
      openMobileNav();
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMobileNav);
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMobileNav();
    }
  });
}

// 5. Dual Fluid Custom Cursor (Desktop Fine Pointer Only)
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (isFinePointer) {
  let cursorDot = document.getElementById('cursorDot');
  if (!cursorDot) {
    cursorDot = document.createElement('div');
    cursorDot.id = 'cursorDot';
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);
  }

  let cursorRing = document.getElementById('cursorRing');
  if (!cursorRing) {
    cursorRing = document.createElement('div');
    cursorRing.id = 'cursorRing';
    cursorRing.className = 'cursor-ring';
    document.body.appendChild(cursorRing);
  }

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;
  let isCursorVisible = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isCursorVisible) {
      isCursorVisible = true;
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
    }
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    isCursorVisible = false;
    cursorDot.style.opacity = '0';
    cursorRing.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    isCursorVisible = true;
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '1';
  });

  // Lerp rendering loop for follower ring
  const renderCursor = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(renderCursor);
  };
  requestAnimationFrame(renderCursor);

  // Hover expansion on interactive elements
  const interactiveSelectors = 'a, button, input, textarea, select, .project-editorial-card, .skills-category-card, .timeline-card, .passion-card, .playground-card, .screen-tab, .showcase-thumb-btn, .btn, .nav-mark';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      document.body.classList.add('cursor-active');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      document.body.classList.remove('cursor-active');
    }
  });
}

// 6. Copy to Clipboard Utility with Toast Feedback
window.copyToClipboard = (text, label) => {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`${label || 'Text'} copied to clipboard!`);
  }).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(`${label || 'Text'} copied to clipboard!`);
  });
};

const showToast = (message) => {
  let toast = document.getElementById('portfolioToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'portfolioToast';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #38243E;
      color: #F8F3EA;
      border: 1px solid #DF4A7A;
      padding: 12px 24px;
      border-radius: 999px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.88rem;
      font-weight: 600;
      box-shadow: 0 8px 24px rgba(56, 36, 62, 0.25);
      z-index: 10000;
      opacity: 0;
      transform: translateY(14px);
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(14px)';
  }, 2400);
};

// 7. COMPREHENSIVE PROJECT SCREEN & SYSTEMS DATABASE FOR ALL CASE STUDIES
const projectScreenRegistry = {
  // ===================== GOUNI (ALL 11 ACTUAL FIGMA APP SCREENS) =====================
  'gouni-01-welcome': {
    project: 'gouni',
    src: 'gouni_screen_01_welcome.png',
    badge: 'GOUNI · SCREEN 01 · BRAND ENTRY',
    title: 'Welcome & Start Your Journey Today',
    desc: 'GoUni mobile entry screen uniting the graduation-globe brand identity with a signature orange geometric hero surface and clear Sign Up / Login CTAs.',
    patterns: 'Full-bleed brand arc, primary white pill CTA, outline secondary CTA',
    tokens: 'Brand Orange (#FF6B35), Pure White (#FFFFFF), Obsidian Black (#111111)',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },
  'gouni-02-onboarding': {
    project: 'gouni',
    src: 'gouni_screen_02_onboarding.png',
    badge: 'GOUNI · SCREEN 02 · ONBOARDING',
    title: 'Guided Onboarding — Addressing Overwhelm',
    desc: 'Multi-step onboarding carousel acknowledging student pain points around scattered steps, missed deadlines, and confusing requirements before offering personalization.',
    patterns: '4-step progress indicator, custom student illustration, Continue / Skip for Now hierarchy',
    tokens: 'Active Orange Dot (#FF6B35), Neutral Surface (#FFFFFF), Soft Shadow Elevation',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },
  'gouni-03-signup': {
    project: 'gouni',
    src: 'gouni_screen_03_signup.png',
    badge: 'GOUNI · SCREEN 03 · ACCOUNT REGISTRATION',
    title: 'Account Registration & Social SSO',
    desc: 'Streamlined student signup screen featuring floating card hierarchy, password confirmation inputs, gradient primary CTA, and Google/Facebook SSO shortcuts.',
    patterns: 'Layered card sheet, branded header cutout, gradient CTA button, OAuth providers',
    tokens: 'Brand Orange (#FF6B35), Warm Gradient CTA, Elevated White Sheet (#FFFFFF)',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },
  'gouni-04-discovery': {
    project: 'gouni',
    src: 'gouni_screen_04_discovery.png',
    badge: 'GOUNI · SCREEN 04 · DISCOVERY',
    title: 'Select Your University — Global Discovery',
    desc: 'Primary search and recommendation interface allowing applicants to query universities, courses, or countries and filter rapidly across USA, UK, Canada, and Germany.',
    patterns: 'Search input bar, horizontal country filter chips, ranking pill (#1 Global), bottom tab bar',
    tokens: 'Soft Yellow Badge (#FDE68A), Warm Charcoal (#111111), Surface Light (#F7F7F7)',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },
  'gouni-05-university': {
    project: 'gouni',
    src: 'gouni_screen_05_university.png',
    badge: 'GOUNI · SCREEN 05 · UNIVERSITY DETAILS',
    title: 'University Profile — University of Toronto',
    desc: 'Institutional detail screen pairing full-bleed campus photography with an institutional heritage summary, expandable Read More control, and popular program links.',
    patterns: 'Campus hero card, institutional narrative card, Popular Courses quick list, persistent 5-tab bar',
    tokens: 'Warm Neutral Card (#F4F4F4), Accent Yellow Border (#FACC15), Charcoal Copy (#1A1A1A)',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },
  'gouni-06-courses': {
    project: 'gouni',
    src: 'gouni_screen_06_courses.png',
    badge: 'GOUNI · SCREEN 06 · COURSE DISCOVERY',
    title: 'Course Filter & Tuition Feed',
    desc: 'Faceted program directory filtered by discipline and degree level (STEM, Business, Arts, Bachelors), surfacing duration, annual tuition ($40,000/yr, $55,000/yr), and View Details CTAs.',
    patterns: 'Category filter pills, program media cards, transparent tuition metadata, primary burnt-orange action',
    tokens: 'Burnt Orange CTA (#C2410C), Active Yellow Chip (#FDE68A), Card Surface (#FFFFFF)',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },
  'gouni-07-course-details': {
    project: 'gouni',
    src: 'gouni_screen_07_course_details.png',
    badge: 'GOUNI · SCREEN 07 · PROGRAM SPECS',
    title: 'B.Sc. in Computer Science — Specs & Eligibility',
    desc: 'Structured 2x2 Bento specification grid breaking down Duration (4 Years), Tuition Fee ($40,000/yr), Course Level (Bachelor), and Eligibility (85%+) with crisp iconography.',
    patterns: 'Bento metric cards, campus header banner, unambiguous requirement iconography',
    tokens: 'Off-White Canvas (#F2F2F2), Pure White Cards (#FFFFFF), Orange Back Arrow (#FF6B35)',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },
  'gouni-08-documents': {
    project: 'gouni',
    src: 'gouni_screen_08_documents.png',
    badge: 'GOUNI · SCREEN 08 · DOCUMENT MANAGEMENT',
    title: 'Upload Your Credentials & Stepper',
    desc: 'Multi-stage document checklist (Personal info → Documents → Review → Submit) showing verified Passport_final.pdf upload state alongside Transcripts and SOP upload cards.',
    patterns: 'Top progress stepper, green verified status rail, clear document action cards',
    tokens: 'Verified Green (#10B981), Burnt Orange Label (#C2410C), Elevated White Card (#FFFFFF)',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },
  'gouni-09-submitted': {
    project: 'gouni',
    src: 'gouni_screen_09_submitted.png',
    badge: 'GOUNI · SCREEN 09 · SUBMISSION TRACKER',
    title: 'Review & Submit — Live Application Status',
    desc: 'Reassuring confirmation screen validating successful submission to the University of Toronto paired with a chronological Application Status tracker (Submitted → Under Review → Decision).',
    patterns: 'Confirmation feedback glyph, vertical timeline stepper, milestone timestamps',
    tokens: 'Success Green (#22C55E), Timeline Orange (#F97316), Pending Amber (#FACC15)',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },
  'gouni-10-predeparture': {
    project: 'gouni',
    src: 'gouni_screen_10_predeparture.png',
    badge: 'GOUNI · SCREEN 10 · PRE-DEPARTURE',
    title: "You're Going to Canada — Acceptance & Prep",
    desc: 'Celebratory acceptance state congratulating the student on their University of Toronto offer and transitioning smoothly into pre-departure planning with Start Planning CTA.',
    patterns: 'Personalized congratulatory header, Start Planning action button, campus photography',
    tokens: 'Warm Peach Cream (#FDFBF9), Brand Orange Accent (#F97316), Terracotta CTA (#C2410C)',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },
  'gouni-11-community': {
    project: 'gouni',
    src: 'gouni_screen_11_community.png',
    badge: 'GOUNI · SCREEN 11 · COMMUNITY',
    title: 'Find Your Community — Groups & Cultural Events',
    desc: 'Peer belonging interface helping incoming international students connect with cohorts ("Indians in Toronto", academic study groups) and discover cultural gatherings and events.',
    patterns: 'Horizontal group carousel, cohort cards, Upcoming Events feed, 5-tab navigation',
    tokens: 'Pure White Cards (#FFFFFF), Warm Orange Highlights (#FF6B35), Crisp Photography',
    viewport: 'iPhone 16 Pro · Figma Prototype (393 × 852 pt)',
    isDesktop: false
  },

  // ===================== THE HEALING CIRCLE =====================
  'hc-mobile': {
    project: 'healing',
    src: 'project_healing_circle_mobile.svg',
    badge: 'THE HEALING CIRCLE · CLINICAL COMPANION',
    title: 'Doctor Shift Decompression & Micro-Rituals',
    desc: 'Low-cognitive-load smartphone application built for hospital physicians on active duty: 1-min vagus nerve breathing reset, soundscape debriefing, cognitive saturation telemetry, and Sanctuary Pod bookings.',
    patterns: 'Vagal nerve reset wheel, cognitive load gauge, acoustic soundscape player, 1-tap debrief pod booking',
    tokens: 'Clinical Lime (#D4FF00), Electric Violet (#76518E), Dark Ambient (#0E1116)',
    viewport: 'iPhone 16 Pro (393 × 852 pt)',
    isDesktop: false
  },
  'hc-dashboard': {
    project: 'healing',
    src: 'project_healing_circle_dashboard.svg',
    badge: 'THE HEALING CIRCLE · HOSPITAL TELEMETRY',
    title: 'Clinical Staff Cognitive Load & Burnout Telemetry',
    desc: 'High-density administrative telemetry dashboard designed for ICU and emergency medicine department heads, tracking physician shift saturation, mandatory debrief compliance, and restorative pod occupancy in real time.',
    patterns: 'Ward saturation meters, Code Blue stress telemetry, debrief room occupancy grid, nurse/doctor shift distribution',
    tokens: 'Hospital Status Lime (#D4FF00), Warning Amber (#F59E0B), Critical Red (#EF4444), Dark Surface (#111620)',
    viewport: 'Desktop Hospital Dashboard (1200 × 800 px)',
    isDesktop: true
  },
  'hc-rituals': {
    project: 'healing',
    src: 'project_healing_circle_rituals.svg',
    badge: 'THE HEALING CIRCLE · SPATIAL BLUEPRINT',
    title: 'Physical Debrief Sanctuary & 4 Clinical Micro-Rituals',
    desc: 'Architectural specifications for sound-dampened hospital recovery pods featuring 2700K indirect circadian lighting, tactile weighted grounding stones, biophilic greens, and structured non-digital decompression rituals.',
    patterns: 'Circadian lighting timeline, acoustic dampening blueprint, tactile sensory anchors, 4-step debrief protocol',
    tokens: 'Warm Amber (2700K), Deep Plum (#38243E), Restorative Sage (#4E6B50)',
    viewport: 'Systems Design Blueprint',
    isDesktop: true
  },
  'hc-interviews': {
    project: 'healing',
    src: 'project_healing_circle_interviews.svg',
    badge: 'THE HEALING CIRCLE · FIELD RESEARCH',
    title: 'Doctor Qualitative Research & Persona Synthesis',
    desc: 'Contextual qualitative inquiries conducted with clinical specialists (Dr. Bhushan, Gastroenterology; Dr. Anushka, Pediatrics; Dr. Vipul, Forensic Medicine) documenting coping strategies, administrative overload, and acute screen aversion.',
    patterns: 'Qualitative affinity clusters, clinician empathy matrices, cognitive overload journey curves',
    tokens: 'Soft Blush (#F7E9E9), Muted Mauve (#76518E), Deep Plum (#38243E)',
    viewport: 'Qualitative Research Synthesis',
    isDesktop: true
  },
  'hc-concept': {
    project: 'healing',
    src: 'project_healing_circle_concept.svg',
    badge: 'THE HEALING CIRCLE · ECOSYSTEM ARCHITECTURE',
    title: 'Concentric Well-being Ecosystem Architecture',
    desc: 'System model establishing the boundary between inner non-digital physical decompression (sacred personal space) and outer institutional support layers.',
    patterns: 'Concentric systems topology, boundary protection protocols, multi-tier touchpoint mapping',
    tokens: 'Ivory Base (#F8F3EA), Dusty Rose (#D85C85), Muted Mauve (#76518E)',
    viewport: 'Ecosystem Architecture Model',
    isDesktop: true
  },
  'hc-flow': {
    project: 'healing',
    src: 'project_healing_circle_flow.svg',
    badge: 'THE HEALING CIRCLE · JOURNEY MAP',
    title: '5-Stage Clinical Recovery & Recalibration Flow',
    desc: 'End-to-end journey mapping from critical clinical trauma event (Code Blue, patient loss) through automated peer prompt, sanctuary pause, reflective debrief, and long-term shift load recalibration.',
    patterns: 'Emotional valence curve, trauma intervention triggers, institutional feedback loops',
    tokens: 'Deep Plum (#38243E), Burnt Orange (#E97845), Warm Ivory (#F8F3EA)',
    viewport: 'Service Design Flow',
    isDesktop: true
  },
  'hc-usdr-survey-usage': {
    project: 'healing',
    src: 'hc_figma_01_survey_usage.png',
    badge: 'HEALING CIRCLE · FIGMA USDR · 01',
    title: 'Survey Findings — Daily Screen Time & Fatigue',
    desc: 'Quantitative survey synthesis revealing 6–8+ hours of daily device usage across smartphones (50%) and laptops (33%), with 9 out of 10 respondents experiencing mental fatigue.',
    patterns: 'Donut breakdown charts, device distribution metrics, activity comparison bars',
    tokens: 'Midnight Indigo (#120E36), Violet (#9333EA), Cyan Accent (#67E8F9)',
    viewport: 'Figma USDR Research Frame (1920 × 1080 px)',
    isDesktop: true
  },
  'hc-usdr-survey-triggers': {
    project: 'healing',
    src: 'hc_figma_02_survey_triggers.png',
    badge: 'HEALING CIRCLE · FIGMA USDR · 02',
    title: 'Survey Findings — Doomscrolling & Physical Effects',
    desc: 'Behavioral patterns mapping 77% doomscrolling prevalence, frequent app switching (59% combined), notification triggers (social media 40%), and eye strain / sleep disruption.',
    patterns: 'Habit loop metrics, distraction source hierarchy, physical symptom bars',
    tokens: 'Deep Navy (#120E36), Electric Purple (#9333EA), Cobalt Gradient (#3B82F6)',
    viewport: 'Figma USDR Research Frame (1920 × 1080 px)',
    isDesktop: true
  },
  'hc-usdr-interviews': {
    project: 'healing',
    src: 'hc_figma_03_interviews.png',
    badge: 'HEALING CIRCLE · FIGMA USDR · 03',
    title: 'Key Findings from User Interviews',
    desc: 'Qualitative interview synthesis contrasting a 21-year-old college student struggling with late-night scrolling against a 28-year-old remote worker seeking stronger tech boundaries.',
    patterns: 'Comparative persona quote cards, dual-column interview synthesis',
    tokens: 'Deep Indigo Canvas (#120E36), Glowing Glass Cards, White Editorial Type',
    viewport: 'Figma USDR Research Frame (1920 × 1080 px)',
    isDesktop: true
  },
  'hc-usdr-persona': {
    project: 'healing',
    src: 'hc_figma_04_persona.png',
    badge: 'HEALING CIRCLE · FIGMA USDR · 04',
    title: 'User Persona — Aisha Verma (Age 22)',
    desc: 'Primary persona profile capturing behaviors, mindful routine needs, and daily pain points around notification overload, eye strain, and constant app-switching.',
    patterns: 'Centered arched portrait card, Behaviors / Needs / Frustrations columns',
    tokens: 'Soft Violet Arch (#5B21B6), Lavender Glow (#C4B5FD), Crisp White Copy',
    viewport: 'Figma USDR Research Frame (1920 × 1080 px)',
    isDesktop: true
  },
  'hc-usdr-empathy': {
    project: 'healing',
    src: 'hc_figma_05_empathy_map.png',
    badge: 'HEALING CIRCLE · FIGMA USDR · 05',
    title: 'Empathy Map — Digital Overload Exploration',
    desc: 'Four-quadrant empathy map unpacking what users think, feel, say, and do when trapped between study/work reliance on devices and escalating digital exhaustion.',
    patterns: 'Radial 4-step empathy ring, callout annotation lines, verbatim quote clustering',
    tokens: 'Quadrant Blue (#3B82F6), Royal Indigo (#312E81), Vivid Violet (#9333EA)',
    viewport: 'Figma USDR Research Frame (1920 × 1080 px)',
    isDesktop: true
  },
  'hc-usdr-journey': {
    project: 'healing',
    src: 'hc_figma_06_journey_map.png',
    badge: 'HEALING CIRCLE · FIGMA USDR · 06',
    title: 'User Journey Map — Morning to Night',
    desc: 'Day-in-the-life timeline tracking activities, internal thoughts, emotional shifts, and recurring pain points from focused morning classes to restless late-night scrolling.',
    patterns: '4-column chronological matrix (Morning → Night), multi-row experience lanes',
    tokens: 'Deep Plum Columns (#3B0764), Translucent Violet Borders, Time-of-Day Pills',
    viewport: 'Figma USDR Research Frame (1920 × 1080 px)',
    isDesktop: true
  },
  'hc-usdr-storyboard': {
    project: 'healing',
    src: 'hc_figma_07_storyboard.png',
    badge: 'HEALING CIRCLE · FIGMA USDR · 07',
    title: 'Scenario Storyboard — Screen Fatigue Cycle',
    desc: 'Visual 4-panel storyboard illustrating how morning phone checks, daytime study notifications, and late-night "just 5 more minutes" loops compound burnout.',
    patterns: '4-frame sequential comic panel layout, environmental context sketching',
    tokens: 'High-Contrast Monochrome Panels, Soft Navy Canvas (#120E36)',
    viewport: 'Figma USDR Research Frame (1920 × 1080 px)',
    isDesktop: true
  },
  'hc-usdr-hmw': {
    project: 'healing',
    src: 'hc_figma_08_hmw.png',
    badge: 'HEALING CIRCLE · FIGMA USDR · 08',
    title: 'How Might We? — Design Exploration Prompts',
    desc: 'Structured HMW opportunity statements framing gentle doomscrolling friction, mindful micro-breaks, automatic team offline boundaries, and visual sleep/focus impact summaries.',
    patterns: 'Cursor-anchored callout pill, ruled opportunity statement ledger',
    tokens: 'Deep Indigo Canvas (#120E36), Thin Luminous Hairline Frame, White Sans',
    viewport: 'Figma USDR Research Frame (1920 × 1080 px)',
    isDesktop: true
  },

  // ===================== PAWBRIDGE (NEW LIVE PROTOTYPE SCREENS) =====================
  'pb-home': {
    project: 'pawbridge',
    src: 'pawbridge_new_home.png',
    badge: 'PAWBRIDGE · HOME & TRUST HERO',
    title: 'Trust-First Discovery Homepage',
    desc: 'Flagship landing page introducing PawBridge with upfront statutory credential highlights (Trust Deed, PAN & 12A/80G), shelter search, and direct itemized support pathways.',
    patterns: 'Floating verification cards, combined search bar, 12A/80G clarity chips',
    tokens: 'Warm Cream (#FAF6F0), Terracotta Coral (#E68B58), Deep Olive (#536347)',
    viewport: 'Live Web Prototype (1440 × 900 px)',
    isDesktop: true
  },
  'pb-directory': {
    project: 'pawbridge',
    src: 'pawbridge_new_directory.png',
    badge: 'PAWBRIDGE · EXPLORE NGOS',
    title: 'Directory of Grassroots Animal Shelters',
    desc: 'Searchable, multi-city shelter directory enabling supporters to filter verified community shelters by city (Pune, Bengaluru, Jaipur, Hyderabad), 12A/80G readiness, and remote participation options.',
    patterns: 'City filter pills, capability toggles, shelter discovery grid',
    tokens: 'Earth Olive (#536347), Terracotta Action (#E68B58), Soft Card Surface (#FFFFFF)',
    viewport: 'Live Web Prototype (1440 × 900 px)',
    isDesktop: true
  },
  'pb-ngo-profile': {
    project: 'pawbridge',
    src: 'pawbridge_new_ngo_profile.png',
    badge: 'PAWBRIDGE · STATUTORY TRUST',
    title: 'NGO Profile & Statutory Verification Checklist',
    desc: 'Dedicated organization dossier (Asha Stray Care Collective, Pune) pairing transparent verification checklists (Trust Deed, PAN, 12A/80G, Municipal Lease) with gate supply shipping logistics.',
    patterns: 'Multi-tab profile architecture, verification checklist card, direct supply shipping guide',
    tokens: 'Muted Sage (#E8ECE5), Warm Peach (#FDF1E8), Deep Forest (#243026)',
    viewport: 'Live Web Prototype (1440 × 900 px)',
    isDesktop: true
  },
  'pb-rescues': {
    project: 'pawbridge',
    src: 'pawbridge_new_rescues.png',
    badge: 'PAWBRIDGE · RECOVERY JOURNAL',
    title: 'Rescue Stories & Post-Op Recovery Journal',
    desc: 'Emotional closure feed showcasing chronological medical recovery timelines (Day 01 — Day 08 — Day 18) so donors and volunteers can follow each animal from initial trauma through rehabilitation.',
    patterns: 'Featured case editorial card, chronological day-milestone logger',
    tokens: 'Editorial Serif Headings, Warm Peach Card Surface, Terracotta Eyebrows',
    viewport: 'Live Web Prototype (1440 × 900 px)',
    isDesktop: true
  },
  'pb-get-involved': {
    project: 'pawbridge',
    src: 'pawbridge_new_get_involved.png',
    badge: 'PAWBRIDGE · MULTI-MODAL SUPPORT',
    title: 'Get Involved — Accessible Participation Paths',
    desc: 'Inclusive engagement guide offering four clear contribution modes—Donate, Send Supplies, Volunteer Locally, and Help Remotely—ensuring comfort barriers never block animal welfare support.',
    patterns: '4-mode participation pills, action-first split hero, itemized care checklist',
    tokens: 'Soft Cream (#FAF6F0), Warm Terracotta (#E68B58), Charcoal Copy (#222222)',
    viewport: 'Live Web Prototype (1440 × 900 px)',
    isDesktop: true
  },
  'pb-donate': {
    project: 'pawbridge',
    src: 'pawbridge_new_donate.png',
    badge: 'PAWBRIDGE · ITEMIZED SUPPORT',
    title: 'Direct Shelter Support & Unit Sponsorships',
    desc: 'Transparent support checkout focused on specific, tangible shelter items—such as Post-Op Adult Nutrition Sacks (INR 1,450/unit) and Sterile Dressing Packs (INR 420/unit)—with live unit selectors.',
    patterns: 'Category filter bar, real-time unit funding progress meter, 1/2/5 unit selector pills',
    tokens: 'High-Priority Coral, Olive Progress Track, Elevated White Cards (#FFFFFF)',
    viewport: 'Live Web Prototype (1440 × 900 px)',
    isDesktop: true
  },

  };

// Project Groups for Next/Prev Navigation
const projectGroups = {
  gouni: [
    'gouni-01-welcome',
    'gouni-02-onboarding',
    'gouni-03-signup',
    'gouni-04-discovery',
    'gouni-05-university',
    'gouni-06-courses',
    'gouni-07-course-details',
    'gouni-08-documents',
    'gouni-09-submitted',
    'gouni-10-predeparture',
    'gouni-11-community'
  ],
  healing: [
    'hc-mobile',
    'hc-dashboard',
    'hc-rituals',
    'hc-interviews',
    'hc-concept',
    'hc-flow',
    'hc-usdr-survey-usage',
    'hc-usdr-survey-triggers',
    'hc-usdr-interviews',
    'hc-usdr-persona',
    'hc-usdr-empathy',
    'hc-usdr-journey',
    'hc-usdr-storyboard',
    'hc-usdr-hmw'
  ],
  pawbridge: ['pb-home', 'pb-directory', 'pb-ngo-profile', 'pb-rescues', 'pb-get-involved', 'pb-donate']
};

let currentActiveGroup = 'gouni';
let currentActiveScreenIndex = 0;

// Ensure lightbox modal is closed on page load
const initialLightbox = document.getElementById('gouniLightbox');
if (initialLightbox) {
  initialLightbox.classList.remove('active');
  initialLightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function openProjectLightbox(screenId) {
  const lightbox = document.getElementById('gouniLightbox');
  if (!lightbox) return;

  const data = projectScreenRegistry[screenId];
  if (!data) return;

  currentActiveGroup = data.project || 'gouni';
  const groupList = projectGroups[currentActiveGroup] || Object.keys(projectScreenRegistry);
  const foundIndex = groupList.indexOf(screenId);
  currentActiveScreenIndex = foundIndex !== -1 ? foundIndex : 0;

  updateProjectLightboxContent();
  lightbox.classList.add('active');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectLightbox() {
  const lightbox = document.getElementById('gouniLightbox');
  if (!lightbox) return;
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function updateProjectLightboxContent() {
  const groupList = projectGroups[currentActiveGroup] || Object.keys(projectScreenRegistry);
  const key = groupList[currentActiveScreenIndex];
  const data = projectScreenRegistry[key];
  if (!data) return;

  const img = document.getElementById('gouniLightboxImg');
  const badge = document.getElementById('gouniLightboxBadge');
  const title = document.getElementById('gouniLightboxTitle');
  const desc = document.getElementById('gouniLightboxDesc');
  const viewport = document.getElementById('gouniLightboxViewport');
  const patterns = document.getElementById('gouniLightboxPatterns');
  const tokens = document.getElementById('gouniLightboxTokens');

  if (img) {
    img.src = data.src;
    img.alt = data.title;
    if (data.isDesktop) {
      img.classList.add('desktop-mode');
    } else {
      img.classList.remove('desktop-mode');
    }
  }
  if (badge) badge.textContent = data.badge;
  if (title) title.textContent = data.title;
  if (desc) desc.textContent = data.desc;
  if (viewport) viewport.textContent = data.viewport;
  if (patterns) patterns.textContent = data.patterns;
  if (tokens) tokens.textContent = data.tokens;
}

// Attach click and keyboard listeners to all interactive mockups and screen cards
document.querySelectorAll('[data-screen-id]').forEach(item => {
  item.addEventListener('click', () => {
    const screenId = item.dataset.screenId;
    if (screenId) {
      openProjectLightbox(screenId);
    }
  });
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const screenId = item.dataset.screenId;
      if (screenId) {
        openProjectLightbox(screenId);
      }
    }
  });
});

// Lightbox Controls
const projectCloseBtn = document.getElementById('gouniLightboxClose');
const projectBackdrop = document.getElementById('gouniLightboxBackdrop');
const projectPrevBtn = document.getElementById('gouniLightboxPrev');
const projectNextBtn = document.getElementById('gouniLightboxNext');

if (projectCloseBtn) projectCloseBtn.addEventListener('click', closeProjectLightbox);
if (projectBackdrop) projectBackdrop.addEventListener('click', closeProjectLightbox);

if (projectPrevBtn) {
  projectPrevBtn.addEventListener('click', () => {
    const groupList = projectGroups[currentActiveGroup] || Object.keys(projectScreenRegistry);
    currentActiveScreenIndex = (currentActiveScreenIndex - 1 + groupList.length) % groupList.length;
    updateProjectLightboxContent();
  });
}
if (projectNextBtn) {
  projectNextBtn.addEventListener('click', () => {
    const groupList = projectGroups[currentActiveGroup] || Object.keys(projectScreenRegistry);
    currentActiveScreenIndex = (currentActiveScreenIndex + 1) % groupList.length;
    updateProjectLightboxContent();
  });
}

document.addEventListener('keydown', (e) => {
  const lightbox = document.getElementById('gouniLightbox');
  if (lightbox && lightbox.classList.contains('active')) {
    if (e.key === 'Escape') {
      closeProjectLightbox();
    } else if (e.key === 'ArrowLeft') {
      const groupList = projectGroups[currentActiveGroup] || Object.keys(projectScreenRegistry);
      currentActiveScreenIndex = (currentActiveScreenIndex - 1 + groupList.length) % groupList.length;
      updateProjectLightboxContent();
    } else if (e.key === 'ArrowRight') {
      const groupList = projectGroups[currentActiveGroup] || Object.keys(projectScreenRegistry);
      currentActiveScreenIndex = (currentActiveScreenIndex + 1) % groupList.length;
      updateProjectLightboxContent();
    }
  }
});

// Phone mockups visibility and entrance
const gouniPhonesStage = document.getElementById('gouniPhonesStage');
if (gouniPhonesStage) {
  const phoneMockups = gouniPhonesStage.querySelectorAll('.gouni-phone-mockup');
  phoneMockups.forEach(phone => {
    phone.style.opacity = '1';
  });
}

// 8. The Healing Circle Real Screen Switcher
const hcTabs = document.querySelectorAll('.hc-tab, .hc-thumb');
const hcMainImg = document.getElementById('hcMainScreen');
const hcCaption = document.getElementById('hcScreenCaption');

if (hcTabs.length && hcMainImg) {
  const hcScreens = {
    concept: {
      src: 'project_healing_circle_concept.svg',
      alt: 'The Healing Circle Concept Diagram & Ecosystem Architecture',
      caption: '<strong>Real Academic Artifact:</strong> Concentric Healing Circle architecture separating the inner physical recovery sanctuary (Debrief zones, micro-rituals, peer circles) from the outer organizational layer.'
    },
    interviews: {
      src: 'project_healing_circle_interviews.svg',
      alt: 'Primary Doctor Interviews & Clinical Personas',
      caption: '<strong>Primary Doctor Field Research:</strong> Qualitative interviews with Dr. Bhushan (Gastroenterology), Dr. Anushka (Pediatrics), and Dr. Vipul (Forensic Medicine) revealing empathy fatigue and need for non-judgmental decompression.'
    },
    rituals: {
      src: 'project_healing_circle_rituals.svg',
      alt: 'Physical Debrief Sanctuary & 4 Clinical Micro-Rituals',
      caption: '<strong>Sanctuary & Micro-Rituals:</strong> Sound-dampened restorative rooms featuring 2700K lighting, biophilic greens, 1-min vagus nerve breathing reset, and anonymous gratitude reflection stations.'
    },
    flow: {
      src: 'project_healing_circle_flow.svg',
      alt: '5-Stage Interaction Touchpoints & End-to-End Hospital Flow Map',
      caption: '<strong>End-to-End Hospital Flow:</strong> 5-stage transformation turning acute traumatic events into debrief pauses, peer reflection, and weekly hospital scheduling adjustments.'
    }
  };

  hcTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const screenKey = tab.dataset.screen;
      if (!hcScreens[screenKey]) return;

      document.querySelectorAll('.hc-tab, .hc-thumb').forEach(btn => {
        if (btn.dataset.screen === screenKey) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      hcMainImg.style.opacity = '0.2';
      setTimeout(() => {
        hcMainImg.src = hcScreens[screenKey].src;
        hcMainImg.alt = hcScreens[screenKey].alt;
        hcMainImg.style.opacity = '1';
        if (hcCaption) {
          hcCaption.innerHTML = hcScreens[screenKey].caption;
        }
      }, 150);
    });
  });
}

// 9. Interactive Figma Token & Component Sandbox (Both Homepage & Playground)
const initTokenSandbox = () => {
  const statePills = document.querySelectorAll('#statePills .sandbox-btn-pill');
  const colorSwatches = document.querySelectorAll('#colorSwatches .swatch-item-btn, #colorSwatches .swatch-circle');
  const densityPills = document.querySelectorAll('#densityPills .sandbox-btn-pill');
  const demoCard = document.getElementById('demoCard');
  const demoBtn = document.getElementById('sandboxDemoBtn');
  const demoTokenName = document.getElementById('demoTokenName');
  const demoStateBadge = document.getElementById('demoStateBadge');
  const demoHexBadge = document.getElementById('demoHexBadge');
  const demoBtnIcon = document.getElementById('demoBtnIcon');
  const demoBtnLabel = document.getElementById('demoBtnLabel');
  const demoBtnArrow = document.getElementById('demoBtnArrow');
  const inspectorCode = document.getElementById('inspectorCode');
  const copyCssBtn = document.getElementById('copyCssBtn');

  if (!demoCard || !demoBtn) return;

  let currentState = 'default';
  let currentColor = '#DF4A7A';
  let currentTokenName = '$color-chic-rose';
  let currentPadding = '14px 28px';

  const updateSandbox = () => {
    demoBtn.style.background = currentColor;
    demoBtn.style.padding = currentPadding;

    if (currentState === 'hover') {
      demoBtn.style.opacity = '0.92';
      demoBtn.style.transform = 'translateY(-3px)';
      demoBtn.style.boxShadow = `0 10px 28px ${currentColor}77`;
      demoBtn.style.cursor = 'pointer';
      if (demoStateBadge) demoStateBadge.textContent = 'STATE: HOVER';
      if (demoBtnLabel) demoBtnLabel.textContent = 'Explore Prototype';
      if (demoBtnIcon) demoBtnIcon.textContent = '↗';
      if (demoBtnArrow) demoBtnArrow.textContent = '→';
    } else if (currentState === 'active') {
      demoBtn.style.opacity = '1';
      demoBtn.style.transform = 'scale(0.96) translateY(1px)';
      demoBtn.style.boxShadow = `0 2px 6px ${currentColor}44`;
      demoBtn.style.cursor = 'pointer';
      if (demoStateBadge) demoStateBadge.textContent = 'STATE: ACTIVE';
      if (demoBtnLabel) demoBtnLabel.textContent = 'Pressed (Active)';
      if (demoBtnIcon) demoBtnIcon.textContent = '✓';
      if (demoBtnArrow) demoBtnArrow.textContent = '✓';
    } else if (currentState === 'loading') {
      demoBtn.style.opacity = '0.78';
      demoBtn.style.transform = 'none';
      demoBtn.style.boxShadow = 'none';
      demoBtn.style.cursor = 'wait';
      if (demoStateBadge) demoStateBadge.textContent = 'STATE: LOADING';
      if (demoBtnLabel) demoBtnLabel.textContent = 'Syncing Tokens...';
      if (demoBtnIcon) demoBtnIcon.textContent = '⟳';
      if (demoBtnArrow) demoBtnArrow.textContent = '...';
    } else if (currentState === 'disabled') {
      demoBtn.style.opacity = '0.40';
      demoBtn.style.transform = 'none';
      demoBtn.style.boxShadow = 'none';
      demoBtn.style.cursor = 'not-allowed';
      if (demoStateBadge) demoStateBadge.textContent = 'STATE: DISABLED';
      if (demoBtnLabel) demoBtnLabel.textContent = 'Action Disabled';
      if (demoBtnIcon) demoBtnIcon.textContent = '⊘';
      if (demoBtnArrow) demoBtnArrow.textContent = '—';
    } else {
      demoBtn.style.opacity = '1';
      demoBtn.style.transform = 'none';
      demoBtn.style.boxShadow = `0 4px 16px ${currentColor}55`;
      demoBtn.style.cursor = 'pointer';
      if (demoStateBadge) demoStateBadge.textContent = 'STATE: DEFAULT';
      if (demoBtnLabel) demoBtnLabel.textContent = 'Explore Prototype';
      if (demoBtnIcon) demoBtnIcon.textContent = '→';
      if (demoBtnArrow) demoBtnArrow.textContent = '→';
    }

    if (demoTokenName) {
      demoTokenName.textContent = currentTokenName;
    }

    if (demoHexBadge) {
      demoHexBadge.textContent = `HEX: ${currentColor.toUpperCase()}`;
    }

    if (inspectorCode) {
      inspectorCode.textContent = `/* Figma Design Token Spec */
.btn-primary {
  --btn-bg: ${currentColor};
  --btn-token: ${currentTokenName};
  padding: ${currentPadding};
  border-radius: 999px;
  font-family: 'DM Sans', -apple-system, sans-serif;
  font-weight: 600;
  border: 1px solid var(--line);
  box-shadow: 0 4px 16px rgba(56, 36, 62, 0.12);
  /* Active Variant State: ${currentState} */
}

/* State Pseudo-class */
.btn-primary:${currentState === 'hover' ? 'hover' : currentState === 'active' ? 'active' : currentState === 'disabled' ? 'disabled' : 'focus'} {
  transform: ${currentState === 'hover' ? 'translateY(-3px)' : currentState === 'active' ? 'scale(0.96)' : 'none'};
  opacity: ${currentState === 'disabled' ? '0.40' : currentState === 'loading' ? '0.78' : '1'};
}`;
    }
  };

  const setState = (st) => {
    currentState = st;
    statePills.forEach(p => {
      if (p.dataset.state === st) p.classList.add('active');
      else p.classList.remove('active');
    });
    updateSandbox();
  };

  statePills.forEach(pill => {
    pill.addEventListener('click', () => {
      setState(pill.dataset.state);
    });
  });

  colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      colorSwatches.forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
      currentColor = swatch.dataset.color;
      currentTokenName = `$color-${swatch.dataset.token}-primary`;
      updateSandbox();
    });
  });

  densityPills.forEach(pill => {
    pill.addEventListener('click', () => {
      densityPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const d = pill.dataset.density;
      if (d === 'compact') currentPadding = '10px 20px';
      else if (d === 'spacious') currentPadding = '18px 36px';
      else currentPadding = '14px 28px';
      updateSandbox();
    });
  });

  // Direct Two-Way Component Interactions on Stage Button
  demoBtn.addEventListener('mouseenter', () => {
    if (currentState === 'default') {
      setState('hover');
    }
  });

  demoBtn.addEventListener('mouseleave', () => {
    if (currentState === 'hover') {
      setState('default');
    }
  });

  demoBtn.addEventListener('mousedown', () => {
    if (currentState !== 'disabled' && currentState !== 'loading') {
      setState('active');
    }
  });

  demoBtn.addEventListener('mouseup', () => {
    if (currentState === 'active') {
      setState('hover');
    }
  });

  // Copy CSS Action
  if (copyCssBtn && inspectorCode) {
    copyCssBtn.addEventListener('click', () => {
      const codeText = inspectorCode.textContent;
      navigator.clipboard.writeText(codeText).then(() => {
        copyCssBtn.classList.add('copied');
        const originalHtml = copyCssBtn.innerHTML;
        copyCssBtn.innerHTML = '<span>✓ Copied!</span>';
        if (typeof showToast === 'function') {
          showToast('CSS Token Spec copied to clipboard!');
        }
        setTimeout(() => {
          copyCssBtn.classList.remove('copied');
          copyCssBtn.innerHTML = originalHtml;
        }, 2200);
      }).catch(() => {
        if (typeof showToast === 'function') {
          showToast('Code copied to clipboard!');
        }
      });
    });
  }

  updateSandbox();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTokenSandbox);
} else {
  initTokenSandbox();
}

// 11. Page Entrance Transition
const markPageLoaded = () => {
  document.body.classList.add('page-loaded');
};
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', markPageLoaded);
} else {
  markPageLoaded();
}

// 12. Hero Portrait Interactive Parallax & 3D Tilt
const heroSection = document.getElementById('hero');
const portraitCard = document.querySelector('.portrait-editorial-card');
if (heroSection && portraitCard && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let heroTargetX = 0, heroTargetY = 0;
  let heroCurrentX = 0, heroCurrentY = 0;
  let isHoveringHero = false;

  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    heroTargetX = normX * 14;
    heroTargetY = normY * 12;
    isHoveringHero = true;
  });

  heroSection.addEventListener('mouseleave', () => {
    heroTargetX = 0;
    heroTargetY = 0;
    isHoveringHero = false;
  });

  const updateHeroParallax = () => {
    heroCurrentX += (heroTargetX - heroCurrentX) * 0.1;
    heroCurrentY += (heroTargetY - heroCurrentY) * 0.1;
    if (Math.abs(heroCurrentX) > 0.05 || Math.abs(heroCurrentY) > 0.05 || isHoveringHero) {
      portraitCard.style.transform = `perspective(1000px) rotateY(${heroCurrentX * 0.45}deg) rotateX(${-heroCurrentY * 0.45}deg) translate3d(${heroCurrentX * 0.4}px, ${heroCurrentY * 0.4}px, 0)`;
    } else {
      portraitCard.style.transform = '';
    }
    requestAnimationFrame(updateHeroParallax);
  };
  requestAnimationFrame(updateHeroParallax);
}

// 13. Playground Lab Image Interactive Cursor Response
const playgroundCards = document.querySelectorAll('.playground-card');
if (playgroundCards.length && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  playgroundCards.forEach(card => {
    const previewImg = card.querySelector('.playground-preview-frame img');
    if (!previewImg) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      previewImg.style.transform = `scale(1.06) translate3d(${normX * 6}px, ${normY * 6}px, 0)`;
    });

    card.addEventListener('mouseleave', () => {
      previewImg.style.transform = '';
    });
  });
}

// 14. Staggered Scroll Reveal Animations
const revealElements = document.querySelectorAll('.project-editorial-card, .skills-category-card, .timeline-card, .passion-card, .playground-card, .section-header');
if ('IntersectionObserver' in window && revealElements.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach((el, index) => {
    el.classList.add('reveal-on-scroll');
    el.style.setProperty('--stagger', (index % 4).toString());
    observer.observe(el);
  });
}

// 15. Accessible Restrained Interactions
// (Particle bursts removed to preserve editorial studio focus)

// 16. Smooth Offset Scroll for On-Page Anchor Links
document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      const navHeight = 80;
      const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    }
  });
});
