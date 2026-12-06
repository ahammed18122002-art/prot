/* ECHO Portfolio — consolidated JavaScript. */

/* Theme bootstrap */
(function(){
      try {
        const s = localStorage.getItem('theme');
        const d = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', s || (d ? 'dark' : 'light'));
      } catch(e) {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    })();

/* Main portfolio and admin application */
if (['index','admin'].includes(document.body?.dataset.page)) {
const MASTER_STORAGE_KEY = 'echo_md_ahmed_master_v1';
const FALLBACK_MASTER = {
  "settings": {
    "brandName": "MD Ahammed",
    "agencyName": "ECHO Cybersecurity & Digital Services",
    "agencyShort": "ECHO",
    "logo": "1.jpg",
    "profilePhoto": "2.jpg",
    "coverPhoto": "3.jpg",
    "footerText": "© 2027 MD Ahammed · ECHO Cybersecurity & Digital Services. All rights reserved.",
    "footerTagline": "Securing digital infrastructure & crafting modern web experiences."
  },
  "profile": {
    "name": "MD Ahammed",
    "eyebrow": "CYBERSECURITY & DIGITAL SERVICES",
    "coverHeadline": "Securing Digital Assets. Building Modern Web Solutions.",
    "tagline": "Cybersecurity Specialist · Web Developer · Digital Solutions Strategist",
    "location": "Bangladesh (Available Worldwide)",
    "availability": "Available for Projects",
    "shortIntro": "Welcome to my professional space. I specialize in web application security, vulnerability assessment, WordPress hardening, OSINT intelligence, and full-cycle digital solutions under ECHO Cybersecurity & Digital Services.",
    "website": "yourwebsite.com",
    "email": "hello@example.com",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile"
  },
  "about": {
    "headline": "Bridging Offensive Security Awareness with Resilient Digital Craftsmanship",
    "summary": "I am MD Ahammed, founder of ECHO Cybersecurity & Digital Services. My work focuses on helping individuals, creators, and growing businesses protect their web presence, recover compromised assets, and launch clean, reliable digital platforms.",
    "background": "With hands-on experience across web development, server environments, WordPress ecosystems, and security auditing, I approach every project with an attacker-informed defensive mindset. Whether auditing a web application for vulnerabilities, cleaning malware, or building a high-converting site from scratch, clarity and technical precision remain my top priorities.",
    "goals": "My goal is to make practical cybersecurity hygiene, structured OSINT research, and dependable digital execution accessible to businesses and professionals without unnecessary complexity or empty promises.",
    "highlights": [
      {
        "title": "Security-First Web Engineering",
        "description": "Designing and developing responsive websites built with clean architecture, hardened configurations, and performance in mind."
      },
      {
        "title": "Malware Remediation & Hardening",
        "description": "Diagnosing compromised WordPress installations, removing malicious payloads, patching entry points, and implementing layered defenses."
      },
      {
        "title": "OSINT & Digital Exposure Analysis",
        "description": "Conducting structured open-source intelligence reviews to help clients understand and reduce their public attack surface."
      },
      {
        "title": "End-to-End Digital Operations",
        "description": "Providing dependable administrative, document conversion, media editing, and business advertising assistance."
      }
    ]
  },
  "skills": [
    "Vulnerability Assessment (VAPT)",
    "Website Security",
    "WordPress Hardening",
    "Malware Removal",
    "OSINT Intelligence",
    "Web Development",
    "Security Auditing",
    "Digital Strategy",
    "Media & Design"
  ],
  "contact": {
    "email": "hello@example.com",
    "phone": "+880 1XXX-XXXXXX (Update in Admin)",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile",
    "location": "Bangladesh · Remote Worldwide",
    "responseTime": "Typically responds within a few hours",
    "note": "Reach out via WhatsApp, Messenger, or Email to discuss security audits, website recovery, web development, or digital support."
  },
  "socialLinks": [
    {
      "id": "soc-1",
      "platform": "GitHub",
      "handle": "@your-username",
      "url": "https://github.com/your-username",
      "icon": "fa-brands fa-github"
    },
    {
      "id": "soc-2",
      "platform": "LinkedIn",
      "handle": "MD Ahammed",
      "url": "https://www.linkedin.com/in/your-profile",
      "icon": "fa-brands fa-linkedin"
    },
    {
      "id": "soc-3",
      "platform": "Facebook",
      "handle": "ECHO Cybersecurity & Digital Services",
      "url": "https://facebook.com/your-profile",
      "icon": "fa-brands fa-facebook"
    }
  ],
  "posts": [
    {
      "id": "post-welcome-1",
      "title": "Welcome to ECHO Cybersecurity & Digital Services",
      "description": "Welcome to my official portfolio and digital services hub. Here I share technical updates, security insights, web development showcases, and service announcements. Click 'MD' in the top-left header anytime to open the Admin Panel and manage all site content via master.json.",
      "date": "2026-11-20",
      "image": "3.jpg",
      "tags": [
        "ECHO",
        "Cybersecurity",
        "Portfolio",
        "Web Development"
      ],
      "codeUrl": "https://github.com/your-username",
      "contactUrl": "contact.html"
    },
    {
      "id": "post-vapt-2",
      "title": "Web Application Security & WordPress Hardening Checklist",
      "description": "A structured approach to securing modern web properties: principle of least privilege, strict input validation, HTTP security headers, file integrity monitoring, and proactive vulnerability assessments before deployment.",
      "date": "2026-11-15",
      "image": "",
      "tags": [
        "VAPT",
        "WordPress Security",
        "Security Auditing"
      ],
      "codeUrl": "",
      "contactUrl": "services.html"
    }
  ],
  "services": [
    {
      "id": "srv-1",
      "category": "Cybersecurity",
      "title": "Vulnerability Assessment and Penetration Testing (VAPT)",
      "description": "Systematic identification and verification of security weaknesses across web applications and digital assets with actionable remediation guidance.",
      "icon": "fa-solid fa-shield-halved",
      "features": [
        "OWASP Top 10 Testing",
        "Detailed Risk Report",
        "Remediation Roadmap"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80",
      "details": "Includes passive and active reconnaissance, manual OWASP Top 10 verification, business logic testing, CVSS severity scoring, and a step-by-step developer remediation guide."
    },
    {
      "id": "srv-2",
      "category": "Cybersecurity",
      "title": "Professional Website Security",
      "description": "Comprehensive protection setup including firewall configuration, SSL/TLS enforcement, secure headers, and continuous hardening best practices.",
      "icon": "fa-solid fa-lock",
      "features": [
        "WAF & DNS Protection",
        "HTTP Security Headers",
        "Access Control Audit"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=900&q=80",
      "details": "Covers Cloudflare/WAF rule tuning, HTTPS/HSTS enforcement, Content-Security-Policy & X-Frame-Options headers, and server hardening."
    },
    {
      "id": "srv-3",
      "category": "Cybersecurity",
      "title": "WordPress Malware Removal",
      "description": "Thorough inspection and cleanup of infected WordPress core files, themes, plugins, and databases to restore clean site operation.",
      "icon": "fa-solid fa-bug-slash",
      "features": [
        "Backdoor & Shell Removal",
        "Database Sanitization",
        "Post-Cleanup Hardening"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=900&q=80",
      "details": "Full file-by-file core integrity verification, obfuscated PHP backdoor cleanup, database injection scrubbing, and post-recovery firewall setup."
    },
    {
      "id": "srv-4",
      "category": "Cybersecurity",
      "title": "Recover Hacked Websites",
      "description": "Incident response assistance to regain control of compromised websites, patch exploited entry points, and assist with blacklist review requests.",
      "icon": "fa-solid fa-kit-medical",
      "features": [
        "Incident Triage",
        "Entry-Point Patching",
        "Safe Restoration"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80",
      "details": "Rapid containment of defaced or blacklisted websites, credential rotation, vulnerability patching, and Google Safe Browsing reconsideration support."
    },
    {
      "id": "srv-5",
      "category": "Cybersecurity",
      "title": "WordPress Security Hardening",
      "description": "Locking down administrative endpoints, file permissions, login security, and plugin configurations to reduce attack surface.",
      "icon": "fa-solid fa-server",
      "features": [
        "Login & 2FA Hardening",
        "File Permission Lockdown",
        "Security Policy Setup"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80",
      "details": "Secures wp-config.php, disables XML-RPC/file editing, enforces strong 2FA authentication, and applies least-privilege directory permissions."
    },
    {
      "id": "srv-6",
      "category": "Cybersecurity",
      "title": "OSINT and Digital Exposure Intelligence",
      "description": "Ethical open-source intelligence assessment to discover publicly exposed metadata, leaked credentials, and digital footprint risks.",
      "icon": "fa-solid fa-magnifying-glass-chart",
      "features": [
        "Public Footprint Mapping",
        "Exposure Assessment",
        "Privacy Recommendations"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=900&q=80",
      "details": "Maps exposed subdomains, public repositories, breach exposure indicators, and metadata leaks with actionable privacy mitigation steps."
    },
    {
      "id": "srv-7",
      "category": "Cybersecurity",
      "title": "Security Auditing",
      "description": "In-depth configuration and architecture review of websites, hosting panels, and digital workflows against security standards.",
      "icon": "fa-solid fa-clipboard-check",
      "features": [
        "Configuration Review",
        "Vulnerability Prioritization",
        "Executive Summary"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      "details": "Holistic audit of DNS, SSL/TLS ciphers, hosting access controls, CMS plugins, and operational security posture."
    },
    {
      "id": "srv-8",
      "category": "Web and Digital Services",
      "title": "Website Design and Development",
      "description": "Modern, fast, mobile-first websites and portfolios engineered with clean HTML5, CSS3, JavaScript, or CMS platforms.",
      "icon": "fa-solid fa-code",
      "features": [
        "Responsive UI/UX",
        "SEO-Ready Structure",
        "Performance Optimization"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
      "details": "Custom responsive frontend and CMS builds engineered for fast Core Web Vitals, clean semantic HTML, dark/light theme support, and SEO readiness."
    },
    {
      "id": "srv-9",
      "category": "Web and Digital Services",
      "title": "Web Hosting Assistance",
      "description": "Guidance and technical setup for domain configuration, DNS records, SSL certificates, migrations, and hosting optimization.",
      "icon": "fa-solid fa-cloud-arrow-up",
      "features": [
        "Domain & DNS Setup",
        "Site Migration",
        "SSL & Speed Tuning"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
      "details": "End-to-end cPanel/VPS setup, domain & DNS routing (A, CNAME, MX, SPF/DKIM), zero-downtime migrations, and SSL activation."
    },
    {
      "id": "srv-10",
      "category": "Web and Digital Services",
      "title": "Social Account Recovery Assistance",
      "description": "Step-by-step technical guidance and official appeal preparation to help recover compromised or locked social media accounts.",
      "icon": "fa-solid fa-user-shield",
      "features": [
        "Official Appeal Guidance",
        "Security Checkup",
        "2FA Recovery Setup"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=900&q=80",
      "details": "Structured recovery checklist, identity verification preparation, official platform appeal formatting, and post-recovery 2FA lockdown."
    },
    {
      "id": "srv-11",
      "category": "Web and Digital Services",
      "title": "Meta Verification Assistance",
      "description": "Eligibility review, profile readiness checklist, and documentation preparation support for Meta verification applications.",
      "icon": "fa-solid fa-circle-check",
      "features": [
        "Profile Readiness Audit",
        "Documentation Checklist",
        "Application Guidance"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80",
      "details": "Evaluates notability, profile completeness, two-factor security, and official documentation requirements prior to submission."
    },
    {
      "id": "srv-12",
      "category": "Web and Digital Services",
      "title": "Business Advertising",
      "description": "Structured digital ad campaign setup, audience targeting, and creative presentation to help businesses reach relevant customers.",
      "icon": "fa-solid fa-bullhorn",
      "features": [
        "Campaign Setup",
        "Audience Targeting",
        "Creative Ad Copy"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      "details": "Sets up Meta and search ad funnels, audience segmentation, conversion tracking pixels, and high-clarity ad visuals."
    },
    {
      "id": "srv-13",
      "category": "General Digital Services",
      "title": "Microsoft Word & Excel",
      "description": "Professional document formatting, structured spreadsheets, formulas, reports, and clean business templates.",
      "icon": "fa-solid fa-file-excel",
      "features": [
        "Formatted Reports",
        "Dynamic Spreadsheets",
        "Data Organization"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=900&q=80",
      "details": "Creates executive Word reports, automated Excel trackers with formulas/charts, and standardized business documentation."
    },
    {
      "id": "srv-14",
      "category": "General Digital Services",
      "title": "Photo & Video Editing",
      "description": "Clean visual retouching, background refinement, social media graphics, and engaging short-form or promotional video edits.",
      "icon": "fa-solid fa-photo-film",
      "features": [
        "Color & Retouching",
        "Social Media Cuts",
        "Brand Consistency"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80",
      "details": "Delivers portrait retouching, social media promotional graphics, clean color grading, and crisp short-form video cuts."
    },
    {
      "id": "srv-15",
      "category": "General Digital Services",
      "title": "Logo & Advertisement Design",
      "description": "Distinctive brand marks and high-clarity promotional banners crafted for digital platforms and print materials.",
      "icon": "fa-solid fa-pen-nib",
      "features": [
        "Brand Identity Marks",
        "Promotional Banners",
        "High-Res Exports"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80",
      "details": "Designs memorable brand emblems, social banners, and marketing creatives in high-resolution web and print formats."
    },
    {
      "id": "srv-16",
      "category": "General Digital Services",
      "title": "PDF to Word & Excel Conversion",
      "description": "Accurate conversion of static PDF files into clean, editable Word documents and structured Excel spreadsheets.",
      "icon": "fa-solid fa-file-export",
      "features": [
        "Layout Preservation",
        "Table Extraction",
        "Manual Accuracy Check"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
      "details": "Preserves tables, typography, and multi-column formatting when converting PDFs into editable DOCX and XLSX files."
    },
    {
      "id": "srv-17",
      "category": "General Digital Services",
      "title": "Virtual Assistant, Research & Data Entry",
      "description": "Reliable online research, structured data entry, email management, and day-to-day administrative support.",
      "icon": "fa-solid fa-headset",
      "features": [
        "Online Research",
        "Accurate Data Entry",
        "Email & Admin Support"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=900&q=80",
      "details": "Provides structured web research, CRM/spreadsheet data entry, inbox triage, and ongoing operational support."
    }
  ],
  "certificates": [],
  "photos": [
    {
      "id": "photo-1",
      "title": "ECHO Brand Identity",
      "description": "Official emblem for ECHO Cybersecurity & Digital Services.",
      "image": "1.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-2",
      "title": "MD Ahammed — Portrait",
      "description": "Founder & Cybersecurity Specialist at ECHO Cybersecurity & Digital Services.",
      "image": "2.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-3",
      "title": "ECHO Digital Workspace Banner",
      "description": "Cybersecurity and modern web engineering visual banner.",
      "image": "3.jpg",
      "date": "2026-11-20"
    }
  ],
  "agency": {
    "name": "ECHO Cybersecurity & Digital Services",
    "tagline": "Resilient Security. Modern Web Craftsmanship. Reliable Digital Execution.",
    "intro": "ECHO Cybersecurity & Digital Services is a specialized independent digital practice led by MD Ahammed. We combine practical cybersecurity defense, web engineering, and everyday digital operations into one cohesive, dependable service experience.",
    "mission": "To empower businesses, creators, and professionals with secure web platforms, transparent security assessments, and dependable digital support—delivered with integrity, precision, and clear communication.",
    "whyChoose": [
      {
        "title": "Security-First Mindset",
        "description": "Every website, audit, and digital workflow is approached with proactive risk awareness and clean technical standards."
      },
      {
        "title": "Honest, Realistic Guidance",
        "description": "No exaggerated claims or false guarantees—only transparent diagnostics, documented findings, and practical solutions."
      },
      {
        "title": "Unified Technical & Creative Support",
        "description": "From vulnerability assessments and malware cleanup to web development, design, and admin support under one roof."
      },
      {
        "title": "Direct Communication",
        "description": "Work directly with the practitioner handling your project for faster clarity, accountability, and tailored execution."
      }
    ],
    "process": [
      {
        "step": "01",
        "title": "Discovery & Scope",
        "description": "We review your current website, security concern, or digital project requirements to define clear objectives."
      },
      {
        "step": "02",
        "title": "Assessment & Architecture",
        "description": "Conducting structured security analysis, technical planning, or creative layout preparation tailored to your goals."
      },
      {
        "step": "03",
        "title": "Execution & Hardening",
        "description": "Implementing fixes, building responsive interfaces, or completing digital deliverables with rigorous quality checks."
      },
      {
        "step": "04",
        "title": "Delivery & Ongoing Guidance",
        "description": "Providing clear documentation, post-delivery walkthroughs, and actionable recommendations for long-term resilience."
      }
    ],
    "highlights": [
      {
        "title": "Web Vulnerability & Hardening Audits",
        "category": "Cybersecurity",
        "description": "Structured security reviews identifying misconfigurations, outdated components, and exposure risks before attackers do."
      },
      {
        "title": "Compromised WordPress Recovery",
        "category": "Incident Response",
        "description": "End-to-end malware removal, backdoor cleanup, and defensive hardening for business and personal WordPress sites."
      },
      {
        "title": "Custom Portfolio & Agency Web Platforms",
        "category": "Web Development",
        "description": "Fast, responsive, JSON-powered websites designed for clarity, dark/light adaptability, and effortless maintenance."
      }
    ]
  },
  "serviceCategories": [
    "Cybersecurity",
    "Web and Digital Services",
    "General Digital Services"
  ]
};

const $ = id => document.getElementById(id);
const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

function normalizeEmail(raw) {
  return String(raw ?? '').trim().replace(/^mailto:/i, '').trim();
}

function normalizeWhatsappUrl(raw) {
  const val = String(raw ?? '').trim();
  if (!val) return '';
  if (/^https?:\/\//i.test(val)) return val;
  if (/^(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com|whatsapp\.com)\//i.test(val)) {
    return `https://${val}`;
  }
  const digits = val.replace(/[^\d]/g, '');
  if (digits.length >= 6) return `https://wa.me/${digits}`;
  return val;
}

function normalizeMessengerUrl(raw) {
  const val = String(raw ?? '').trim();
  if (!val) return '';
  if (/^https?:\/\//i.test(val)) return val;
  if (/^(m\.me|www\.messenger\.com|messenger\.com|facebook\.com|www\.facebook\.com|fb\.com)\//i.test(val)) {
    return `https://${val}`;
  }
  const handle = val.replace(/^@+/, '').replace(/^\/+/, '');
  return handle ? `https://m.me/${handle}` : '';
}

function normalizeExternalUrl(raw) {
  const val = String(raw ?? '').trim();
  if (!val) return '';
  if (/^(https?:\/\/|mailto:|tel:|#|\.?\/?[a-zA-Z0-9_\-./ %()]+\.(html|pdf))/i.test(val)) {
    return val;
  }
  if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/i.test(val)) {
    return `https://${val}`;
  }
  return val;
}

function safeHref(url) {
  const u = normalizeExternalUrl(url);
  if (!u) return '#';
  if (/^(https?:\/\/|mailto:|tel:|#|\.?\/?[a-zA-Z0-9_\-./ %()]+\.(html|pdf))/i.test(u)) {
    return safe(u);
  }
  return '#';
}

function saveLocalMaster(data) {
  try {
    localStorage.setItem(MASTER_STORAGE_KEY, JSON.stringify(data));
  } catch (e) {}
}

function getLocalMaster() {
  try {
    const raw = localStorage.getItem(MASTER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (e) {
    return null;
  }
}

function normalizeMaster(raw) {
  const base = JSON.parse(JSON.stringify(FALLBACK_MASTER));
  if (!raw || typeof raw !== 'object') return base;
  return {
    settings: { ...base.settings, ...(raw.settings || {}) },
    profile: { ...base.profile, ...(raw.profile || {}) },
    about: {
      ...base.about,
      ...(raw.about || {}),
      highlights: Array.isArray(raw.about?.highlights) ? raw.about.highlights : base.about.highlights
    },
    skills: Array.isArray(raw.skills) ? raw.skills : base.skills,
    contact: { ...base.contact, ...(raw.contact || {}) },
    socialLinks: Array.isArray(raw.socialLinks) ? raw.socialLinks : base.socialLinks,
    posts: Array.isArray(raw.posts) ? raw.posts : base.posts,
    serviceCategories: Array.isArray(raw.serviceCategories) && raw.serviceCategories.length
      ? raw.serviceCategories
      : [...new Set([...(base.serviceCategories || []), ...((Array.isArray(raw.services) ? raw.services : base.services).map(s => s.category).filter(Boolean))])],
    services: Array.isArray(raw.services) ? raw.services : base.services,
    certificates: Array.isArray(raw.certificates) ? raw.certificates : base.certificates,
    photos: Array.isArray(raw.photos) ? raw.photos : base.photos,
    agency: {
      ...base.agency,
      ...(raw.agency || {}),
      whyChoose: Array.isArray(raw.agency?.whyChoose) ? raw.agency.whyChoose : base.agency.whyChoose,
      process: Array.isArray(raw.agency?.process) ? raw.agency.process : base.agency.process,
      highlights: Array.isArray(raw.agency?.highlights) ? raw.agency.highlights : base.agency.highlights
    }
  };
}

const MASTER_DIRTY_KEY = 'echo_md_ahammed_dirty_v1';

async function syncMasterToServer(data) {
  saveLocalMaster(data);
  try { localStorage.setItem(MASTER_DIRTY_KEY, '1'); } catch (e) {}
  return false;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

async function uploadImageAsset(file, kind) {
  return readFileAsDataUrl(file);
}

async function loadMasterData(preferLocalForAdmin = false) {
  const local = getLocalMaster();
  let isDirty = false;
  try { isDirty = localStorage.getItem(MASTER_DIRTY_KEY) === '1'; } catch (e) {}
  if (preferLocalForAdmin && local && isDirty) {
    return normalizeMaster(local);
  }
  if (window.location.protocol !== 'file:') {
    try {
      const res = await fetch(`master.json?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        const normalized = normalizeMaster(data);
        saveLocalMaster(normalized);
        return normalized;
      }
    } catch (e) {}
  }
  if (local) return normalizeMaster(local);
  const fallback = normalizeMaster(FALLBACK_MASTER);
  saveLocalMaster(fallback);
  return fallback;
}

/* =========================================================
   1. THEME SYSTEM (Device Preference + Manual Toggle)
   ========================================================= */
function initTheme() {
  const toggleBtn = $('themeToggle');
  const iconWrap = $('themeIconWrap');
  const media = window.matchMedia('(prefers-color-scheme: dark)');

  function applyUI(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (iconWrap) {
      iconWrap.innerHTML = theme === 'dark'
        ? '<i class="fa-solid fa-moon"></i>'
        : '<i class="fa-solid fa-sun"></i>';
    }
  }

  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  const initialTheme = saved || (media.matches ? 'dark' : 'light');
  applyUI(initialTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch (e) {}
      applyUI(next);
    });
  }

  media.addEventListener('change', e => {
    let manual = null;
    try { manual = localStorage.getItem('theme'); } catch (err) {}
    if (!manual) {
      applyUI(e.matches ? 'dark' : 'light');
    }
  });
}

/* =========================================================
   2. HOMEPAGE RENDERER (index.html)
   ========================================================= */
async function initHomepage() {
  const postsContainer = $('postsContainer');
  if (!postsContainer) return;

  const master = await loadMasterData(false);
  const { settings, profile, skills, contact, socialLinks, posts, services, certificates, photos, agency } = master;

  // Apply dynamic Profile Picture, Cover Photo & Brand Logo
  const profileImgSrc = settings.profilePhoto || '2.jpg';
  const coverImgSrc = settings.coverPhoto || '3.jpg';
  const logoImgSrc = settings.logo || '1.jpg';
  document.querySelectorAll('.avatar-img').forEach(el => { el.src = profileImgSrc; });
  document.querySelectorAll('.brand-logo-img, .agency-box-head img').forEach(el => { el.src = logoImgSrc; });
  const coverEl = document.querySelector('.cover');
  if (coverEl && coverImgSrc) {
    const safeCover = String(coverImgSrc).replace(/["'()\\\n\r]/g, '');
    coverEl.style.setProperty('--cover-image', `url("${safeCover}")`);
  }
  if (window.echoMotion && typeof window.echoMotion.applyVisuals === 'function') {
    window.echoMotion.applyVisuals(settings);
  }

  const syncedEmail = normalizeEmail(contact.email || profile.email || '');
  const syncedWhatsapp = normalizeWhatsappUrl(contact.whatsapp || profile.whatsapp || '');
  const syncedMessenger = normalizeMessengerUrl(contact.messenger || profile.messenger || '');
  const syncedLocation = contact.location || profile.location || '';

  if ($('heroEyebrow')) $('heroEyebrow').textContent = profile.eyebrow || 'CYBERSECURITY & DIGITAL SERVICES';
  if ($('coverHeadline')) $('coverHeadline').textContent = profile.coverHeadline || '';
  if ($('profileName')) $('profileName').textContent = profile.name || 'MD Ahammed';
  if ($('profileTagline')) $('profileTagline').textContent = profile.tagline || '';
  if ($('introCopy')) $('introCopy').textContent = profile.shortIntro || '';
  if ($('availabilityText')) $('availabilityText').textContent = profile.availability || 'Available';
  if ($('infoLocation')) $('infoLocation').textContent = syncedLocation;
  if ($('infoEmail')) $('infoEmail').textContent = syncedEmail;
  if ($('infoWebsite')) $('infoWebsite').textContent = profile.website || '';
  if ($('footerText')) $('footerText').textContent = settings.footerText || '';
  if ($('footerTagline')) $('footerTagline').textContent = settings.footerTagline || '';

  if ($('btnWhatsapp')) $('btnWhatsapp').href = safeHref(syncedWhatsapp);
  if ($('btnMessenger')) $('btnMessenger').href = safeHref(syncedMessenger);
  if ($('btnEmail')) $('btnEmail').href = safeHref(syncedEmail ? `mailto:${syncedEmail}` : '#');

  if ($('skillChips')) {
    $('skillChips').innerHTML = skills.map(sk => `<span>${safe(sk)}</span>`).join('');
  }

  // Featured Services Strip
  const featStrip = $('featuredServicesStrip');
  if (featStrip) {
    const featured = services.filter(s => s.featured).slice(0, 3);
    const listToShow = featured.length ? featured : services.slice(0, 3);
    featStrip.innerHTML = listToShow.map(s => `
      <a class="feat-service-card" href="services.html">
        <div class="feat-top">
          <span class="feat-cat">${safe(s.category)}</span>
          <i class="${safe(s.icon || 'fa-solid fa-shield-halved')}" style="color:var(--blue)"></i>
        </div>
        <h3>${safe(s.title)}</h3>
        <p>${safe(s.description)}</p>
      </a>
    `).join('');
  }

  // Sidebar: Services Preview
  if ($('homeServicesPreview')) {
    $('homeServicesPreview').innerHTML = services.slice(0, 4).map(s => `
      <a class="mini-card" href="services.html">
        <div class="mini-icon-box"><i class="${safe(s.icon || 'fa-solid fa-shield-halved')}"></i></div>
        <div class="mini-card-body">
          <div class="mini-card-title">${safe(s.title)}</div>
          <div class="mini-card-sub">${safe(s.category)}</div>
        </div>
      </a>
    `).join('');
  }

  // Sidebar: Certificates Preview
  if ($('homeCertsCount')) {
    $('homeCertsCount').textContent = certificates.length ? `(${certificates.length})` : '';
  }
  if ($('homeCertsPreview')) {
    $('homeCertsPreview').innerHTML = certificates.length
      ? certificates.map(c => {
          const hasPdf = Boolean(c.pdfUrl && String(c.pdfUrl).trim());
          const hasImg = Boolean(c.image && String(c.image).trim());
          const href = hasPdf ? safeHref(c.pdfUrl) : (hasImg ? safe(c.image) : 'certificates.html');
          const targetAttr = (hasPdf || hasImg) ? ' target="_blank" rel="noopener"' : '';
          return `
          <a class="mini-card cert-mini-card" href="${href}"${targetAttr} title="${safe(c.title)} — View Certificate">
            <img class="mini-cert-thumb" src="${safe(c.image || '1.jpg')}" alt="${safe(c.title)}" loading="lazy" referrerPolicy="no-referrer">
            <div class="mini-card-body">
              <div class="mini-card-title">${safe(c.title)}</div>
              <div class="mini-card-sub">${safe(c.issuer)} · ${safe(c.date)}</div>
            </div>
            <i class="fa-solid fa-certificate cert-mini-pdf-icon" aria-hidden="true"></i>
          </a>
        `;
        }).join('')
      : `<div style="padding:14px 12px;border-radius:12px;border:1px dashed var(--line);color:var(--muted);font-size:12.5px;line-height:1.5;text-align:center;">No certificates added yet. Manage credentials anytime from the <a href="admin.html" style="color:var(--blue);font-weight:700;text-decoration:none;">Admin Panel</a>.</div>`;
  }

  // Sidebar: Photos Preview
  if ($('homePhotosPreview')) {
    $('homePhotosPreview').innerHTML = photos.slice(0, 6).map(ph => `
      <a href="photos.html" title="${safe(ph.title)}">
        <img src="${safe(ph.image || '1.jpg')}" alt="${safe(ph.title)}">
      </a>
    `).join('');
  }

  // Sidebar: Agency Box
  if ($('homeAgencyIntro')) $('homeAgencyIntro').textContent = agency.intro || '';
  if ($('homeAgencyTagline')) $('homeAgencyTagline').textContent = agency.tagline || '';

  // Sidebar & Mobile Profile: Social Links & Quick Meta
  if ($('mobLocation')) $('mobLocation').textContent = syncedLocation;
  if ($('mobAvailability')) $('mobAvailability').textContent = profile.availability || 'Available';
  if ($('mobAgencyName')) $('mobAgencyName').textContent = settings.agencyName || 'ECHO Cybersecurity & Digital Services';

  const socialHtml = socialLinks.map(soc => `
      <a href="${safeHref(soc.url)}" target="_blank" rel="noopener">
        <i class="${safe(soc.icon || 'fa-solid fa-link')}"></i>
        <span>${safe(soc.platform)}</span>
      </a>
    `).join('');

  if ($('homeSocialLinks')) {
    $('homeSocialLinks').innerHTML = socialHtml;
  }
  if ($('mobileSocialLinks')) {
    $('mobileSocialLinks').innerHTML = socialHtml;
  }

  // Feed Posts + Live Search
  const countEl = $('postCount');
  const searchInput = $('postSearch');
  const noResults = $('noResults');

  function renderPosts(list) {
    if (countEl) countEl.textContent = `${list.length} ${list.length === 1 ? 'post' : 'posts'}`;
    if (!list.length) {
      postsContainer.innerHTML = '';
      if (noResults) noResults.hidden = false;
      return;
    }
    if (noResults) noResults.hidden = true;

    postsContainer.innerHTML = list.map(p => {
      const hasCode = Boolean(p.codeUrl && p.codeUrl.trim());
      const hasContact = Boolean(p.contactUrl && p.contactUrl.trim());
      return `
        <article class="panel post-card">
          <div class="post-meta">
            <img class="post-avatar" src="${safe(settings.profilePhoto || '2.jpg')}" alt="${safe(profile.name)}">
            <div>
              <div class="post-author">${safe(profile.name)} · <span style="color:var(--cyan);font-weight:600;">ECHO</span></div>
              <div class="post-date">${safe(p.date || '')}</div>
            </div>
          </div>
          <h3 class="post-title">${safe(p.title)}</h3>
          <p class="post-description">${safe(p.description)}</p>
          ${p.image ? `<img class="post-image" src="${safe(p.image)}" alt="${safe(p.title)}">` : ''}
          ${Array.isArray(p.tags) && p.tags.length ? `<div class="post-tags">${p.tags.map(t => `<span>${safe(t)}</span>`).join('')}</div>` : ''}
          ${(hasCode || hasContact) ? `
            <div class="post-footer">
              ${hasCode ? `<a class="post-action-btn btn-code" href="${safeHref(p.codeUrl)}" target="_blank" rel="noopener"><i class="fa-solid fa-code"></i> View Code</a>` : ''}
              ${hasContact ? `<a class="post-action-btn btn-contact" href="${safeHref(p.contactUrl)}"><i class="fa-solid fa-paper-plane"></i> Inquire / Contact</a>` : ''}
            </div>
          ` : ''}
        </article>
      `;
    }).join('');
  }

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      const q = e.target.value.toLowerCase().trim();
      const filtered = posts.filter(p =>
        (p.title || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (Array.isArray(p.tags) && p.tags.some(t => t.toLowerCase().includes(q)))
      );
      renderPosts(filtered);
    });
  }

  renderPosts(posts);
}

/* =========================================================
   3. ADMIN PANEL CONTROLLER (admin.html)
   ========================================================= */
async function initAdminPanel() {
  const adminRoot = $('adminApp');
  if (!adminRoot) return;

  let master = await loadMasterData(true);
  let editState = { posts: -1, services: -1, certificates: -1, photos: -1, highlights: -1, whyChoose: -1, process: -1, social: -1 };

  function showStatus(msg) {
    const bar = $('adminStatusBar');
    const txt = $('adminStatusText');
    if (bar && txt) {
      txt.textContent = msg;
      bar.classList.add('show');
    }
  }

  function persist(msg) {
    saveLocalMaster(master);
    refreshAllUI();
    if (window.echoMotion && typeof window.echoMotion.applyAll === 'function') {
      window.echoMotion.applyAll(master);
    }
    if (msg) showStatus(msg);
    syncMasterToServer(master);
  }

  // Module Navigation
  document.querySelectorAll('[data-module-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-module-btn');
      document.querySelectorAll('[data-module-btn]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.module-section').forEach(sec => {
        sec.classList.toggle('active', sec.id === `mod-${target}`);
      });
    });
  });

  // Search filter inside Admin lists
  const adminSearch = $('adminGlobalSearch');
  if (adminSearch) {
    adminSearch.addEventListener('input', e => {
      const q = e.target.value.toLowerCase().trim();
      document.querySelectorAll('.crud-item').forEach(item => {
        item.style.display = item.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }

  // Download the complete master.json file for manual GitHub upload.
  // Export complete master.json
  const exportBtn = $('exportMasterBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      saveLocalMaster(master);
      const jsonStr = JSON.stringify(master, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'master.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 200);
      try { localStorage.removeItem(MASTER_DIRTY_KEY); } catch (e) {}
      showStatus('Downloaded master.json. Upload it to GitHub to publish your changes.');
    });
  }

  /* --- MODULE 1: POSTS --- */
  const postForm = $('adminPostForm');
  if (postForm) {
    $('pDate').value = new Date().toISOString().slice(0, 10);
    postForm.addEventListener('submit', e => {
      e.preventDefault();
      const item = {
        id: editState.posts >= 0 ? master.posts[editState.posts].id : `post-${Date.now()}`,
        title: $('pTitle').value.trim(),
        description: $('pDesc').value.trim(),
        date: $('pDate').value,
        image: $('pImage').value.trim(),
        tags: $('pTags').value.split(',').map(x => x.trim()).filter(Boolean),
        codeUrl: $('pCode').value.trim(),
        contactUrl: $('pContact').value.trim()
      };
      if (editState.posts >= 0) {
        master.posts[editState.posts] = item;
        editState.posts = -1;
        $('pSubmitBtn').textContent = 'Add Post';
        persist('Post updated!');
      } else {
        master.posts.unshift(item);
        persist('New post added!');
      }
      postForm.reset();
      $('pDate').value = new Date().toISOString().slice(0, 10);
    });
  }

  /* --- MODULE 2: SERVICES & CATEGORIES --- */
  const addServiceCatBtn = $('addServiceCatBtn');
  if (addServiceCatBtn) {
    addServiceCatBtn.addEventListener('click', () => {
      const inp = $('newServiceCatInput');
      const val = inp ? inp.value.trim() : '';
      if (!val) return;
      if (!Array.isArray(master.serviceCategories)) master.serviceCategories = [];
      if (master.serviceCategories.some(c => c.toLowerCase() === val.toLowerCase())) {
        alert('This service category already exists.');
        return;
      }
      master.serviceCategories.push(val);
      inp.value = '';
      persist(`Service category "${val}" added!`);
    });
  }

  const srvForm = $('adminServiceForm');
  if (srvForm) {
    srvForm.addEventListener('submit', e => {
      e.preventDefault();
      const item = {
        id: editState.services >= 0 ? master.services[editState.services].id : `srv-${Date.now()}`,
        category: $('sCategory').value,
        title: $('sTitle').value.trim(),
        description: $('sDesc').value.trim(),
        details: $('sDetails') ? $('sDetails').value.trim() : '',
        image: ($('sImage') && $('sImage').value.trim()) ? $('sImage').value.trim() : '3.jpg',
        icon: $('sIcon').value.trim() || 'fa-solid fa-shield-halved',
        features: $('sFeatures').value.split(',').map(x => x.trim()).filter(Boolean),
        featured: $('sFeatured').checked
      };
      if (editState.services >= 0) {
        master.services[editState.services] = item;
        editState.services = -1;
        $('sSubmitBtn').textContent = 'Add Service';
        persist('Service updated!');
      } else {
        master.services.unshift(item);
        persist('New service added!');
      }
      srvForm.reset();
    });
  }

  /* --- MODULE 3: CERTIFICATES --- */
  const certForm = $('adminCertForm');
  if (certForm) {
    certForm.addEventListener('submit', e => {
      e.preventDefault();
      const existing = editState.certificates >= 0 ? master.certificates[editState.certificates] : null;
      const item = {
        id: existing ? existing.id : `cert-${Date.now()}`,
        title: $('cTitle').value.trim(),
        issuer: $('cIssuer').value.trim(),
        date: $('cDate').value,
        category: existing?.category || 'Cybersecurity',
        description: $('cDesc').value.trim(),
        image: $('cImage').value.trim() || '1.jpg',
        pdfUrl: existing?.pdfUrl || '',
        verifyUrl: $('cVerify').value.trim(),
        serial: existing?.serial || ''
      };
      if (editState.certificates >= 0) {
        master.certificates[editState.certificates] = item;
        editState.certificates = -1;
        $('cSubmitBtn').textContent = 'Add Certificate';
        persist('Certificate updated!');
      } else {
        master.certificates.unshift(item);
        persist('New certificate added!');
      }
      certForm.reset();
    });
  }

  /* --- MODULE 4: PHOTOS --- */
  const photoForm = $('adminPhotoForm');
  if (photoForm) {
    photoForm.addEventListener('submit', e => {
      e.preventDefault();
      const item = {
        id: editState.photos >= 0 ? master.photos[editState.photos].id : `photo-${Date.now()}`,
        title: $('phTitle').value.trim(),
        description: $('phDesc').value.trim(),
        image: $('phImage').value.trim(),
        date: $('phDate').value || new Date().toISOString().slice(0, 10)
      };
      if (editState.photos >= 0) {
        master.photos[editState.photos] = item;
        editState.photos = -1;
        $('phSubmitBtn').textContent = 'Add Photo';
        persist('Photo updated!');
      } else {
        master.photos.unshift(item);
        persist('New photo added!');
      }
      photoForm.reset();
    });
  }

  /* --- MODULE 5: AGENCY --- */
  const agencyCoreForm = $('adminAgencyCoreForm');
  if (agencyCoreForm) {
    agencyCoreForm.addEventListener('submit', e => {
      e.preventDefault();
      master.agency.name = $('agName').value.trim();
      master.agency.tagline = $('agTagline').value.trim();
      master.agency.intro = $('agIntro').value.trim();
      master.agency.mission = $('agMission').value.trim();
      persist('Agency core profile saved!');
    });
  }

  const agencyItemForm = $('adminAgencyItemForm');
  if (agencyItemForm) {
    agencyItemForm.addEventListener('submit', e => {
      e.preventDefault();
      const kind = $('agItemKind').value;
      const title = $('agItemTitle').value.trim();
      const desc = $('agItemDesc').value.trim();
      const extra = $('agItemExtra').value.trim();

      if (kind === 'whyChoose') {
        const obj = { title, description: desc };
        if (editState.whyChoose >= 0) { master.agency.whyChoose[editState.whyChoose] = obj; editState.whyChoose = -1; }
        else master.agency.whyChoose.push(obj);
      } else if (kind === 'process') {
        const obj = { step: extra || `0${master.agency.process.length + 1}`, title, description: desc };
        if (editState.process >= 0) { master.agency.process[editState.process] = obj; editState.process = -1; }
        else master.agency.process.push(obj);
      } else if (kind === 'highlights') {
        const obj = { title, category: extra || 'Project', description: desc };
        if (editState.highlights >= 0) { master.agency.highlights[editState.highlights] = obj; editState.highlights = -1; }
        else master.agency.highlights.push(obj);
      }
      agencyItemForm.reset();
      $('agItemSubmitBtn').textContent = 'Save Agency Item';
      persist('Agency item saved!');
    });
  }

  /* --- MODULE 6: PROFILE PICTURES, COVER PHOTO, ABOUT & SKILLS --- */
  function updateAdminMediaPreview(profileUrl, coverUrl) {
    const pSrc = (profileUrl || master.settings.profilePhoto || '2.jpg').trim();
    const cSrc = (coverUrl || master.settings.coverPhoto || '3.jpg').trim();
    if ($('adminAvatarPreview')) $('adminAvatarPreview').src = pSrc;
    const sidebarAvatar = document.querySelector('.admin-brand-card img');
    if (sidebarAvatar) sidebarAvatar.src = pSrc;
    if ($('adminCoverPreview')) {
      const safeCss = cSrc.replace(/["'()\\\n\r]/g, '');
      $('adminCoverPreview').style.backgroundImage = `url("${safeCss}")`;
    }
    document.querySelectorAll('[data-preset-target="profile"]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.presetSrc === pSrc);
    });
    document.querySelectorAll('[data-preset-target="cover"]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.presetSrc === cSrc);
    });
  }

  const uploadProfileBtn = $('uploadProfilePhotoBtn');
  const profileFileInput = $('profilePhotoFile');
  if (uploadProfileBtn && profileFileInput) {
    uploadProfileBtn.addEventListener('click', () => profileFileInput.click());
    profileFileInput.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showStatus('Please choose a valid image file (JPG, PNG, WebP, or GIF).');
        return;
      }
      uploadProfileBtn.disabled = true;
      try {
        const uploadedUrl = await uploadImageAsset(file, 'profile');
        master.settings.profilePhoto = uploadedUrl;
        if ($('prPhotoInput')) $('prPhotoInput').value = uploadedUrl;
        persist('Profile picture updated and saved!');
      } catch (err) {
        showStatus('Failed to upload profile picture. Please try another image.');
      } finally {
        uploadProfileBtn.disabled = false;
        profileFileInput.value = '';
      }
    });
  }

  const uploadCoverBtn = $('uploadCoverPhotoBtn');
  const coverFileInput = $('coverPhotoFile');
  if (uploadCoverBtn && coverFileInput) {
    uploadCoverBtn.addEventListener('click', () => coverFileInput.click());
    coverFileInput.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showStatus('Please choose a valid image file (JPG, PNG, WebP, or GIF).');
        return;
      }
      uploadCoverBtn.disabled = true;
      try {
        const uploadedUrl = await uploadImageAsset(file, 'cover');
        master.settings.coverPhoto = uploadedUrl;
        if ($('prCoverInput')) $('prCoverInput').value = uploadedUrl;
        persist('Cover photo updated and saved!');
      } catch (err) {
        showStatus('Failed to upload cover photo. Please try another image.');
      } finally {
        uploadCoverBtn.disabled = false;
        coverFileInput.value = '';
      }
    });
  }

  if ($('prPhotoInput')) {
    $('prPhotoInput').addEventListener('input', e => {
      updateAdminMediaPreview(e.target.value.trim(), $('prCoverInput')?.value.trim());
    });
  }
  if ($('prCoverInput')) {
    $('prCoverInput').addEventListener('input', e => {
      updateAdminMediaPreview($('prPhotoInput')?.value.trim(), e.target.value.trim());
    });
  }

  document.querySelectorAll('[data-preset-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.presetTarget;
      const src = btn.dataset.presetSrc;
      if (!src) return;
      if (target === 'profile') {
        master.settings.profilePhoto = src;
        if ($('prPhotoInput')) $('prPhotoInput').value = src;
        persist(`Profile picture changed to ${src}!`);
      } else if (target === 'cover') {
        master.settings.coverPhoto = src;
        if ($('prCoverInput')) $('prCoverInput').value = src;
        persist(`Cover photo changed to ${src}!`);
      }
    });
  });

  if ($('resetProfilePhotoBtn')) {
    $('resetProfilePhotoBtn').addEventListener('click', () => {
      master.settings.profilePhoto = '2.jpg';
      if ($('prPhotoInput')) $('prPhotoInput').value = '2.jpg';
      persist('Profile picture reset to default (2.jpg).');
    });
  }

  if ($('resetCoverPhotoBtn')) {
    $('resetCoverPhotoBtn').addEventListener('click', () => {
      master.settings.coverPhoto = '3.jpg';
      if ($('prCoverInput')) $('prCoverInput').value = '3.jpg';
      persist('Cover photo reset to default (3.jpg).');
    });
  }

  if ($('saveBrandingPhotosBtn')) {
    $('saveBrandingPhotosBtn').addEventListener('click', () => {
      const nextProfile = ($('prPhotoInput')?.value || '').trim() || '2.jpg';
      const nextCover = ($('prCoverInput')?.value || '').trim() || '3.jpg';
      master.settings.profilePhoto = nextProfile;
      master.settings.coverPhoto = nextCover;
      persist('Profile picture & cover photo saved!');
    });
  }

  const profileForm = $('adminProfileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', e => {
      e.preventDefault();
      master.profile.name = $('prName').value.trim();
      master.profile.eyebrow = $('prEyebrow').value.trim();
      master.profile.coverHeadline = $('prCoverHeadline').value.trim();
      master.profile.tagline = $('prTagline').value.trim();
      master.profile.location = $('prLocation').value.trim();
      if (master.profile.location) {
        master.contact.location = master.profile.location;
      }
      master.profile.availability = $('prAvail').value.trim();
      master.profile.website = $('prWebsite').value.trim();
      master.profile.shortIntro = $('prShortIntro').value.trim();

      master.about.headline = $('abHeadline').value.trim();
      master.about.summary = $('abSummary').value.trim();
      master.about.background = $('abBackground').value.trim();
      master.about.goals = $('abGoals').value.trim();
      persist('Profile & About information updated!');
    });
  }

  const addSkillBtn = $('addSkillBtn');
  if (addSkillBtn) {
    addSkillBtn.addEventListener('click', () => {
      const val = $('newSkillInput').value.trim();
      if (!val) return;
      master.skills.push(val);
      $('newSkillInput').value = '';
      persist('Skill badge added!');
    });
  }

  /* --- MODULE 7: CONTACT & SOCIAL LINKS --- */
  const contactForm = $('adminContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const nextEmail = normalizeEmail($('ctEmail').value);
      const nextPhone = $('ctPhone').value.trim();
      const nextWhatsapp = normalizeWhatsappUrl($('ctWhatsapp').value);
      const nextMessenger = normalizeMessengerUrl($('ctMessenger').value);
      const nextLocation = $('ctLocation').value.trim();
      const nextResponse = $('ctResponse').value.trim();
      const nextNote = $('ctNote').value.trim();

      master.contact.email = nextEmail;
      master.profile.email = nextEmail;
      master.contact.phone = nextPhone;
      master.contact.whatsapp = nextWhatsapp;
      master.profile.whatsapp = nextWhatsapp;
      master.contact.messenger = nextMessenger;
      master.profile.messenger = nextMessenger;
      master.contact.location = nextLocation;
      if (nextLocation) master.profile.location = nextLocation;
      master.contact.responseTime = nextResponse;
      master.contact.note = nextNote;

      persist('Contact details updated and automatically synced across all pages!');
    });
  }

  const socialForm = $('adminSocialForm');
  if (socialForm) {
    socialForm.addEventListener('submit', e => {
      e.preventDefault();
      const item = {
        id: editState.social >= 0 ? master.socialLinks[editState.social].id : `soc-${Date.now()}`,
        platform: $('socPlatform').value.trim(),
        handle: $('socHandle').value.trim(),
        url: normalizeExternalUrl($('socUrl').value.trim()),
        icon: $('socIcon').value.trim() || 'fa-solid fa-link'
      };
      if (editState.social >= 0) {
        master.socialLinks[editState.social] = item;
        editState.social = -1;
        $('socSubmitBtn').textContent = 'Add Social Link';
        persist('Social link updated and synced across all pages!');
      } else {
        master.socialLinks.push(item);
        persist('Social link added and synced across all pages!');
      }
      socialForm.reset();
    });
  }

  // Delegated Edit / Delete actions across all CRUD lists
  adminRoot.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const type = btn.dataset.type;
    const idx = Number(btn.dataset.index);

    if (action === 'delete') {
      if (!confirm('Are you sure you want to delete this item?')) return;
      if (type === 'posts') master.posts.splice(idx, 1);
      else if (type === 'services') master.services.splice(idx, 1);
      else if (type === 'certificates') master.certificates.splice(idx, 1);
      else if (type === 'photos') master.photos.splice(idx, 1);
      else if (type === 'whyChoose') master.agency.whyChoose.splice(idx, 1);
      else if (type === 'process') master.agency.process.splice(idx, 1);
      else if (type === 'highlights') master.agency.highlights.splice(idx, 1);
      else if (type === 'social') master.socialLinks.splice(idx, 1);
      else if (type === 'skill') master.skills.splice(idx, 1);
      else if (type === 'serviceCat') {
        if (master.serviceCategories.length <= 1) {
          alert('At least one service category must remain.');
          return;
        }
        master.serviceCategories.splice(idx, 1);
      }
      persist('Item deleted.');
    } else if (action === 'edit') {
      if (type === 'posts') {
        const p = master.posts[idx];
        $('pTitle').value = p.title || '';
        $('pDesc').value = p.description || '';
        $('pDate').value = p.date || '';
        $('pImage').value = p.image || '';
        $('pTags').value = (p.tags || []).join(', ');
        $('pCode').value = p.codeUrl || '';
        $('pContact').value = p.contactUrl || '';
        editState.posts = idx;
        $('pSubmitBtn').textContent = 'Update Post';
        $('pTitle').focus();
      } else if (type === 'services') {
        const s = master.services[idx];
        $('sCategory').value = s.category || 'Cybersecurity';
        $('sTitle').value = s.title || '';
        $('sDesc').value = s.description || '';
        if ($('sDetails')) $('sDetails').value = s.details || '';
        if ($('sImage')) $('sImage').value = s.image || '3.jpg';
        $('sIcon').value = s.icon || '';
        $('sFeatures').value = (s.features || []).join(', ');
        $('sFeatured').checked = Boolean(s.featured);
        editState.services = idx;
        $('sSubmitBtn').textContent = 'Update Service';
        $('sTitle').focus();
      } else if (type === 'certificates') {
        const c = master.certificates[idx];
        $('cTitle').value = c.title || '';
        $('cIssuer').value = c.issuer || '';
        $('cDate').value = c.date || '';
        $('cDesc').value = c.description || '';
        $('cImage').value = c.image || '';
        $('cVerify').value = c.verifyUrl || '';
        editState.certificates = idx;
        $('cSubmitBtn').textContent = 'Update Certificate';
        $('cTitle').focus();
      } else if (type === 'photos') {
        const ph = master.photos[idx];
        $('phTitle').value = ph.title || '';
        $('phDesc').value = ph.description || '';
        $('phImage').value = ph.image || '';
        $('phDate').value = ph.date || '';
        editState.photos = idx;
        $('phSubmitBtn').textContent = 'Update Photo';
        $('phTitle').focus();
      } else if (type === 'whyChoose' || type === 'process' || type === 'highlights') {
        const item = master.agency[type][idx];
        $('agItemKind').value = type;
        $('agItemTitle').value = item.title || '';
        $('agItemDesc').value = item.description || '';
        $('agItemExtra').value = item.step || item.category || '';
        editState[type] = idx;
        $('agItemSubmitBtn').textContent = 'Update Agency Item';
        $('agItemTitle').focus();
      } else if (type === 'social') {
        const soc = master.socialLinks[idx];
        $('socPlatform').value = soc.platform || '';
        $('socHandle').value = soc.handle || '';
        $('socUrl').value = soc.url || '';
        $('socIcon').value = soc.icon || '';
        editState.social = idx;
        $('socSubmitBtn').textContent = 'Update Social Link';
        $('socPlatform').focus();
      }
    }
  });

  function refreshAllUI() {
    const agencyCount = (master.agency.whyChoose?.length || 0) + (master.agency.process?.length || 0) + (master.agency.highlights?.length || 0);

    // Dashboard stats & sidebar badges
    if ($('statPosts')) $('statPosts').textContent = master.posts.length;
    if ($('statServices')) $('statServices').textContent = master.services.length;
    if ($('statCerts')) $('statCerts').textContent = master.certificates.length;
    if ($('statPhotos')) $('statPhotos').textContent = master.photos.length;
    if ($('statAgency')) $('statAgency').textContent = agencyCount;

    if ($('badgePosts')) $('badgePosts').textContent = master.posts.length;
    if ($('badgeServices')) $('badgeServices').textContent = master.services.length;
    if ($('badgeCerts')) $('badgeCerts').textContent = master.certificates.length;
    if ($('badgePhotos')) $('badgePhotos').textContent = master.photos.length;
    if ($('badgeAgency')) $('badgeAgency').textContent = agencyCount;
    if ($('badgeSocial')) $('badgeSocial').textContent = master.socialLinks.length;

    // Posts list
    if ($('adminPostList')) {
      $('adminPostList').innerHTML = master.posts.map((p, i) => `
        <div class="crud-item">
          <div class="crud-item-info">
            <div class="crud-item-title">${safe(p.title)}</div>
            <div class="crud-item-meta">${safe(p.date || 'No date')} · ${(p.tags || []).map(safe).join(', ')}</div>
          </div>
          <div class="crud-item-actions">
            <button type="button" class="button button-soft" data-action="edit" data-type="posts" data-index="${i}"><i class="fa-solid fa-pen"></i> Edit</button>
            <button type="button" class="button button-danger" data-action="delete" data-type="posts" data-index="${i}"><i class="fa-solid fa-trash"></i> Delete</button>
          </div>
        </div>
      `).join('') || '<p class="muted small">No posts yet.</p>';
    }

    // Service Categories pills & select dropdown
    const allCats = Array.isArray(master.serviceCategories) && master.serviceCategories.length
      ? master.serviceCategories
      : [...new Set(master.services.map(s => s.category).filter(Boolean))];
    if ($('adminServiceCatList')) {
      $('adminServiceCatList').innerHTML = allCats.map((cat, i) => `
        <span class="tag-pill">${safe(cat)} <button type="button" data-action="delete" data-type="serviceCat" data-index="${i}" title="Remove Category">×</button></span>
      `).join('');
    }
    if ($('sCategory')) {
      const prevVal = $('sCategory').value;
      $('sCategory').innerHTML = allCats.map(cat => `<option value="${safe(cat)}">${safe(cat)}</option>`).join('');
      if (prevVal && allCats.includes(prevVal)) $('sCategory').value = prevVal;
    }

    // Services list
    if ($('adminServiceList')) {
      $('adminServiceList').innerHTML = master.services.map((s, i) => `
        <div class="crud-item">
          <div class="crud-item-info">
            <div class="crud-item-title">${safe(s.title)} ${s.featured ? '<span style="color:var(--cyan);font-size:11px;">[Featured]</span>' : ''}</div>
            <div class="crud-item-meta">${safe(s.category)} · ${safe(s.description.slice(0, 90))}...</div>
          </div>
          <div class="crud-item-actions">
            <button type="button" class="button button-soft" data-action="edit" data-type="services" data-index="${i}"><i class="fa-solid fa-pen"></i> Edit</button>
            <button type="button" class="button button-danger" data-action="delete" data-type="services" data-index="${i}"><i class="fa-solid fa-trash"></i> Delete</button>
          </div>
        </div>
      `).join('') || '<p class="muted small">No services yet.</p>';
    }

    // Certificates list
    if ($('adminCertList')) {
      $('adminCertList').innerHTML = master.certificates.map((c, i) => `
        <div class="crud-item">
          <div class="crud-item-info">
            <div class="crud-item-title">${safe(c.title)}</div>
            <div class="crud-item-meta">${safe(c.issuer)} · ${safe(c.date)} · Image: ${safe(c.image)}</div>
          </div>
          <div class="crud-item-actions">
            <button type="button" class="button button-soft" data-action="edit" data-type="certificates" data-index="${i}"><i class="fa-solid fa-pen"></i> Edit</button>
            <button type="button" class="button button-danger" data-action="delete" data-type="certificates" data-index="${i}"><i class="fa-solid fa-trash"></i> Delete</button>
          </div>
        </div>
      `).join('') || '<p class="muted small">No certificates yet.</p>';
    }

    // Photos list
    if ($('adminPhotoList')) {
      $('adminPhotoList').innerHTML = master.photos.map((ph, i) => `
        <div class="crud-item">
          <div class="crud-item-info">
            <div class="crud-item-title">${safe(ph.title)}</div>
            <div class="crud-item-meta">File: ${safe(ph.image)} · ${safe(ph.description)}</div>
          </div>
          <div class="crud-item-actions">
            <button type="button" class="button button-soft" data-action="edit" data-type="photos" data-index="${i}"><i class="fa-solid fa-pen"></i> Edit</button>
            <button type="button" class="button button-danger" data-action="delete" data-type="photos" data-index="${i}"><i class="fa-solid fa-trash"></i> Delete</button>
          </div>
        </div>
      `).join('') || '<p class="muted small">No photos yet.</p>';
    }

    // Agency core inputs + items list
    if ($('agName')) {
      $('agName').value = master.agency.name || '';
      $('agTagline').value = master.agency.tagline || '';
      $('agIntro').value = master.agency.intro || '';
      $('agMission').value = master.agency.mission || '';
    }
    if ($('adminAgencyList')) {
      const rows = [];
      (master.agency.whyChoose || []).forEach((w, i) => rows.push({ kind: 'whyChoose', label: 'Why Choose Us', title: w.title, sub: w.description, i }));
      (master.agency.process || []).forEach((pr, i) => rows.push({ kind: 'process', label: `Process Step ${pr.step}`, title: pr.title, sub: pr.description, i }));
      (master.agency.highlights || []).forEach((hl, i) => rows.push({ kind: 'highlights', label: `Highlight (${hl.category})`, title: hl.title, sub: hl.description, i }));

      $('adminAgencyList').innerHTML = rows.map(r => `
        <div class="crud-item">
          <div class="crud-item-info">
            <div class="crud-item-title"><span style="color:var(--cyan);font-size:11px;">[${safe(r.label)}]</span> ${safe(r.title)}</div>
            <div class="crud-item-meta">${safe(r.sub)}</div>
          </div>
          <div class="crud-item-actions">
            <button type="button" class="button button-soft" data-action="edit" data-type="${r.kind}" data-index="${r.i}"><i class="fa-solid fa-pen"></i> Edit</button>
            <button type="button" class="button button-danger" data-action="delete" data-type="${r.kind}" data-index="${r.i}"><i class="fa-solid fa-trash"></i> Delete</button>
          </div>
        </div>
      `).join('') || '<p class="muted small">No agency items yet.</p>';
    }

    // Profile Picture & Cover Photo Preview + Inputs
    if ($('prPhotoInput')) $('prPhotoInput').value = master.settings.profilePhoto || '2.jpg';
    if ($('prCoverInput')) $('prCoverInput').value = master.settings.coverPhoto || '3.jpg';
    if ($('adminPreviewName')) $('adminPreviewName').textContent = master.profile.name || 'MD Ahammed';
    if ($('adminPreviewTagline')) $('adminPreviewTagline').textContent = master.profile.tagline || '';
    updateAdminMediaPreview(master.settings.profilePhoto, master.settings.coverPhoto);

    // Profile & About inputs + Skills
    if ($('prName')) {
      $('prName').value = master.profile.name || '';
      $('prEyebrow').value = master.profile.eyebrow || '';
      $('prCoverHeadline').value = master.profile.coverHeadline || '';
      $('prTagline').value = master.profile.tagline || '';
      $('prLocation').value = master.profile.location || '';
      $('prAvail').value = master.profile.availability || '';
      $('prWebsite').value = master.profile.website || '';
      $('prShortIntro').value = master.profile.shortIntro || '';

      $('abHeadline').value = master.about.headline || '';
      $('abSummary').value = master.about.summary || '';
      $('abBackground').value = master.about.background || '';
      $('abGoals').value = master.about.goals || '';
    }
    if ($('adminSkillList')) {
      $('adminSkillList').innerHTML = master.skills.map((sk, i) => `
        <span class="tag-pill">${safe(sk)} <button type="button" data-action="delete" data-type="skill" data-index="${i}" title="Remove">×</button></span>
      `).join('');
    }

    // Contact & Social
    if ($('ctEmail')) {
      $('ctEmail').value = master.contact.email || '';
      $('ctPhone').value = master.contact.phone || '';
      $('ctWhatsapp').value = master.contact.whatsapp || '';
      $('ctMessenger').value = master.contact.messenger || '';
      $('ctLocation').value = master.contact.location || '';
      $('ctResponse').value = master.contact.responseTime || '';
      $('ctNote').value = master.contact.note || '';
    }
    if ($('adminSocialList')) {
      $('adminSocialList').innerHTML = master.socialLinks.map((soc, i) => `
        <div class="crud-item">
          <div class="crud-item-info">
            <div class="crud-item-title">${safe(soc.platform)} (${safe(soc.handle)})</div>
            <div class="crud-item-meta">${safe(soc.url)}</div>
          </div>
          <div class="crud-item-actions">
            <button type="button" class="button button-soft" data-action="edit" data-type="social" data-index="${i}"><i class="fa-solid fa-pen"></i> Edit</button>
            <button type="button" class="button button-danger" data-action="delete" data-type="social" data-index="${i}"><i class="fa-solid fa-trash"></i> Delete</button>
          </div>
        </div>
      `).join('') || '<p class="muted small">No social links yet.</p>';
    }
  }

  refreshAllUI();
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHomepage();
  initAdminPanel();
});

/* === ECHO GLOBAL SYNC & HOME 3D CONSOLIDATED === */
/* =========================================================
   ECHO — Global Brand, Contact & Social Auto-Sync Engine
   Keeps Profile Photo, Cover Photo, Logo, Email, WhatsApp,
   Messenger, Phone, Location & Social Links 100% synced
   automatically across every page of the website.
   Animations live exclusively on the Home page (home.js).
   ========================================================= */
(function () {
  const MASTER_KEY = 'echo_md_ahmed_master_v1';
  const DIRTY_KEY = 'echo_md_ahammed_dirty_v1';

  function escHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));
  }

  function normalizeEmail(raw) {
    return String(raw ?? '').trim().replace(/^mailto:/i, '').trim();
  }

  function normalizeWhatsappUrl(raw) {
    const val = String(raw ?? '').trim();
    if (!val) return '';
    if (/^https?:\/\//i.test(val)) return val;
    if (/^(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com|whatsapp\.com)\//i.test(val)) {
      return `https://${val}`;
    }
    const digits = val.replace(/[^\d]/g, '');
    if (digits.length >= 6) {
      return `https://wa.me/${digits}`;
    }
    return val;
  }

  function normalizeMessengerUrl(raw) {
    const val = String(raw ?? '').trim();
    if (!val) return '';
    if (/^https?:\/\//i.test(val)) return val;
    if (/^(m\.me|www\.messenger\.com|messenger\.com|facebook\.com|www\.facebook\.com|fb\.com)\//i.test(val)) {
      return `https://${val}`;
    }
    const handle = val.replace(/^@+/, '').replace(/^\/+/, '');
    return handle ? `https://m.me/${handle}` : '';
  }

  function normalizeExternalUrl(raw) {
    const val = String(raw ?? '').trim();
    if (!val) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\.?\/?[a-zA-Z0-9_\-./ %()]+\.(html|pdf))/i.test(val)) {
      return val;
    }
    if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/i.test(val)) {
      return `https://${val}`;
    }
    return '#';
  }

  function applyGlobalBrandVisuals(settings) {
    if (!settings) return;
    const profileSrc = settings.profilePhoto || '2.jpg';
    const coverSrc = settings.coverPhoto || '3.jpg';
    const logoSrc = settings.logo || '1.jpg';

    document.querySelectorAll('.avatar-img, .about-portrait, .post-avatar, .admin-brand-card img').forEach((img) => {
      if (img && profileSrc) img.src = profileSrc;
    });

    document.querySelectorAll('.brand-logo-img, .agency-box-head img, .agency-emblem-box img').forEach((img) => {
      if (img && logoSrc) img.src = logoSrc;
    });

    const coverEl = document.querySelector('.cover');
    if (coverEl && coverSrc) {
      const safeCssUrl = String(coverSrc).replace(/["'()\\\n\r]/g, '');
      coverEl.style.setProperty('--cover-image', `url("${safeCssUrl}")`);
    }

    if (settings.footerText) {
      const ft = document.getElementById('footerText');
      if (ft) ft.textContent = settings.footerText;
    }
    if (settings.footerTagline) {
      const ftTag = document.getElementById('footerTagline');
      if (ftTag) ftTag.textContent = settings.footerTagline;
    }
  }

  function applyGlobalContactAndSocial(master) {
    if (!master || typeof master !== 'object') return;
    const contact = master.contact || {};
    const profile = master.profile || {};
    const socialLinks = Array.isArray(master.socialLinks) ? master.socialLinks : [];

    const email = normalizeEmail(contact.email || profile.email || '');
    const mailtoHref = email ? `mailto:${email}` : '#';
    const waHref = normalizeWhatsappUrl(contact.whatsapp || profile.whatsapp || '');
    const msgHref = normalizeMessengerUrl(contact.messenger || profile.messenger || '');
    const phone = String(contact.phone || '').trim();
    const location = String(contact.location || profile.location || '').trim();
    const responseTime = String(contact.responseTime || '').trim();
    const note = String(contact.note || '').trim();

    if (email) {
      window.__ECHO_CONTACT_EMAIL__ = email;
    }

    // 1. Update EVERY WhatsApp link across all pages
    if (waHref) {
      const waNodes = document.querySelectorAll(
        '#btnWhatsapp, #srvWaBtn, #ctWaBtn, [data-contact="whatsapp"], a[href*="wa.me"], a[href*="whatsapp.com"]'
      );
      waNodes.forEach((a) => {
        if (a && a.tagName === 'A') a.setAttribute('href', waHref);
      });
    }

    // 2. Update EVERY Messenger link across all pages
    if (msgHref) {
      const msgNodes = document.querySelectorAll(
        '#btnMessenger, #ctMsgBtn, [data-contact="messenger"], a[href*="m.me/"], a[href*="messenger.com"]'
      );
      msgNodes.forEach((a) => {
        if (a && a.tagName === 'A') a.setAttribute('href', msgHref);
      });
    }

    // 3. Update EVERY Email link across all pages
    if (email) {
      const mailNodes = document.querySelectorAll(
        '#btnEmail, #ctMailBtn, [data-contact="email"], a[href^="mailto:"]'
      );
      mailNodes.forEach((a) => {
        if (a && a.tagName === 'A') a.setAttribute('href', mailtoHref);
      });
    }

    // 4. Update Contact text displays across Home & Contact pages
    const textBindings = [
      ['infoEmail', email],
      ['dispEmail', email],
      ['dispPhone', phone],
      ['dispLocation', location],
      ['infoLocation', location],
      ['mobLocation', location],
      ['dispResponse', responseTime],
      ['contactNote', note],
    ];
    textBindings.forEach(([id, value]) => {
      if (!value) return;
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    });

    // 5. Update Social Links containers on Home & Contact pages
    if (Array.isArray(master.socialLinks)) {
      const homeSocialHtml = socialLinks
        .map((soc) => {
          const href = normalizeExternalUrl(soc.url);
          return `
            <a href="${escHtml(href)}" target="_blank" rel="noopener">
              <i class="${escHtml(soc.icon || 'fa-solid fa-link')}"></i>
              <span>${escHtml(soc.platform || 'Link')}</span>
            </a>
          `;
        })
        .join('');

      const homeSocialEl = document.getElementById('homeSocialLinks');
      if (homeSocialEl) homeSocialEl.innerHTML = homeSocialHtml;

      const mobSocialEl = document.getElementById('mobileSocialLinks');
      if (mobSocialEl) mobSocialEl.innerHTML = homeSocialHtml;

      const contactSocialEl = document.getElementById('contactSocialList');
      if (contactSocialEl) {
        contactSocialEl.innerHTML = socialLinks
          .map((soc) => {
            const href = normalizeExternalUrl(soc.url);
            return `
              <a href="${escHtml(href)}" target="_blank" rel="noopener">
                <span><i class="${escHtml(soc.icon || 'fa-solid fa-link')}" style="color:var(--blue);margin-right:8px;"></i> ${escHtml(soc.platform || 'Link')} (${escHtml(soc.handle || '')})</span>
                <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px;color:var(--muted);"></i>
              </a>
            `;
          })
          .join('');
      }
    }
  }

  function applyGlobalMasterSync(master) {
    if (!master || typeof master !== 'object') return;
    if (master.settings) applyGlobalBrandVisuals(master.settings);
    applyGlobalContactAndSocial(master);
  }

  function readLocalMaster() {
    try {
      const raw = localStorage.getItem(MASTER_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function fetchAndSyncMaster() {
    let isDirty = false;
    try {
      isDirty = localStorage.getItem(DIRTY_KEY) === '1';
    } catch (e) {}

    const local = readLocalMaster();
    if (local) {
      applyGlobalMasterSync(local);
      if (isDirty) return;
    }

    if (window.location.protocol === 'file:') return;

    fetch(`master.json?t=${Date.now()}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === 'object') {
          try {
            localStorage.setItem(MASTER_KEY, JSON.stringify(data));
          } catch (e) {}
          applyGlobalMasterSync(data);
        }
      })
      .catch(() => {});
  }

  window.echoMotion = {
    applyVisuals: applyGlobalBrandVisuals,
    applyContact: applyGlobalContactAndSocial,
    applyAll: applyGlobalMasterSync,
    normalizeEmail,
    normalizeWhatsappUrl,
    normalizeMessengerUrl,
    normalizeExternalUrl,
  };

  function initGlobalStickyNav() {
    const nav = document.querySelector('.sticky-main-nav');
    if (!nav) return;
    const activeLink = nav.querySelector('a.active');
    if (activeLink && typeof activeLink.scrollIntoView === 'function') {
      try {
        activeLink.scrollIntoView({ behavior: 'instant', inline: 'center', block: 'nearest' });
      } catch (e) {}
    }
    const update = () => {
      const topTarget = window.innerWidth <= 850 ? 62 : 76;
      nav.classList.toggle('is-stuck', nav.getBoundingClientRect().top <= topTarget);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  document.addEventListener('DOMContentLoaded', () => {
    fetchAndSyncMaster();
    initGlobalStickyNav();
    // Re-apply shortly after page scripts finish rendering dynamic sections
    setTimeout(fetchAndSyncMaster, 180);
  });

  // Live cross-tab sync when Admin Panel saves changes in another tab
  window.addEventListener('storage', (e) => {
    if (e.key === MASTER_KEY && e.newValue) {
      try {
        const updated = JSON.parse(e.newValue);
        applyGlobalMasterSync(updated);
      } catch (err) {}
    }
  });

  // Re-sync whenever user switches back to this tab from Admin Panel
  window.addEventListener('focus', fetchAndSyncMaster);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) fetchAndSyncMaster();
  });
})();


/* =========================================================
   ECHO — Home Page Exclusive 3D & Moving Animation Engine
   - Interactive 3D wireframe polyhedron + orbiting nodes in Cover
   - Ambient 3D floating depth particles in background
   - Desktop 3D perspective card tilt + cursor specular glare
   - 3D scroll reveal, reading progress bar, back-to-top button
   - 100% auto-sizing & lightweight on mobile screens
   ========================================================= */
(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isLightTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  /* ---------------------------------------------------------
     1. Cover Banner Moving Background + True 3D Polyhedron
     --------------------------------------------------------- */
  function initCover3D() {
    const cover = document.querySelector('.cover');
    if (!cover) return;

    // Add animated Ken Burns background layer inside .cover
    if (!cover.querySelector('.cover-bg-motion')) {
      const bgMotion = document.createElement('div');
      bgMotion.className = 'cover-bg-motion';
      bgMotion.setAttribute('aria-hidden', 'true');
      cover.prepend(bgMotion);
    }

    if (prefersReduced) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'cover3dCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    cover.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Build icosahedron vertices in 3D space
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const verts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    // Connect edges between adjacent vertices
    const edges = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(
          verts[i][0] - verts[j][0],
          verts[i][1] - verts[j][1],
          verts[i][2] - verts[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Orbiting 3D ring nodes
    const orbitNodes = Array.from({ length: 16 }, (_, i) => ({
      angle: (i / 16) * Math.PI * 2,
      radius: 1.48 + (i % 3) * 0.14,
      tilt: (i % 2 === 0 ? 0.55 : -0.42),
      speed: 0.0045 + (i % 4) * 0.0012,
      size: 1.8 + (i % 3) * 0.9,
      warm: i % 3 === 0,
    }));

    let width = 0;
    let height = 0;
    let dpr = 1;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let rotX = 0.35;
    let rotY = 0;
    let rafId = 0;

    function resize() {
      const rect = cover.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function rotate3D(x, y, z, ax, ay) {
      // Rotate Y
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      // Rotate X
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;
      return [x1, y2, z2];
    }

    function draw() {
      rafId = window.requestAnimationFrame(draw);
      if (document.hidden) return;

      ctx.clearRect(0, 0, width, height);

      mouseX += (targetX - mouseX) * 0.06;
      mouseY += (targetY - mouseY) * 0.06;
      rotY += 0.0065;
      rotX += 0.0028;

      const isMobile = width <= 850;
      const scale = isMobile ? Math.min(width, height) * 0.32 : Math.min(width, height) * 0.38;
      const cx = isMobile ? width * 0.78 : width * 0.82;
      const cy = isMobile ? height * 0.48 : height * 0.52;
      const fov = 4.2;

      const curAx = rotX + mouseY * 0.45;
      const curAy = rotY + mouseX * 0.65;

      // Project polyhedron vertices
      const projected = verts.map(([vx, vy, vz]) => {
        const [rx, ry, rz] = rotate3D(vx, vy, vz, curAx, curAy);
        const perspective = fov / (fov - rz);
        return {
          x: cx + rx * scale * perspective,
          y: cy + ry * scale * perspective,
          z: rz,
          p: perspective,
        };
      });

      // Soft radial core glow behind 3D shape (Blue & Green mixture)
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.45);
      glow.addColorStop(0, 'rgba(14, 165, 233, 0.26)');
      glow.addColorStop(0.55, 'rgba(16, 232, 152, 0.12)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Draw 3D wireframe edges with depth-based opacity
      edges.forEach(([a, b]) => {
        const p1 = projected[a];
        const p2 = projected[b];
        const depth = (p1.z + p2.z) * 0.5;
        const alpha = Math.max(0.16, Math.min(0.72, 0.38 + depth * 0.28));
        ctx.strokeStyle =
          depth > 0.1
            ? `rgba(16, 232, 152, ${alpha.toFixed(2)})`
            : `rgba(56, 189, 248, ${(alpha * 0.88).toFixed(2)})`;
        ctx.lineWidth = depth > 0.1 ? 1.35 : 0.9;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw glowing 3D vertices
      projected.forEach((pt) => {
        const alpha = Math.max(0.28, Math.min(0.95, 0.56 + pt.z * 0.35));
        const r = Math.max(1.6, 2.8 * pt.p);
        ctx.fillStyle = pt.z > 0 ? `rgba(210, 250, 240, ${alpha.toFixed(2)})` : `rgba(125, 211, 252, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw orbiting 3D satellite nodes
      orbitNodes.forEach((node) => {
        node.angle += node.speed;
        const ox = Math.cos(node.angle) * node.radius;
        const oz = Math.sin(node.angle) * node.radius;
        const oy = Math.sin(node.angle * 2) * node.tilt * 0.45;
        const [rx, ry, rz] = rotate3D(ox, oy, oz, curAx * 0.6, curAy * 0.4);
        const perspective = fov / (fov - rz);
        const px = cx + rx * scale * perspective;
        const py = cy + ry * scale * perspective;
        const alpha = Math.max(0.22, Math.min(0.92, 0.52 + rz * 0.25));
        ctx.fillStyle = node.warm
          ? `rgba(16, 232, 152, ${alpha.toFixed(2)})`
          : `rgba(56, 189, 248, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, node.size * perspective, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    cover.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = cover.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    cover.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
    });

    resize();
    window.addEventListener('resize', resize, { passive: true });
    draw();

    window.addEventListener('beforeunload', () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    });
  }

  /* ---------------------------------------------------------
     2. Ambient Floating 3D Depth Particles Behind Home Page
     --------------------------------------------------------- */
  function initBackground3D() {
    if (prefersReduced) return;
    if (document.getElementById('bg3dCanvas')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'bg3dCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let particles = [];

    function buildParticles() {
      const count = w <= 850 ? 22 : 46;
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.35 + Math.random() * 0.95,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.15 - Math.random() * 0.32,
        r: 1.2 + Math.random() * 2.2,
        warm: i % 3 === 0,
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!particles.length) buildParticles();
    }

    let scrollOffset = 0;
    window.addEventListener(
      'scroll',
      () => {
        scrollOffset = window.scrollY || 0;
      },
      { passive: true }
    );

    function tick() {
      window.requestAnimationFrame(tick);
      if (document.hidden) return;

      ctx.clearRect(0, 0, w, h);
      const light = isLightTheme();
      const linkDist = w <= 850 ? 85 : 125;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
        if (p.y < -20) {
          p.y = h + 20;
          p.x = Math.random() * w;
        }
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;

        const drawY = ((p.y - scrollOffset * 0.08 * p.z) % (h + 40) + (h + 40)) % (h + 40) - 20;
        p._dy = drawY;

        const alpha = (light ? 0.24 : 0.44) * p.z;
        ctx.fillStyle = p.warm
          ? (light ? `rgba(5, 150, 105, ${alpha.toFixed(2)})` : `rgba(16, 232, 152, ${alpha.toFixed(2)})`)
          : (light ? `rgba(2, 132, 199, ${alpha.toFixed(2)})` : `rgba(56, 189, 248, ${alpha.toFixed(2)})`);
        ctx.beginPath();
        ctx.arc(p.x, drawY, p.r * p.z, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle moving 3D constellation threads
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a._dy - b._dy;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const lineAlpha = (1 - dist / linkDist) * (light ? 0.1 : 0.17);
            ctx.strokeStyle = (i + j) % 2 === 0
              ? `rgba(14, 165, 233, ${lineAlpha.toFixed(3)})`
              : `rgba(16, 232, 152, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a._dy);
            ctx.lineTo(b.x, b._dy);
            ctx.stroke();
          }
        }
      }
    }

    resize();
    window.addEventListener('resize', () => {
      resize();
      buildParticles();
    }, { passive: true });
    tick();
  }

  /* ---------------------------------------------------------
     3. Desktop 3D Perspective Tilt Cards + Cursor Glare
     --------------------------------------------------------- */
  function attachTiltToCard(card) {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    card.classList.add('tilt-card');

    if (!card.querySelector('.tilt-glare')) {
      const glare = document.createElement('div');
      glare.className = 'tilt-glare';
      glare.setAttribute('aria-hidden', 'true');
      card.appendChild(glare);
    }

    const maxDeg = card.classList.contains('post-card') ? 4.5 : 5.5;

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || window.innerWidth <= 850 || prefersReduced) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * maxDeg * 2;
      const rotateX = (0.5 - py) * maxDeg * 2;

      card.classList.add('is-tilting');
      card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      card.style.transform = '';
    });
  }

  function bindAllHomeTiltCards() {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;
    document.querySelectorAll('.post-card, .sidebar .panel').forEach(attachTiltToCard);
  }

  /* ---------------------------------------------------------
     4. Home Scroll Progress, 3D Scroll Reveal & Back-to-Top
     --------------------------------------------------------- */
  let revealObserver = null;

  function observeHomeReveals() {
    // Only animate feed post cards — keep right sidebar panels immediately visible for smooth independent sidebar scrolling
    const nodes = document.querySelectorAll('.post-card');
    if (!nodes.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      nodes.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
      );
    }

    let idx = 0;
    nodes.forEach((el) => {
      if (el.dataset.homeRevealInit) return;
      el.dataset.homeRevealInit = '1';
      el.classList.add('home-3d-reveal');
      el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 55}ms`);
      idx += 1;

      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        window.requestAnimationFrame(() => el.classList.add('is-visible'));
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function initStickyNavPinFeedback() {
    const stickyNav = document.querySelector('.sticky-main-nav');
    if (!stickyNav) return;

    const updatePinned = () => {
      const topThreshold = window.innerWidth <= 850 ? 62 : 74;
      const rect = stickyNav.getBoundingClientRect();
      stickyNav.classList.toggle('is-stuck', rect.top <= topThreshold);
    };

    window.addEventListener('scroll', updatePinned, { passive: true });
    window.addEventListener('resize', updatePinned, { passive: true });
    updatePinned();
  }

  function initScrollProgressAndTopBtn() {
    if (!document.querySelector('.scroll-progress-bar')) {
      const bar = document.createElement('div');
      bar.className = 'scroll-progress-bar';
      bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);

      let ticking = false;
      const update = () => {
        ticking = false;
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, (window.scrollY || 0) / max))})`;
      };
      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      }, { passive: true });
      update();
    }

    if (!document.querySelector('.back-to-top-btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'back-to-top-btn';
      btn.setAttribute('aria-label', 'Back to top');
      btn.title = 'Back to top';
      btn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
      document.body.appendChild(btn);
      btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      const onScroll = () => btn.classList.toggle('visible', window.scrollY > 300);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn && !toggleBtn.dataset.spinBound) {
      toggleBtn.dataset.spinBound = '1';
      toggleBtn.addEventListener('click', () => {
        toggleBtn.classList.remove('is-toggling');
        void toggleBtn.offsetWidth;
        toggleBtn.classList.add('is-toggling');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.body.classList.contains('home-page')) return;

    initCover3D();
    initBackground3D();
    initStickyNavPinFeedback();
    initScrollProgressAndTopBtn();
    observeHomeReveals();
    bindAllHomeTiltCards();

    // Re-bind tilt & 3D reveal when home.js finishes rendering dynamic posts
    if ('MutationObserver' in window) {
      const postsEl = document.getElementById('postsContainer');
      if (postsEl) {
        const obs = new MutationObserver(() => {
          observeHomeReveals();
          bindAllHomeTiltCards();
        });
        obs.observe(postsEl, { childList: true });
      }
    }
  });
})();

}


/* Shared cross-page brand and contact synchronisation */
/* =========================================================
   ECHO — Global Brand, Contact & Social Auto-Sync Engine
   Keeps Profile Photo, Cover Photo, Logo, Email, WhatsApp,
   Messenger, Phone, Location & Social Links 100% synced
   automatically across every page of the website.
   Animations live exclusively on the Home page (home-3d.js).
   ========================================================= */
(function () {
  const MASTER_KEY = 'echo_md_ahmed_master_v1';
  const DIRTY_KEY = 'echo_md_ahammed_dirty_v1';

  function escHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));
  }

  function normalizeEmail(raw) {
    return String(raw ?? '').trim().replace(/^mailto:/i, '').trim();
  }

  function normalizeWhatsappUrl(raw) {
    const val = String(raw ?? '').trim();
    if (!val) return '';
    if (/^https?:\/\//i.test(val)) return val;
    if (/^(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com|whatsapp\.com)\//i.test(val)) {
      return `https://${val}`;
    }
    const digits = val.replace(/[^\d]/g, '');
    if (digits.length >= 6) {
      return `https://wa.me/${digits}`;
    }
    return val;
  }

  function normalizeMessengerUrl(raw) {
    const val = String(raw ?? '').trim();
    if (!val) return '';
    if (/^https?:\/\//i.test(val)) return val;
    if (/^(m\.me|www\.messenger\.com|messenger\.com|facebook\.com|www\.facebook\.com|fb\.com)\//i.test(val)) {
      return `https://${val}`;
    }
    const handle = val.replace(/^@+/, '').replace(/^\/+/, '');
    return handle ? `https://m.me/${handle}` : '';
  }

  function normalizeExternalUrl(raw) {
    const val = String(raw ?? '').trim();
    if (!val) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\.?\/?[a-zA-Z0-9_\-./ %()]+\.(html|pdf))/i.test(val)) {
      return val;
    }
    if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/i.test(val)) {
      return `https://${val}`;
    }
    return '#';
  }

  function applyGlobalBrandVisuals(settings) {
    if (!settings) return;
    const profileSrc = settings.profilePhoto || '2.jpg';
    const coverSrc = settings.coverPhoto || '3.jpg';
    const logoSrc = settings.logo || '1.jpg';

    document.querySelectorAll('.avatar-img, .about-portrait, .post-avatar, .admin-brand-card img').forEach((img) => {
      if (img && profileSrc) img.src = profileSrc;
    });

    document.querySelectorAll('.brand-logo-img, .agency-box-head img, .agency-emblem-box img').forEach((img) => {
      if (img && logoSrc) img.src = logoSrc;
    });

    const coverEl = document.querySelector('.cover');
    if (coverEl && coverSrc) {
      const safeCssUrl = String(coverSrc).replace(/["'()\\\n\r]/g, '');
      coverEl.style.setProperty('--cover-image', `url("${safeCssUrl}")`);
    }

    if (settings.footerText) {
      const ft = document.getElementById('footerText');
      if (ft) ft.textContent = settings.footerText;
    }
    if (settings.footerTagline) {
      const ftTag = document.getElementById('footerTagline');
      if (ftTag) ftTag.textContent = settings.footerTagline;
    }
  }

  function applyGlobalContactAndSocial(master) {
    if (!master || typeof master !== 'object') return;
    const contact = master.contact || {};
    const profile = master.profile || {};
    const socialLinks = Array.isArray(master.socialLinks) ? master.socialLinks : [];

    const email = normalizeEmail(contact.email || profile.email || '');
    const mailtoHref = email ? `mailto:${email}` : '#';
    const waHref = normalizeWhatsappUrl(contact.whatsapp || profile.whatsapp || '');
    const msgHref = normalizeMessengerUrl(contact.messenger || profile.messenger || '');
    const phone = String(contact.phone || '').trim();
    const location = String(contact.location || profile.location || '').trim();
    const responseTime = String(contact.responseTime || '').trim();
    const note = String(contact.note || '').trim();

    if (email) {
      window.__ECHO_CONTACT_EMAIL__ = email;
    }

    // 1. Update EVERY WhatsApp link across all pages
    if (waHref) {
      const waNodes = document.querySelectorAll(
        '#btnWhatsapp, #srvWaBtn, #ctWaBtn, [data-contact="whatsapp"], a[href*="wa.me"], a[href*="whatsapp.com"]'
      );
      waNodes.forEach((a) => {
        if (a && a.tagName === 'A') a.setAttribute('href', waHref);
      });
    }

    // 2. Update EVERY Messenger link across all pages
    if (msgHref) {
      const msgNodes = document.querySelectorAll(
        '#btnMessenger, #ctMsgBtn, [data-contact="messenger"], a[href*="m.me/"], a[href*="messenger.com"]'
      );
      msgNodes.forEach((a) => {
        if (a && a.tagName === 'A') a.setAttribute('href', msgHref);
      });
    }

    // 3. Update EVERY Email link across all pages
    if (email) {
      const mailNodes = document.querySelectorAll(
        '#btnEmail, #ctMailBtn, [data-contact="email"], a[href^="mailto:"]'
      );
      mailNodes.forEach((a) => {
        if (a && a.tagName === 'A') a.setAttribute('href', mailtoHref);
      });
    }

    // 4. Update Contact text displays across Home & Contact pages
    const textBindings = [
      ['infoEmail', email],
      ['dispEmail', email],
      ['dispPhone', phone],
      ['dispLocation', location],
      ['infoLocation', location],
      ['mobLocation', location],
      ['dispResponse', responseTime],
      ['contactNote', note],
    ];
    textBindings.forEach(([id, value]) => {
      if (!value) return;
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    });

    // 5. Update Social Links containers on Home & Contact pages
    if (Array.isArray(master.socialLinks)) {
      const homeSocialHtml = socialLinks
        .map((soc) => {
          const href = normalizeExternalUrl(soc.url);
          return `
            <a href="${escHtml(href)}" target="_blank" rel="noopener">
              <i class="${escHtml(soc.icon || 'fa-solid fa-link')}"></i>
              <span>${escHtml(soc.platform || 'Link')}</span>
            </a>
          `;
        })
        .join('');

      const homeSocialEl = document.getElementById('homeSocialLinks');
      if (homeSocialEl) homeSocialEl.innerHTML = homeSocialHtml;

      const mobSocialEl = document.getElementById('mobileSocialLinks');
      if (mobSocialEl) mobSocialEl.innerHTML = homeSocialHtml;

      const contactSocialEl = document.getElementById('contactSocialList');
      if (contactSocialEl) {
        contactSocialEl.innerHTML = socialLinks
          .map((soc) => {
            const href = normalizeExternalUrl(soc.url);
            return `
              <a href="${escHtml(href)}" target="_blank" rel="noopener">
                <span><i class="${escHtml(soc.icon || 'fa-solid fa-link')}" style="color:var(--blue);margin-right:8px;"></i> ${escHtml(soc.platform || 'Link')} (${escHtml(soc.handle || '')})</span>
                <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px;color:var(--muted);"></i>
              </a>
            `;
          })
          .join('');
      }
    }
  }

  function applyGlobalMasterSync(master) {
    if (!master || typeof master !== 'object') return;
    if (master.settings) applyGlobalBrandVisuals(master.settings);
    applyGlobalContactAndSocial(master);
  }

  function readLocalMaster() {
    try {
      const raw = localStorage.getItem(MASTER_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function fetchAndSyncMaster() {
    let isDirty = false;
    try {
      isDirty = localStorage.getItem(DIRTY_KEY) === '1';
    } catch (e) {}

    const local = readLocalMaster();
    if (local) {
      applyGlobalMasterSync(local);
      if (isDirty) return;
    }

    if (window.location.protocol === 'file:') return;

    fetch(`master.json?t=${Date.now()}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === 'object') {
          try {
            localStorage.setItem(MASTER_KEY, JSON.stringify(data));
          } catch (e) {}
          applyGlobalMasterSync(data);
        }
      })
      .catch(() => {});
  }

  window.echoMotion = {
    applyVisuals: applyGlobalBrandVisuals,
    applyContact: applyGlobalContactAndSocial,
    applyAll: applyGlobalMasterSync,
    normalizeEmail,
    normalizeWhatsappUrl,
    normalizeMessengerUrl,
    normalizeExternalUrl,
  };

  function initGlobalStickyNav() {
    const nav = document.querySelector('.sticky-main-nav');
    if (!nav) return;
    const activeLink = nav.querySelector('a.active');
    if (activeLink && typeof activeLink.scrollIntoView === 'function') {
      try {
        activeLink.scrollIntoView({ behavior: 'instant', inline: 'center', block: 'nearest' });
      } catch (e) {}
    }
    const update = () => {
      const topTarget = window.innerWidth <= 850 ? 62 : 76;
      nav.classList.toggle('is-stuck', nav.getBoundingClientRect().top <= topTarget);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  document.addEventListener('DOMContentLoaded', () => {
    fetchAndSyncMaster();
    initGlobalStickyNav();
    // Re-apply shortly after page scripts finish rendering dynamic sections
    setTimeout(fetchAndSyncMaster, 180);
  });

  // Live cross-tab sync when Admin Panel saves changes in another tab
  window.addEventListener('storage', (e) => {
    if (e.key === MASTER_KEY && e.newValue) {
      try {
        const updated = JSON.parse(e.newValue);
        applyGlobalMasterSync(updated);
      } catch (err) {}
    }
  });

  // Re-sync whenever user switches back to this tab from Admin Panel
  window.addEventListener('focus', fetchAndSyncMaster);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) fetchAndSyncMaster();
  });
})();


/* Home-page motion effects */
if (document.body?.dataset.page === 'index') {
/* =========================================================
   ECHO — Home Page Exclusive 3D & Moving Animation Engine
   - Interactive 3D wireframe polyhedron + orbiting nodes in Cover
   - Ambient 3D floating depth particles in background
   - Desktop 3D perspective card tilt + cursor specular glare
   - 3D scroll reveal, reading progress bar, back-to-top button
   - 100% auto-sizing & lightweight on mobile screens
   ========================================================= */
(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isLightTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  /* ---------------------------------------------------------
     1. Cover Banner Moving Background + True 3D Polyhedron
     --------------------------------------------------------- */
  function initCover3D() {
    const cover = document.querySelector('.cover');
    if (!cover) return;

    // Add animated Ken Burns background layer inside .cover
    if (!cover.querySelector('.cover-bg-motion')) {
      const bgMotion = document.createElement('div');
      bgMotion.className = 'cover-bg-motion';
      bgMotion.setAttribute('aria-hidden', 'true');
      cover.prepend(bgMotion);
    }

    if (prefersReduced) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'cover3dCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    cover.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Build icosahedron vertices in 3D space
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const verts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    // Connect edges between adjacent vertices
    const edges = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(
          verts[i][0] - verts[j][0],
          verts[i][1] - verts[j][1],
          verts[i][2] - verts[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Orbiting 3D ring nodes
    const orbitNodes = Array.from({ length: 16 }, (_, i) => ({
      angle: (i / 16) * Math.PI * 2,
      radius: 1.48 + (i % 3) * 0.14,
      tilt: (i % 2 === 0 ? 0.55 : -0.42),
      speed: 0.0045 + (i % 4) * 0.0012,
      size: 1.8 + (i % 3) * 0.9,
      warm: i % 3 === 0,
    }));

    let width = 0;
    let height = 0;
    let dpr = 1;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let rotX = 0.35;
    let rotY = 0;
    let rafId = 0;

    function resize() {
      const rect = cover.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function rotate3D(x, y, z, ax, ay) {
      // Rotate Y
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      // Rotate X
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;
      return [x1, y2, z2];
    }

    function draw() {
      rafId = window.requestAnimationFrame(draw);
      if (document.hidden) return;

      ctx.clearRect(0, 0, width, height);

      mouseX += (targetX - mouseX) * 0.06;
      mouseY += (targetY - mouseY) * 0.06;
      rotY += 0.0065;
      rotX += 0.0028;

      const isMobile = width <= 850;
      const scale = isMobile ? Math.min(width, height) * 0.32 : Math.min(width, height) * 0.38;
      const cx = isMobile ? width * 0.78 : width * 0.82;
      const cy = isMobile ? height * 0.48 : height * 0.52;
      const fov = 4.2;

      const curAx = rotX + mouseY * 0.45;
      const curAy = rotY + mouseX * 0.65;

      // Project polyhedron vertices
      const projected = verts.map(([vx, vy, vz]) => {
        const [rx, ry, rz] = rotate3D(vx, vy, vz, curAx, curAy);
        const perspective = fov / (fov - rz);
        return {
          x: cx + rx * scale * perspective,
          y: cy + ry * scale * perspective,
          z: rz,
          p: perspective,
        };
      });

      // Soft radial core glow behind 3D shape (Blue & Green mixture)
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.45);
      glow.addColorStop(0, 'rgba(14, 165, 233, 0.26)');
      glow.addColorStop(0.55, 'rgba(16, 232, 152, 0.12)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Draw 3D wireframe edges with depth-based opacity
      edges.forEach(([a, b]) => {
        const p1 = projected[a];
        const p2 = projected[b];
        const depth = (p1.z + p2.z) * 0.5;
        const alpha = Math.max(0.16, Math.min(0.72, 0.38 + depth * 0.28));
        ctx.strokeStyle =
          depth > 0.1
            ? `rgba(16, 232, 152, ${alpha.toFixed(2)})`
            : `rgba(56, 189, 248, ${(alpha * 0.88).toFixed(2)})`;
        ctx.lineWidth = depth > 0.1 ? 1.35 : 0.9;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw glowing 3D vertices
      projected.forEach((pt) => {
        const alpha = Math.max(0.28, Math.min(0.95, 0.56 + pt.z * 0.35));
        const r = Math.max(1.6, 2.8 * pt.p);
        ctx.fillStyle = pt.z > 0 ? `rgba(210, 250, 240, ${alpha.toFixed(2)})` : `rgba(125, 211, 252, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw orbiting 3D satellite nodes
      orbitNodes.forEach((node) => {
        node.angle += node.speed;
        const ox = Math.cos(node.angle) * node.radius;
        const oz = Math.sin(node.angle) * node.radius;
        const oy = Math.sin(node.angle * 2) * node.tilt * 0.45;
        const [rx, ry, rz] = rotate3D(ox, oy, oz, curAx * 0.6, curAy * 0.4);
        const perspective = fov / (fov - rz);
        const px = cx + rx * scale * perspective;
        const py = cy + ry * scale * perspective;
        const alpha = Math.max(0.22, Math.min(0.92, 0.52 + rz * 0.25));
        ctx.fillStyle = node.warm
          ? `rgba(16, 232, 152, ${alpha.toFixed(2)})`
          : `rgba(56, 189, 248, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, node.size * perspective, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    cover.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = cover.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    cover.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
    });

    resize();
    window.addEventListener('resize', resize, { passive: true });
    draw();

    window.addEventListener('beforeunload', () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    });
  }

  /* ---------------------------------------------------------
     2. Ambient Floating 3D Depth Particles Behind Home Page
     --------------------------------------------------------- */
  function initBackground3D() {
    if (prefersReduced) return;
    if (document.getElementById('bg3dCanvas')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'bg3dCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let particles = [];

    function buildParticles() {
      const count = w <= 850 ? 22 : 46;
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.35 + Math.random() * 0.95,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.15 - Math.random() * 0.32,
        r: 1.2 + Math.random() * 2.2,
        warm: i % 3 === 0,
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!particles.length) buildParticles();
    }

    let scrollOffset = 0;
    window.addEventListener(
      'scroll',
      () => {
        scrollOffset = window.scrollY || 0;
      },
      { passive: true }
    );

    function tick() {
      window.requestAnimationFrame(tick);
      if (document.hidden) return;

      ctx.clearRect(0, 0, w, h);
      const light = isLightTheme();
      const linkDist = w <= 850 ? 85 : 125;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
        if (p.y < -20) {
          p.y = h + 20;
          p.x = Math.random() * w;
        }
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;

        const drawY = ((p.y - scrollOffset * 0.08 * p.z) % (h + 40) + (h + 40)) % (h + 40) - 20;
        p._dy = drawY;

        const alpha = (light ? 0.24 : 0.44) * p.z;
        ctx.fillStyle = p.warm
          ? (light ? `rgba(5, 150, 105, ${alpha.toFixed(2)})` : `rgba(16, 232, 152, ${alpha.toFixed(2)})`)
          : (light ? `rgba(2, 132, 199, ${alpha.toFixed(2)})` : `rgba(56, 189, 248, ${alpha.toFixed(2)})`);
        ctx.beginPath();
        ctx.arc(p.x, drawY, p.r * p.z, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle moving 3D constellation threads
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a._dy - b._dy;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const lineAlpha = (1 - dist / linkDist) * (light ? 0.1 : 0.17);
            ctx.strokeStyle = (i + j) % 2 === 0
              ? `rgba(14, 165, 233, ${lineAlpha.toFixed(3)})`
              : `rgba(16, 232, 152, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a._dy);
            ctx.lineTo(b.x, b._dy);
            ctx.stroke();
          }
        }
      }
    }

    resize();
    window.addEventListener('resize', () => {
      resize();
      buildParticles();
    }, { passive: true });
    tick();
  }

  /* ---------------------------------------------------------
     3. Desktop 3D Perspective Tilt Cards + Cursor Glare
     --------------------------------------------------------- */
  function attachTiltToCard(card) {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    card.classList.add('tilt-card');

    if (!card.querySelector('.tilt-glare')) {
      const glare = document.createElement('div');
      glare.className = 'tilt-glare';
      glare.setAttribute('aria-hidden', 'true');
      card.appendChild(glare);
    }

    const maxDeg = card.classList.contains('post-card') ? 4.5 : 5.5;

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || window.innerWidth <= 850 || prefersReduced) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * maxDeg * 2;
      const rotateX = (0.5 - py) * maxDeg * 2;

      card.classList.add('is-tilting');
      card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      card.style.transform = '';
    });
  }

  function bindAllHomeTiltCards() {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;
    document.querySelectorAll('.post-card, .sidebar .panel').forEach(attachTiltToCard);
  }

  /* ---------------------------------------------------------
     4. Home Scroll Progress, 3D Scroll Reveal & Back-to-Top
     --------------------------------------------------------- */
  let revealObserver = null;

  function observeHomeReveals() {
    // Only animate feed post cards — keep right sidebar panels immediately visible for smooth independent sidebar scrolling
    const nodes = document.querySelectorAll('.post-card');
    if (!nodes.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      nodes.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
      );
    }

    let idx = 0;
    nodes.forEach((el) => {
      if (el.dataset.homeRevealInit) return;
      el.dataset.homeRevealInit = '1';
      el.classList.add('home-3d-reveal');
      el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 55}ms`);
      idx += 1;

      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        window.requestAnimationFrame(() => el.classList.add('is-visible'));
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function initStickyNavPinFeedback() {
    const stickyNav = document.querySelector('.sticky-main-nav');
    if (!stickyNav) return;

    const updatePinned = () => {
      const topThreshold = window.innerWidth <= 850 ? 62 : 74;
      const rect = stickyNav.getBoundingClientRect();
      stickyNav.classList.toggle('is-stuck', rect.top <= topThreshold);
    };

    window.addEventListener('scroll', updatePinned, { passive: true });
    window.addEventListener('resize', updatePinned, { passive: true });
    updatePinned();
  }

  function initScrollProgressAndTopBtn() {
    if (!document.querySelector('.scroll-progress-bar')) {
      const bar = document.createElement('div');
      bar.className = 'scroll-progress-bar';
      bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);

      let ticking = false;
      const update = () => {
        ticking = false;
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, (window.scrollY || 0) / max))})`;
      };
      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      }, { passive: true });
      update();
    }

    if (!document.querySelector('.back-to-top-btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'back-to-top-btn';
      btn.setAttribute('aria-label', 'Back to top');
      btn.title = 'Back to top';
      btn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
      document.body.appendChild(btn);
      btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      const onScroll = () => btn.classList.toggle('visible', window.scrollY > 300);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn && !toggleBtn.dataset.spinBound) {
      toggleBtn.dataset.spinBound = '1';
      toggleBtn.addEventListener('click', () => {
        toggleBtn.classList.remove('is-toggling');
        void toggleBtn.offsetWidth;
        toggleBtn.classList.add('is-toggling');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.body.classList.contains('home-page')) return;

    initCover3D();
    initBackground3D();
    initStickyNavPinFeedback();
    initScrollProgressAndTopBtn();
    observeHomeReveals();
    bindAllHomeTiltCards();

    // Re-bind tilt & 3D reveal when home.js finishes rendering dynamic posts
    if ('MutationObserver' in window) {
      const postsEl = document.getElementById('postsContainer');
      if (postsEl) {
        const obs = new MutationObserver(() => {
          observeHomeReveals();
          bindAllHomeTiltCards();
        });
        obs.observe(postsEl, { childList: true });
      }
    }
  });
})();

}


/* About page renderer */
if (document.body?.dataset.page === 'about') {
const MASTER_STORAGE_KEY = 'echo_md_ahmed_master_v1';
    const FALLBACK_MASTER = {
  "settings": {
    "brandName": "MD Ahammed",
    "agencyName": "ECHO Cybersecurity & Digital Services",
    "agencyShort": "ECHO",
    "logo": "1.jpg",
    "profilePhoto": "2.jpg",
    "coverPhoto": "3.jpg",
    "footerText": "© 2027 MD Ahammed · ECHO Cybersecurity & Digital Services. All rights reserved.",
    "footerTagline": "Securing digital infrastructure & crafting modern web experiences."
  },
  "profile": {
    "name": "MD Ahammed",
    "eyebrow": "CYBERSECURITY & DIGITAL SERVICES",
    "coverHeadline": "Securing Digital Assets. Building Modern Web Solutions.",
    "tagline": "Cybersecurity Specialist · Web Developer · Digital Solutions Strategist",
    "location": "Bangladesh (Available Worldwide)",
    "availability": "Available for Projects",
    "shortIntro": "Welcome to my professional space. I specialize in web application security, vulnerability assessment, WordPress hardening, OSINT intelligence, and full-cycle digital solutions under ECHO Cybersecurity & Digital Services.",
    "website": "yourwebsite.com",
    "email": "hello@example.com",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile"
  },
  "about": {
    "headline": "Bridging Offensive Security Awareness with Resilient Digital Craftsmanship",
    "summary": "I am MD Ahammed, founder of ECHO Cybersecurity & Digital Services. My work focuses on helping individuals, creators, and growing businesses protect their web presence, recover compromised assets, and launch clean, reliable digital platforms.",
    "background": "With hands-on experience across web development, server environments, WordPress ecosystems, and security auditing, I approach every project with an attacker-informed defensive mindset. Whether auditing a web application for vulnerabilities, cleaning malware, or building a high-converting site from scratch, clarity and technical precision remain my top priorities.",
    "goals": "My goal is to make practical cybersecurity hygiene, structured OSINT research, and dependable digital execution accessible to businesses and professionals without unnecessary complexity or empty promises.",
    "highlights": [
      {
        "title": "Security-First Web Engineering",
        "description": "Designing and developing responsive websites built with clean architecture, hardened configurations, and performance in mind."
      },
      {
        "title": "Malware Remediation & Hardening",
        "description": "Diagnosing compromised WordPress installations, removing malicious payloads, patching entry points, and implementing layered defenses."
      },
      {
        "title": "OSINT & Digital Exposure Analysis",
        "description": "Conducting structured open-source intelligence reviews to help clients understand and reduce their public attack surface."
      },
      {
        "title": "End-to-End Digital Operations",
        "description": "Providing dependable administrative, document conversion, media editing, and business advertising assistance."
      }
    ]
  },
  "skills": [
    "Vulnerability Assessment (VAPT)",
    "Website Security",
    "WordPress Hardening",
    "Malware Removal",
    "OSINT Intelligence",
    "Web Development",
    "Security Auditing",
    "Digital Strategy",
    "Media & Design"
  ],
  "contact": {
    "email": "hello@example.com",
    "phone": "+880 1XXX-XXXXXX (Update in Admin)",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile",
    "location": "Bangladesh · Remote Worldwide",
    "responseTime": "Typically responds within a few hours",
    "note": "Reach out via WhatsApp, Messenger, or Email to discuss security audits, website recovery, web development, or digital support."
  },
  "socialLinks": [
    {
      "id": "soc-1",
      "platform": "GitHub",
      "handle": "@your-username",
      "url": "https://github.com/your-username",
      "icon": "fa-brands fa-github"
    },
    {
      "id": "soc-2",
      "platform": "LinkedIn",
      "handle": "MD Ahammed",
      "url": "https://www.linkedin.com/in/your-profile",
      "icon": "fa-brands fa-linkedin"
    },
    {
      "id": "soc-3",
      "platform": "Facebook",
      "handle": "ECHO Cybersecurity & Digital Services",
      "url": "https://facebook.com/your-profile",
      "icon": "fa-brands fa-facebook"
    }
  ],
  "posts": [
    {
      "id": "post-welcome-1",
      "title": "Welcome to ECHO Cybersecurity & Digital Services",
      "description": "Welcome to my official portfolio and digital services hub. Here I share technical updates, security insights, web development showcases, and service announcements. Click 'MD' in the top-left header anytime to open the Admin Panel and manage all site content via master.json.",
      "date": "2026-11-20",
      "image": "3.jpg",
      "tags": [
        "ECHO",
        "Cybersecurity",
        "Portfolio",
        "Web Development"
      ],
      "codeUrl": "https://github.com/your-username",
      "contactUrl": "contact.html"
    },
    {
      "id": "post-vapt-2",
      "title": "Web Application Security & WordPress Hardening Checklist",
      "description": "A structured approach to securing modern web properties: principle of least privilege, strict input validation, HTTP security headers, file integrity monitoring, and proactive vulnerability assessments before deployment.",
      "date": "2026-11-15",
      "image": "",
      "tags": [
        "VAPT",
        "WordPress Security",
        "Security Auditing"
      ],
      "codeUrl": "",
      "contactUrl": "services.html"
    }
  ],
  "services": [
    {
      "id": "srv-1",
      "category": "Cybersecurity",
      "title": "Vulnerability Assessment and Penetration Testing (VAPT)",
      "description": "Systematic identification and verification of security weaknesses across web applications and digital assets with actionable remediation guidance.",
      "icon": "fa-solid fa-shield-halved",
      "features": [
        "OWASP Top 10 Testing",
        "Detailed Risk Report",
        "Remediation Roadmap"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Includes passive and active reconnaissance, manual OWASP Top 10 verification, business logic testing, CVSS severity scoring, and a step-by-step developer remediation guide."
    },
    {
      "id": "srv-2",
      "category": "Cybersecurity",
      "title": "Professional Website Security",
      "description": "Comprehensive protection setup including firewall configuration, SSL/TLS enforcement, secure headers, and continuous hardening best practices.",
      "icon": "fa-solid fa-lock",
      "features": [
        "WAF & DNS Protection",
        "HTTP Security Headers",
        "Access Control Audit"
      ],
      "featured": true,
      "image": "1.jpg",
      "details": "Covers Cloudflare/WAF rule tuning, HTTPS/HSTS enforcement, Content-Security-Policy & X-Frame-Options headers, and server hardening."
    },
    {
      "id": "srv-3",
      "category": "Cybersecurity",
      "title": "WordPress Malware Removal",
      "description": "Thorough inspection and cleanup of infected WordPress core files, themes, plugins, and databases to restore clean site operation.",
      "icon": "fa-solid fa-bug-slash",
      "features": [
        "Backdoor & Shell Removal",
        "Database Sanitization",
        "Post-Cleanup Hardening"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Full file-by-file core integrity verification, obfuscated PHP backdoor cleanup, database injection scrubbing, and post-recovery firewall setup."
    },
    {
      "id": "srv-4",
      "category": "Cybersecurity",
      "title": "Recover Hacked Websites",
      "description": "Incident response assistance to regain control of compromised websites, patch exploited entry points, and assist with blacklist review requests.",
      "icon": "fa-solid fa-kit-medical",
      "features": [
        "Incident Triage",
        "Entry-Point Patching",
        "Safe Restoration"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Rapid containment of defaced or blacklisted websites, credential rotation, vulnerability patching, and Google Safe Browsing reconsideration support."
    },
    {
      "id": "srv-5",
      "category": "Cybersecurity",
      "title": "WordPress Security Hardening",
      "description": "Locking down administrative endpoints, file permissions, login security, and plugin configurations to reduce attack surface.",
      "icon": "fa-solid fa-server",
      "features": [
        "Login & 2FA Hardening",
        "File Permission Lockdown",
        "Security Policy Setup"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Secures wp-config.php, disables XML-RPC/file editing, enforces strong 2FA authentication, and applies least-privilege directory permissions."
    },
    {
      "id": "srv-6",
      "category": "Cybersecurity",
      "title": "OSINT and Digital Exposure Intelligence",
      "description": "Ethical open-source intelligence assessment to discover publicly exposed metadata, leaked credentials, and digital footprint risks.",
      "icon": "fa-solid fa-magnifying-glass-chart",
      "features": [
        "Public Footprint Mapping",
        "Exposure Assessment",
        "Privacy Recommendations"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Maps exposed subdomains, public repositories, breach exposure indicators, and metadata leaks with actionable privacy mitigation steps."
    },
    {
      "id": "srv-7",
      "category": "Cybersecurity",
      "title": "Security Auditing",
      "description": "In-depth configuration and architecture review of websites, hosting panels, and digital workflows against security standards.",
      "icon": "fa-solid fa-clipboard-check",
      "features": [
        "Configuration Review",
        "Vulnerability Prioritization",
        "Executive Summary"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Holistic audit of DNS, SSL/TLS ciphers, hosting access controls, CMS plugins, and operational security posture."
    },
    {
      "id": "srv-8",
      "category": "Web and Digital Services",
      "title": "Website Design and Development",
      "description": "Modern, fast, mobile-first websites and portfolios engineered with clean HTML5, CSS3, JavaScript, or CMS platforms.",
      "icon": "fa-solid fa-code",
      "features": [
        "Responsive UI/UX",
        "SEO-Ready Structure",
        "Performance Optimization"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Custom responsive frontend and CMS builds engineered for fast Core Web Vitals, clean semantic HTML, dark/light theme support, and SEO readiness."
    },
    {
      "id": "srv-9",
      "category": "Web and Digital Services",
      "title": "Web Hosting Assistance",
      "description": "Guidance and technical setup for domain configuration, DNS records, SSL certificates, migrations, and hosting optimization.",
      "icon": "fa-solid fa-cloud-arrow-up",
      "features": [
        "Domain & DNS Setup",
        "Site Migration",
        "SSL & Speed Tuning"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "End-to-end cPanel/VPS setup, domain & DNS routing (A, CNAME, MX, SPF/DKIM), zero-downtime migrations, and SSL activation."
    },
    {
      "id": "srv-10",
      "category": "Web and Digital Services",
      "title": "Social Account Recovery Assistance",
      "description": "Step-by-step technical guidance and official appeal preparation to help recover compromised or locked social media accounts.",
      "icon": "fa-solid fa-user-shield",
      "features": [
        "Official Appeal Guidance",
        "Security Checkup",
        "2FA Recovery Setup"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Structured recovery checklist, identity verification preparation, official platform appeal formatting, and post-recovery 2FA lockdown."
    },
    {
      "id": "srv-11",
      "category": "Web and Digital Services",
      "title": "Meta Verification Assistance",
      "description": "Eligibility review, profile readiness checklist, and documentation preparation support for Meta verification applications.",
      "icon": "fa-solid fa-circle-check",
      "features": [
        "Profile Readiness Audit",
        "Documentation Checklist",
        "Application Guidance"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Evaluates notability, profile completeness, two-factor security, and official documentation requirements prior to submission."
    },
    {
      "id": "srv-12",
      "category": "Web and Digital Services",
      "title": "Business Advertising",
      "description": "Structured digital ad campaign setup, audience targeting, and creative presentation to help businesses reach relevant customers.",
      "icon": "fa-solid fa-bullhorn",
      "features": [
        "Campaign Setup",
        "Audience Targeting",
        "Creative Ad Copy"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Sets up Meta and search ad funnels, audience segmentation, conversion tracking pixels, and high-clarity ad visuals."
    },
    {
      "id": "srv-13",
      "category": "General Digital Services",
      "title": "Microsoft Word & Excel",
      "description": "Professional document formatting, structured spreadsheets, formulas, reports, and clean business templates.",
      "icon": "fa-solid fa-file-excel",
      "features": [
        "Formatted Reports",
        "Dynamic Spreadsheets",
        "Data Organization"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Creates executive Word reports, automated Excel trackers with formulas/charts, and standardized business documentation."
    },
    {
      "id": "srv-14",
      "category": "General Digital Services",
      "title": "Photo & Video Editing",
      "description": "Clean visual retouching, background refinement, social media graphics, and engaging short-form or promotional video edits.",
      "icon": "fa-solid fa-photo-film",
      "features": [
        "Color & Retouching",
        "Social Media Cuts",
        "Brand Consistency"
      ],
      "featured": false,
      "image": "2.jpg",
      "details": "Delivers portrait retouching, social media promotional graphics, clean color grading, and crisp short-form video cuts."
    },
    {
      "id": "srv-15",
      "category": "General Digital Services",
      "title": "Logo & Advertisement Design",
      "description": "Distinctive brand marks and high-clarity promotional banners crafted for digital platforms and print materials.",
      "icon": "fa-solid fa-pen-nib",
      "features": [
        "Brand Identity Marks",
        "Promotional Banners",
        "High-Res Exports"
      ],
      "featured": true,
      "image": "1.jpg",
      "details": "Designs memorable brand emblems, social banners, and marketing creatives in high-resolution web and print formats."
    },
    {
      "id": "srv-16",
      "category": "General Digital Services",
      "title": "PDF to Word & Excel Conversion",
      "description": "Accurate conversion of static PDF files into clean, editable Word documents and structured Excel spreadsheets.",
      "icon": "fa-solid fa-file-export",
      "features": [
        "Layout Preservation",
        "Table Extraction",
        "Manual Accuracy Check"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Preserves tables, typography, and multi-column formatting when converting PDFs into editable DOCX and XLSX files."
    },
    {
      "id": "srv-17",
      "category": "General Digital Services",
      "title": "Virtual Assistant, Research & Data Entry",
      "description": "Reliable online research, structured data entry, email management, and day-to-day administrative support.",
      "icon": "fa-solid fa-headset",
      "features": [
        "Online Research",
        "Accurate Data Entry",
        "Email & Admin Support"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Provides structured web research, CRM/spreadsheet data entry, inbox triage, and ongoing operational support."
    }
  ],
  "certificates": [],
  "photos": [
    {
      "id": "photo-1",
      "title": "ECHO Brand Identity",
      "description": "Official emblem for ECHO Cybersecurity & Digital Services.",
      "image": "1.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-2",
      "title": "MD Ahammed — Portrait",
      "description": "Founder & Cybersecurity Specialist at ECHO Cybersecurity & Digital Services.",
      "image": "2.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-3",
      "title": "ECHO Digital Workspace Banner",
      "description": "Cybersecurity and modern web engineering visual banner.",
      "image": "3.jpg",
      "date": "2026-11-20"
    }
  ],
  "agency": {
    "name": "ECHO Cybersecurity & Digital Services",
    "tagline": "Resilient Security. Modern Web Craftsmanship. Reliable Digital Execution.",
    "intro": "ECHO Cybersecurity & Digital Services is a specialized independent digital practice led by MD Ahammed. We combine practical cybersecurity defense, web engineering, and everyday digital operations into one cohesive, dependable service experience.",
    "mission": "To empower businesses, creators, and professionals with secure web platforms, transparent security assessments, and dependable digital support—delivered with integrity, precision, and clear communication.",
    "whyChoose": [
      {
        "title": "Security-First Mindset",
        "description": "Every website, audit, and digital workflow is approached with proactive risk awareness and clean technical standards."
      },
      {
        "title": "Honest, Realistic Guidance",
        "description": "No exaggerated claims or false guarantees—only transparent diagnostics, documented findings, and practical solutions."
      },
      {
        "title": "Unified Technical & Creative Support",
        "description": "From vulnerability assessments and malware cleanup to web development, design, and admin support under one roof."
      },
      {
        "title": "Direct Communication",
        "description": "Work directly with the practitioner handling your project for faster clarity, accountability, and tailored execution."
      }
    ],
    "process": [
      {
        "step": "01",
        "title": "Discovery & Scope",
        "description": "We review your current website, security concern, or digital project requirements to define clear objectives."
      },
      {
        "step": "02",
        "title": "Assessment & Architecture",
        "description": "Conducting structured security analysis, technical planning, or creative layout preparation tailored to your goals."
      },
      {
        "step": "03",
        "title": "Execution & Hardening",
        "description": "Implementing fixes, building responsive interfaces, or completing digital deliverables with rigorous quality checks."
      },
      {
        "step": "04",
        "title": "Delivery & Ongoing Guidance",
        "description": "Providing clear documentation, post-delivery walkthroughs, and actionable recommendations for long-term resilience."
      }
    ],
    "highlights": [
      {
        "title": "Web Vulnerability & Hardening Audits",
        "category": "Cybersecurity",
        "description": "Structured security reviews identifying misconfigurations, outdated components, and exposure risks before attackers do."
      },
      {
        "title": "Compromised WordPress Recovery",
        "category": "Incident Response",
        "description": "End-to-end malware removal, backdoor cleanup, and defensive hardening for business and personal WordPress sites."
      },
      {
        "title": "Custom Portfolio & Agency Web Platforms",
        "category": "Web Development",
        "description": "Fast, responsive, JSON-powered websites designed for clarity, dark/light adaptability, and effortless maintenance."
      }
    ]
  },
  "serviceCategories": [
    "Cybersecurity",
    "Web and Digital Services",
    "General Digital Services"
  ]
};
    const $ = id => document.getElementById(id);
    const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
    function safeHref(url) {
      const u = String(url ?? '').trim();
      if (!u) return '#';
      if (/^(https?:\/\/|mailto:|tel:|#|\.?\/?[a-zA-Z0-9_\-./]+\.html)/i.test(u)) return safe(u);
      return '#';
    }
    async function getMaster() {
      if (window.location.protocol !== 'file:') {
        try {
          const res = await fetch(`master.json?t=${Date.now()}`, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            try { localStorage.setItem(MASTER_STORAGE_KEY, JSON.stringify(data)); } catch(e) {}
            return data;
          }
        } catch(e) {}
      }
      try {
        const local = localStorage.getItem(MASTER_STORAGE_KEY);
        if (local) return JSON.parse(local);
      } catch(e) {}
      return FALLBACK_MASTER;
    }
    function initCommonUI(master) {
      const toggleBtn = $('themeToggle');
      const iconWrap = $('themeIconWrap');
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      function applyUI(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (iconWrap) iconWrap.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
      }
      let saved = null;
      try { saved = localStorage.getItem('theme'); } catch(e) {}
      applyUI(saved || (media.matches ? 'dark' : 'light'));
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          try { localStorage.setItem('theme', next); } catch(e) {}
          applyUI(next);
        });
      }
      media.addEventListener('change', e => {
        let manual = null;
        try { manual = localStorage.getItem('theme'); } catch(err) {}
        if (!manual) applyUI(e.matches ? 'dark' : 'light');
      });
      const menuBtn = $('mobileMenuBtn');
      const drawer = $('mobileDrawer');
      if (menuBtn && drawer) {
        menuBtn.addEventListener('click', () => drawer.classList.toggle('open'));
      }
      if (master?.settings) {
        if ($('footerText')) $('footerText').textContent = master.settings.footerText || '';
        if ($('footerTagline')) $('footerTagline').textContent = master.settings.footerTagline || '';
      }
    }
    
document.addEventListener('DOMContentLoaded', async () => {
  const master = await getMaster();
  initCommonUI(master);
  const { about, skills } = master;
  if ($('aboutHeadline')) $('aboutHeadline').textContent = about.headline || '';
  if ($('aboutSummary')) $('aboutSummary').textContent = about.summary || '';
  if ($('aboutBackground')) $('aboutBackground').textContent = about.background || '';
  if ($('aboutGoals')) $('aboutGoals').textContent = about.goals || '';
  if ($('aboutSkillsList')) {
    $('aboutSkillsList').innerHTML = (skills || []).map(s => `<span>${safe(s)}</span>`).join('');
  }
  if ($('aboutHighlightsGrid')) {
    $('aboutHighlightsGrid').innerHTML = (about.highlights || []).map(h => `
      <article class="panel highlight-card">
        <h3>${safe(h.title)}</h3>
        <p>${safe(h.description)}</p>
      </article>
    `).join('');
  }
});
}


/* Agency page renderer */
if (document.body?.dataset.page === 'agency') {
const MASTER_STORAGE_KEY = 'echo_md_ahmed_master_v1';
    const FALLBACK_MASTER = {
  "settings": {
    "brandName": "MD Ahammed",
    "agencyName": "ECHO Cybersecurity & Digital Services",
    "agencyShort": "ECHO",
    "logo": "1.jpg",
    "profilePhoto": "2.jpg",
    "coverPhoto": "3.jpg",
    "footerText": "© 2027 MD Ahammed · ECHO Cybersecurity & Digital Services. All rights reserved.",
    "footerTagline": "Securing digital infrastructure & crafting modern web experiences."
  },
  "profile": {
    "name": "MD Ahammed",
    "eyebrow": "CYBERSECURITY & DIGITAL SERVICES",
    "coverHeadline": "Securing Digital Assets. Building Modern Web Solutions.",
    "tagline": "Cybersecurity Specialist · Web Developer · Digital Solutions Strategist",
    "location": "Bangladesh (Available Worldwide)",
    "availability": "Available for Projects",
    "shortIntro": "Welcome to my professional space. I specialize in web application security, vulnerability assessment, WordPress hardening, OSINT intelligence, and full-cycle digital solutions under ECHO Cybersecurity & Digital Services.",
    "website": "yourwebsite.com",
    "email": "hello@example.com",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile"
  },
  "about": {
    "headline": "Bridging Offensive Security Awareness with Resilient Digital Craftsmanship",
    "summary": "I am MD Ahammed, founder of ECHO Cybersecurity & Digital Services. My work focuses on helping individuals, creators, and growing businesses protect their web presence, recover compromised assets, and launch clean, reliable digital platforms.",
    "background": "With hands-on experience across web development, server environments, WordPress ecosystems, and security auditing, I approach every project with an attacker-informed defensive mindset. Whether auditing a web application for vulnerabilities, cleaning malware, or building a high-converting site from scratch, clarity and technical precision remain my top priorities.",
    "goals": "My goal is to make practical cybersecurity hygiene, structured OSINT research, and dependable digital execution accessible to businesses and professionals without unnecessary complexity or empty promises.",
    "highlights": [
      {
        "title": "Security-First Web Engineering",
        "description": "Designing and developing responsive websites built with clean architecture, hardened configurations, and performance in mind."
      },
      {
        "title": "Malware Remediation & Hardening",
        "description": "Diagnosing compromised WordPress installations, removing malicious payloads, patching entry points, and implementing layered defenses."
      },
      {
        "title": "OSINT & Digital Exposure Analysis",
        "description": "Conducting structured open-source intelligence reviews to help clients understand and reduce their public attack surface."
      },
      {
        "title": "End-to-End Digital Operations",
        "description": "Providing dependable administrative, document conversion, media editing, and business advertising assistance."
      }
    ]
  },
  "skills": [
    "Vulnerability Assessment (VAPT)",
    "Website Security",
    "WordPress Hardening",
    "Malware Removal",
    "OSINT Intelligence",
    "Web Development",
    "Security Auditing",
    "Digital Strategy",
    "Media & Design"
  ],
  "contact": {
    "email": "hello@example.com",
    "phone": "+880 1XXX-XXXXXX (Update in Admin)",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile",
    "location": "Bangladesh · Remote Worldwide",
    "responseTime": "Typically responds within a few hours",
    "note": "Reach out via WhatsApp, Messenger, or Email to discuss security audits, website recovery, web development, or digital support."
  },
  "socialLinks": [
    {
      "id": "soc-1",
      "platform": "GitHub",
      "handle": "@your-username",
      "url": "https://github.com/your-username",
      "icon": "fa-brands fa-github"
    },
    {
      "id": "soc-2",
      "platform": "LinkedIn",
      "handle": "MD Ahammed",
      "url": "https://www.linkedin.com/in/your-profile",
      "icon": "fa-brands fa-linkedin"
    },
    {
      "id": "soc-3",
      "platform": "Facebook",
      "handle": "ECHO Cybersecurity & Digital Services",
      "url": "https://facebook.com/your-profile",
      "icon": "fa-brands fa-facebook"
    }
  ],
  "posts": [
    {
      "id": "post-welcome-1",
      "title": "Welcome to ECHO Cybersecurity & Digital Services",
      "description": "Welcome to my official portfolio and digital services hub. Here I share technical updates, security insights, web development showcases, and service announcements. Click 'MD' in the top-left header anytime to open the Admin Panel and manage all site content via master.json.",
      "date": "2026-11-20",
      "image": "3.jpg",
      "tags": [
        "ECHO",
        "Cybersecurity",
        "Portfolio",
        "Web Development"
      ],
      "codeUrl": "https://github.com/your-username",
      "contactUrl": "contact.html"
    },
    {
      "id": "post-vapt-2",
      "title": "Web Application Security & WordPress Hardening Checklist",
      "description": "A structured approach to securing modern web properties: principle of least privilege, strict input validation, HTTP security headers, file integrity monitoring, and proactive vulnerability assessments before deployment.",
      "date": "2026-11-15",
      "image": "",
      "tags": [
        "VAPT",
        "WordPress Security",
        "Security Auditing"
      ],
      "codeUrl": "",
      "contactUrl": "services.html"
    }
  ],
  "services": [
    {
      "id": "srv-1",
      "category": "Cybersecurity",
      "title": "Vulnerability Assessment and Penetration Testing (VAPT)",
      "description": "Systematic identification and verification of security weaknesses across web applications and digital assets with actionable remediation guidance.",
      "icon": "fa-solid fa-shield-halved",
      "features": [
        "OWASP Top 10 Testing",
        "Detailed Risk Report",
        "Remediation Roadmap"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Includes passive and active reconnaissance, manual OWASP Top 10 verification, business logic testing, CVSS severity scoring, and a step-by-step developer remediation guide."
    },
    {
      "id": "srv-2",
      "category": "Cybersecurity",
      "title": "Professional Website Security",
      "description": "Comprehensive protection setup including firewall configuration, SSL/TLS enforcement, secure headers, and continuous hardening best practices.",
      "icon": "fa-solid fa-lock",
      "features": [
        "WAF & DNS Protection",
        "HTTP Security Headers",
        "Access Control Audit"
      ],
      "featured": true,
      "image": "1.jpg",
      "details": "Covers Cloudflare/WAF rule tuning, HTTPS/HSTS enforcement, Content-Security-Policy & X-Frame-Options headers, and server hardening."
    },
    {
      "id": "srv-3",
      "category": "Cybersecurity",
      "title": "WordPress Malware Removal",
      "description": "Thorough inspection and cleanup of infected WordPress core files, themes, plugins, and databases to restore clean site operation.",
      "icon": "fa-solid fa-bug-slash",
      "features": [
        "Backdoor & Shell Removal",
        "Database Sanitization",
        "Post-Cleanup Hardening"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Full file-by-file core integrity verification, obfuscated PHP backdoor cleanup, database injection scrubbing, and post-recovery firewall setup."
    },
    {
      "id": "srv-4",
      "category": "Cybersecurity",
      "title": "Recover Hacked Websites",
      "description": "Incident response assistance to regain control of compromised websites, patch exploited entry points, and assist with blacklist review requests.",
      "icon": "fa-solid fa-kit-medical",
      "features": [
        "Incident Triage",
        "Entry-Point Patching",
        "Safe Restoration"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Rapid containment of defaced or blacklisted websites, credential rotation, vulnerability patching, and Google Safe Browsing reconsideration support."
    },
    {
      "id": "srv-5",
      "category": "Cybersecurity",
      "title": "WordPress Security Hardening",
      "description": "Locking down administrative endpoints, file permissions, login security, and plugin configurations to reduce attack surface.",
      "icon": "fa-solid fa-server",
      "features": [
        "Login & 2FA Hardening",
        "File Permission Lockdown",
        "Security Policy Setup"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Secures wp-config.php, disables XML-RPC/file editing, enforces strong 2FA authentication, and applies least-privilege directory permissions."
    },
    {
      "id": "srv-6",
      "category": "Cybersecurity",
      "title": "OSINT and Digital Exposure Intelligence",
      "description": "Ethical open-source intelligence assessment to discover publicly exposed metadata, leaked credentials, and digital footprint risks.",
      "icon": "fa-solid fa-magnifying-glass-chart",
      "features": [
        "Public Footprint Mapping",
        "Exposure Assessment",
        "Privacy Recommendations"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Maps exposed subdomains, public repositories, breach exposure indicators, and metadata leaks with actionable privacy mitigation steps."
    },
    {
      "id": "srv-7",
      "category": "Cybersecurity",
      "title": "Security Auditing",
      "description": "In-depth configuration and architecture review of websites, hosting panels, and digital workflows against security standards.",
      "icon": "fa-solid fa-clipboard-check",
      "features": [
        "Configuration Review",
        "Vulnerability Prioritization",
        "Executive Summary"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Holistic audit of DNS, SSL/TLS ciphers, hosting access controls, CMS plugins, and operational security posture."
    },
    {
      "id": "srv-8",
      "category": "Web and Digital Services",
      "title": "Website Design and Development",
      "description": "Modern, fast, mobile-first websites and portfolios engineered with clean HTML5, CSS3, JavaScript, or CMS platforms.",
      "icon": "fa-solid fa-code",
      "features": [
        "Responsive UI/UX",
        "SEO-Ready Structure",
        "Performance Optimization"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Custom responsive frontend and CMS builds engineered for fast Core Web Vitals, clean semantic HTML, dark/light theme support, and SEO readiness."
    },
    {
      "id": "srv-9",
      "category": "Web and Digital Services",
      "title": "Web Hosting Assistance",
      "description": "Guidance and technical setup for domain configuration, DNS records, SSL certificates, migrations, and hosting optimization.",
      "icon": "fa-solid fa-cloud-arrow-up",
      "features": [
        "Domain & DNS Setup",
        "Site Migration",
        "SSL & Speed Tuning"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "End-to-end cPanel/VPS setup, domain & DNS routing (A, CNAME, MX, SPF/DKIM), zero-downtime migrations, and SSL activation."
    },
    {
      "id": "srv-10",
      "category": "Web and Digital Services",
      "title": "Social Account Recovery Assistance",
      "description": "Step-by-step technical guidance and official appeal preparation to help recover compromised or locked social media accounts.",
      "icon": "fa-solid fa-user-shield",
      "features": [
        "Official Appeal Guidance",
        "Security Checkup",
        "2FA Recovery Setup"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Structured recovery checklist, identity verification preparation, official platform appeal formatting, and post-recovery 2FA lockdown."
    },
    {
      "id": "srv-11",
      "category": "Web and Digital Services",
      "title": "Meta Verification Assistance",
      "description": "Eligibility review, profile readiness checklist, and documentation preparation support for Meta verification applications.",
      "icon": "fa-solid fa-circle-check",
      "features": [
        "Profile Readiness Audit",
        "Documentation Checklist",
        "Application Guidance"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Evaluates notability, profile completeness, two-factor security, and official documentation requirements prior to submission."
    },
    {
      "id": "srv-12",
      "category": "Web and Digital Services",
      "title": "Business Advertising",
      "description": "Structured digital ad campaign setup, audience targeting, and creative presentation to help businesses reach relevant customers.",
      "icon": "fa-solid fa-bullhorn",
      "features": [
        "Campaign Setup",
        "Audience Targeting",
        "Creative Ad Copy"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Sets up Meta and search ad funnels, audience segmentation, conversion tracking pixels, and high-clarity ad visuals."
    },
    {
      "id": "srv-13",
      "category": "General Digital Services",
      "title": "Microsoft Word & Excel",
      "description": "Professional document formatting, structured spreadsheets, formulas, reports, and clean business templates.",
      "icon": "fa-solid fa-file-excel",
      "features": [
        "Formatted Reports",
        "Dynamic Spreadsheets",
        "Data Organization"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Creates executive Word reports, automated Excel trackers with formulas/charts, and standardized business documentation."
    },
    {
      "id": "srv-14",
      "category": "General Digital Services",
      "title": "Photo & Video Editing",
      "description": "Clean visual retouching, background refinement, social media graphics, and engaging short-form or promotional video edits.",
      "icon": "fa-solid fa-photo-film",
      "features": [
        "Color & Retouching",
        "Social Media Cuts",
        "Brand Consistency"
      ],
      "featured": false,
      "image": "2.jpg",
      "details": "Delivers portrait retouching, social media promotional graphics, clean color grading, and crisp short-form video cuts."
    },
    {
      "id": "srv-15",
      "category": "General Digital Services",
      "title": "Logo & Advertisement Design",
      "description": "Distinctive brand marks and high-clarity promotional banners crafted for digital platforms and print materials.",
      "icon": "fa-solid fa-pen-nib",
      "features": [
        "Brand Identity Marks",
        "Promotional Banners",
        "High-Res Exports"
      ],
      "featured": true,
      "image": "1.jpg",
      "details": "Designs memorable brand emblems, social banners, and marketing creatives in high-resolution web and print formats."
    },
    {
      "id": "srv-16",
      "category": "General Digital Services",
      "title": "PDF to Word & Excel Conversion",
      "description": "Accurate conversion of static PDF files into clean, editable Word documents and structured Excel spreadsheets.",
      "icon": "fa-solid fa-file-export",
      "features": [
        "Layout Preservation",
        "Table Extraction",
        "Manual Accuracy Check"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Preserves tables, typography, and multi-column formatting when converting PDFs into editable DOCX and XLSX files."
    },
    {
      "id": "srv-17",
      "category": "General Digital Services",
      "title": "Virtual Assistant, Research & Data Entry",
      "description": "Reliable online research, structured data entry, email management, and day-to-day administrative support.",
      "icon": "fa-solid fa-headset",
      "features": [
        "Online Research",
        "Accurate Data Entry",
        "Email & Admin Support"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Provides structured web research, CRM/spreadsheet data entry, inbox triage, and ongoing operational support."
    }
  ],
  "certificates": [],
  "photos": [
    {
      "id": "photo-1",
      "title": "ECHO Brand Identity",
      "description": "Official emblem for ECHO Cybersecurity & Digital Services.",
      "image": "1.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-2",
      "title": "MD Ahammed — Portrait",
      "description": "Founder & Cybersecurity Specialist at ECHO Cybersecurity & Digital Services.",
      "image": "2.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-3",
      "title": "ECHO Digital Workspace Banner",
      "description": "Cybersecurity and modern web engineering visual banner.",
      "image": "3.jpg",
      "date": "2026-11-20"
    }
  ],
  "agency": {
    "name": "ECHO Cybersecurity & Digital Services",
    "tagline": "Resilient Security. Modern Web Craftsmanship. Reliable Digital Execution.",
    "intro": "ECHO Cybersecurity & Digital Services is a specialized independent digital practice led by MD Ahammed. We combine practical cybersecurity defense, web engineering, and everyday digital operations into one cohesive, dependable service experience.",
    "mission": "To empower businesses, creators, and professionals with secure web platforms, transparent security assessments, and dependable digital support—delivered with integrity, precision, and clear communication.",
    "whyChoose": [
      {
        "title": "Security-First Mindset",
        "description": "Every website, audit, and digital workflow is approached with proactive risk awareness and clean technical standards."
      },
      {
        "title": "Honest, Realistic Guidance",
        "description": "No exaggerated claims or false guarantees—only transparent diagnostics, documented findings, and practical solutions."
      },
      {
        "title": "Unified Technical & Creative Support",
        "description": "From vulnerability assessments and malware cleanup to web development, design, and admin support under one roof."
      },
      {
        "title": "Direct Communication",
        "description": "Work directly with the practitioner handling your project for faster clarity, accountability, and tailored execution."
      }
    ],
    "process": [
      {
        "step": "01",
        "title": "Discovery & Scope",
        "description": "We review your current website, security concern, or digital project requirements to define clear objectives."
      },
      {
        "step": "02",
        "title": "Assessment & Architecture",
        "description": "Conducting structured security analysis, technical planning, or creative layout preparation tailored to your goals."
      },
      {
        "step": "03",
        "title": "Execution & Hardening",
        "description": "Implementing fixes, building responsive interfaces, or completing digital deliverables with rigorous quality checks."
      },
      {
        "step": "04",
        "title": "Delivery & Ongoing Guidance",
        "description": "Providing clear documentation, post-delivery walkthroughs, and actionable recommendations for long-term resilience."
      }
    ],
    "highlights": [
      {
        "title": "Web Vulnerability & Hardening Audits",
        "category": "Cybersecurity",
        "description": "Structured security reviews identifying misconfigurations, outdated components, and exposure risks before attackers do."
      },
      {
        "title": "Compromised WordPress Recovery",
        "category": "Incident Response",
        "description": "End-to-end malware removal, backdoor cleanup, and defensive hardening for business and personal WordPress sites."
      },
      {
        "title": "Custom Portfolio & Agency Web Platforms",
        "category": "Web Development",
        "description": "Fast, responsive, JSON-powered websites designed for clarity, dark/light adaptability, and effortless maintenance."
      }
    ]
  },
  "serviceCategories": [
    "Cybersecurity",
    "Web and Digital Services",
    "General Digital Services"
  ]
};
    const $ = id => document.getElementById(id);
    const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
    function safeHref(url) {
      const u = String(url ?? '').trim();
      if (!u) return '#';
      if (/^(https?:\/\/|mailto:|tel:|#|\.?\/?[a-zA-Z0-9_\-./]+\.html)/i.test(u)) return safe(u);
      return '#';
    }
    async function getMaster() {
      if (window.location.protocol !== 'file:') {
        try {
          const res = await fetch(`master.json?t=${Date.now()}`, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            try { localStorage.setItem(MASTER_STORAGE_KEY, JSON.stringify(data)); } catch(e) {}
            return data;
          }
        } catch(e) {}
      }
      try {
        const local = localStorage.getItem(MASTER_STORAGE_KEY);
        if (local) return JSON.parse(local);
      } catch(e) {}
      return FALLBACK_MASTER;
    }
    function initCommonUI(master) {
      const toggleBtn = $('themeToggle');
      const iconWrap = $('themeIconWrap');
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      function applyUI(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (iconWrap) iconWrap.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
      }
      let saved = null;
      try { saved = localStorage.getItem('theme'); } catch(e) {}
      applyUI(saved || (media.matches ? 'dark' : 'light'));
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          try { localStorage.setItem('theme', next); } catch(e) {}
          applyUI(next);
        });
      }
      media.addEventListener('change', e => {
        let manual = null;
        try { manual = localStorage.getItem('theme'); } catch(err) {}
        if (!manual) applyUI(e.matches ? 'dark' : 'light');
      });
      const menuBtn = $('mobileMenuBtn');
      const drawer = $('mobileDrawer');
      if (menuBtn && drawer) {
        menuBtn.addEventListener('click', () => drawer.classList.toggle('open'));
      }
      if (master?.settings) {
        if ($('footerText')) $('footerText').textContent = master.settings.footerText || '';
        if ($('footerTagline')) $('footerTagline').textContent = master.settings.footerTagline || '';
      }
    }
    
document.addEventListener('DOMContentLoaded', async () => {
  const master = await getMaster();
  initCommonUI(master);
  const ag = master.agency || {};
  if ($('agHeroTitle')) $('agHeroTitle').textContent = ag.name || 'ECHO Cybersecurity & Digital Services';
  if ($('agHeroTagline')) $('agHeroTagline').textContent = ag.tagline || '';
  if ($('agHeroIntro')) $('agHeroIntro').textContent = ag.intro || '';
  if ($('agMissionText')) $('agMissionText').textContent = ag.mission || '';

  if ($('agWhyGrid')) {
    $('agWhyGrid').innerHTML = (ag.whyChoose || []).map(w => `
      <article class="panel ag-card">
        <h3><i class="fa-solid fa-shield-check" style="color:var(--cyan);margin-right:8px;"></i>${safe(w.title)}</h3>
        <p>${safe(w.description)}</p>
      </article>
    `).join('');
  }

  if ($('agProcessGrid')) {
    $('agProcessGrid').innerHTML = (ag.process || []).map(p => `
      <article class="panel ag-card">
        <div class="step-num">${safe(p.step)}</div>
        <h3>${safe(p.title)}</h3>
        <p>${safe(p.description)}</p>
      </article>
    `).join('');
  }

  if ($('agHighlightsGrid')) {
    $('agHighlightsGrid').innerHTML = (ag.highlights || []).map(h => `
      <article class="panel ag-card">
        <span class="hl-badge">${safe(h.category)}</span>
        <h3>${safe(h.title)}</h3>
        <p>${safe(h.description)}</p>
      </article>
    `).join('');
  }
});
}


/* Certificates page renderer */
if (document.body?.dataset.page === 'certificates') {
const MASTER_STORAGE_KEY = 'echo_md_ahmed_master_v1';
    const FALLBACK_MASTER = {
  "settings": {
    "brandName": "MD Ahammed",
    "agencyName": "ECHO Cybersecurity & Digital Services",
    "agencyShort": "ECHO",
    "logo": "1.jpg",
    "profilePhoto": "2.jpg",
    "coverPhoto": "3.jpg",
    "footerText": "© 2027 MD Ahammed · ECHO Cybersecurity & Digital Services. All rights reserved.",
    "footerTagline": "Securing digital infrastructure & crafting modern web experiences."
  },
  "profile": {
    "name": "MD Ahammed",
    "eyebrow": "CYBERSECURITY & DIGITAL SERVICES",
    "coverHeadline": "Securing Digital Assets. Building Modern Web Solutions.",
    "tagline": "Cybersecurity Specialist · Web Developer · Digital Solutions Strategist",
    "location": "Bangladesh (Available Worldwide)",
    "availability": "Available for Projects",
    "shortIntro": "Welcome to my professional space. I specialize in web application security, vulnerability assessment, WordPress hardening, OSINT intelligence, and full-cycle digital solutions under ECHO Cybersecurity & Digital Services.",
    "website": "yourwebsite.com",
    "email": "hello@example.com",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile"
  },
  "about": {
    "headline": "Bridging Offensive Security Awareness with Resilient Digital Craftsmanship",
    "summary": "I am MD Ahammed, founder of ECHO Cybersecurity & Digital Services. My work focuses on helping individuals, creators, and growing businesses protect their web presence, recover compromised assets, and launch clean, reliable digital platforms.",
    "background": "With hands-on experience across web development, server environments, WordPress ecosystems, and security auditing, I approach every project with an attacker-informed defensive mindset. Whether auditing a web application for vulnerabilities, cleaning malware, or building a high-converting site from scratch, clarity and technical precision remain my top priorities.",
    "goals": "My goal is to make practical cybersecurity hygiene, structured OSINT research, and dependable digital execution accessible to businesses and professionals without unnecessary complexity or empty promises.",
    "highlights": [
      {
        "title": "Security-First Web Engineering",
        "description": "Designing and developing responsive websites built with clean architecture, hardened configurations, and performance in mind."
      },
      {
        "title": "Malware Remediation & Hardening",
        "description": "Diagnosing compromised WordPress installations, removing malicious payloads, patching entry points, and implementing layered defenses."
      },
      {
        "title": "OSINT & Digital Exposure Analysis",
        "description": "Conducting structured open-source intelligence reviews to help clients understand and reduce their public attack surface."
      },
      {
        "title": "End-to-End Digital Operations",
        "description": "Providing dependable administrative, document conversion, media editing, and business advertising assistance."
      }
    ]
  },
  "skills": [
    "Vulnerability Assessment (VAPT)",
    "Website Security",
    "WordPress Hardening",
    "Malware Removal",
    "OSINT Intelligence",
    "Web Development",
    "Security Auditing",
    "Digital Strategy",
    "Media & Design"
  ],
  "contact": {
    "email": "hello@example.com",
    "phone": "+880 1XXX-XXXXXX (Update in Admin)",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile",
    "location": "Bangladesh · Remote Worldwide",
    "responseTime": "Typically responds within a few hours",
    "note": "Reach out via WhatsApp, Messenger, or Email to discuss security audits, website recovery, web development, or digital support."
  },
  "socialLinks": [
    {
      "id": "soc-1",
      "platform": "GitHub",
      "handle": "@your-username",
      "url": "https://github.com/your-username",
      "icon": "fa-brands fa-github"
    },
    {
      "id": "soc-2",
      "platform": "LinkedIn",
      "handle": "MD Ahammed",
      "url": "https://www.linkedin.com/in/your-profile",
      "icon": "fa-brands fa-linkedin"
    },
    {
      "id": "soc-3",
      "platform": "Facebook",
      "handle": "ECHO Cybersecurity & Digital Services",
      "url": "https://facebook.com/your-profile",
      "icon": "fa-brands fa-facebook"
    }
  ],
  "posts": [
    {
      "id": "post-welcome-1",
      "title": "Welcome to ECHO Cybersecurity & Digital Services",
      "description": "Welcome to my official portfolio and digital services hub. Here I share technical updates, security insights, web development showcases, and service announcements. Click 'MD' in the top-left header anytime to open the Admin Panel and manage all site content via master.json.",
      "date": "2026-11-20",
      "image": "3.jpg",
      "tags": [
        "ECHO",
        "Cybersecurity",
        "Portfolio",
        "Web Development"
      ],
      "codeUrl": "https://github.com/your-username",
      "contactUrl": "contact.html"
    },
    {
      "id": "post-vapt-2",
      "title": "Web Application Security & WordPress Hardening Checklist",
      "description": "A structured approach to securing modern web properties: principle of least privilege, strict input validation, HTTP security headers, file integrity monitoring, and proactive vulnerability assessments before deployment.",
      "date": "2026-11-15",
      "image": "",
      "tags": [
        "VAPT",
        "WordPress Security",
        "Security Auditing"
      ],
      "codeUrl": "",
      "contactUrl": "services.html"
    }
  ],
  "services": [
    {
      "id": "srv-1",
      "category": "Cybersecurity",
      "title": "Vulnerability Assessment and Penetration Testing (VAPT)",
      "description": "Systematic identification and verification of security weaknesses across web applications and digital assets with actionable remediation guidance.",
      "icon": "fa-solid fa-shield-halved",
      "features": [
        "OWASP Top 10 Testing",
        "Detailed Risk Report",
        "Remediation Roadmap"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Includes passive and active reconnaissance, manual OWASP Top 10 verification, business logic testing, CVSS severity scoring, and a step-by-step developer remediation guide."
    },
    {
      "id": "srv-2",
      "category": "Cybersecurity",
      "title": "Professional Website Security",
      "description": "Comprehensive protection setup including firewall configuration, SSL/TLS enforcement, secure headers, and continuous hardening best practices.",
      "icon": "fa-solid fa-lock",
      "features": [
        "WAF & DNS Protection",
        "HTTP Security Headers",
        "Access Control Audit"
      ],
      "featured": true,
      "image": "1.jpg",
      "details": "Covers Cloudflare/WAF rule tuning, HTTPS/HSTS enforcement, Content-Security-Policy & X-Frame-Options headers, and server hardening."
    },
    {
      "id": "srv-3",
      "category": "Cybersecurity",
      "title": "WordPress Malware Removal",
      "description": "Thorough inspection and cleanup of infected WordPress core files, themes, plugins, and databases to restore clean site operation.",
      "icon": "fa-solid fa-bug-slash",
      "features": [
        "Backdoor & Shell Removal",
        "Database Sanitization",
        "Post-Cleanup Hardening"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Full file-by-file core integrity verification, obfuscated PHP backdoor cleanup, database injection scrubbing, and post-recovery firewall setup."
    },
    {
      "id": "srv-4",
      "category": "Cybersecurity",
      "title": "Recover Hacked Websites",
      "description": "Incident response assistance to regain control of compromised websites, patch exploited entry points, and assist with blacklist review requests.",
      "icon": "fa-solid fa-kit-medical",
      "features": [
        "Incident Triage",
        "Entry-Point Patching",
        "Safe Restoration"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Rapid containment of defaced or blacklisted websites, credential rotation, vulnerability patching, and Google Safe Browsing reconsideration support."
    },
    {
      "id": "srv-5",
      "category": "Cybersecurity",
      "title": "WordPress Security Hardening",
      "description": "Locking down administrative endpoints, file permissions, login security, and plugin configurations to reduce attack surface.",
      "icon": "fa-solid fa-server",
      "features": [
        "Login & 2FA Hardening",
        "File Permission Lockdown",
        "Security Policy Setup"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Secures wp-config.php, disables XML-RPC/file editing, enforces strong 2FA authentication, and applies least-privilege directory permissions."
    },
    {
      "id": "srv-6",
      "category": "Cybersecurity",
      "title": "OSINT and Digital Exposure Intelligence",
      "description": "Ethical open-source intelligence assessment to discover publicly exposed metadata, leaked credentials, and digital footprint risks.",
      "icon": "fa-solid fa-magnifying-glass-chart",
      "features": [
        "Public Footprint Mapping",
        "Exposure Assessment",
        "Privacy Recommendations"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Maps exposed subdomains, public repositories, breach exposure indicators, and metadata leaks with actionable privacy mitigation steps."
    },
    {
      "id": "srv-7",
      "category": "Cybersecurity",
      "title": "Security Auditing",
      "description": "In-depth configuration and architecture review of websites, hosting panels, and digital workflows against security standards.",
      "icon": "fa-solid fa-clipboard-check",
      "features": [
        "Configuration Review",
        "Vulnerability Prioritization",
        "Executive Summary"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Holistic audit of DNS, SSL/TLS ciphers, hosting access controls, CMS plugins, and operational security posture."
    },
    {
      "id": "srv-8",
      "category": "Web and Digital Services",
      "title": "Website Design and Development",
      "description": "Modern, fast, mobile-first websites and portfolios engineered with clean HTML5, CSS3, JavaScript, or CMS platforms.",
      "icon": "fa-solid fa-code",
      "features": [
        "Responsive UI/UX",
        "SEO-Ready Structure",
        "Performance Optimization"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Custom responsive frontend and CMS builds engineered for fast Core Web Vitals, clean semantic HTML, dark/light theme support, and SEO readiness."
    },
    {
      "id": "srv-9",
      "category": "Web and Digital Services",
      "title": "Web Hosting Assistance",
      "description": "Guidance and technical setup for domain configuration, DNS records, SSL certificates, migrations, and hosting optimization.",
      "icon": "fa-solid fa-cloud-arrow-up",
      "features": [
        "Domain & DNS Setup",
        "Site Migration",
        "SSL & Speed Tuning"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "End-to-end cPanel/VPS setup, domain & DNS routing (A, CNAME, MX, SPF/DKIM), zero-downtime migrations, and SSL activation."
    },
    {
      "id": "srv-10",
      "category": "Web and Digital Services",
      "title": "Social Account Recovery Assistance",
      "description": "Step-by-step technical guidance and official appeal preparation to help recover compromised or locked social media accounts.",
      "icon": "fa-solid fa-user-shield",
      "features": [
        "Official Appeal Guidance",
        "Security Checkup",
        "2FA Recovery Setup"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Structured recovery checklist, identity verification preparation, official platform appeal formatting, and post-recovery 2FA lockdown."
    },
    {
      "id": "srv-11",
      "category": "Web and Digital Services",
      "title": "Meta Verification Assistance",
      "description": "Eligibility review, profile readiness checklist, and documentation preparation support for Meta verification applications.",
      "icon": "fa-solid fa-circle-check",
      "features": [
        "Profile Readiness Audit",
        "Documentation Checklist",
        "Application Guidance"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Evaluates notability, profile completeness, two-factor security, and official documentation requirements prior to submission."
    },
    {
      "id": "srv-12",
      "category": "Web and Digital Services",
      "title": "Business Advertising",
      "description": "Structured digital ad campaign setup, audience targeting, and creative presentation to help businesses reach relevant customers.",
      "icon": "fa-solid fa-bullhorn",
      "features": [
        "Campaign Setup",
        "Audience Targeting",
        "Creative Ad Copy"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Sets up Meta and search ad funnels, audience segmentation, conversion tracking pixels, and high-clarity ad visuals."
    },
    {
      "id": "srv-13",
      "category": "General Digital Services",
      "title": "Microsoft Word & Excel",
      "description": "Professional document formatting, structured spreadsheets, formulas, reports, and clean business templates.",
      "icon": "fa-solid fa-file-excel",
      "features": [
        "Formatted Reports",
        "Dynamic Spreadsheets",
        "Data Organization"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Creates executive Word reports, automated Excel trackers with formulas/charts, and standardized business documentation."
    },
    {
      "id": "srv-14",
      "category": "General Digital Services",
      "title": "Photo & Video Editing",
      "description": "Clean visual retouching, background refinement, social media graphics, and engaging short-form or promotional video edits.",
      "icon": "fa-solid fa-photo-film",
      "features": [
        "Color & Retouching",
        "Social Media Cuts",
        "Brand Consistency"
      ],
      "featured": false,
      "image": "2.jpg",
      "details": "Delivers portrait retouching, social media promotional graphics, clean color grading, and crisp short-form video cuts."
    },
    {
      "id": "srv-15",
      "category": "General Digital Services",
      "title": "Logo & Advertisement Design",
      "description": "Distinctive brand marks and high-clarity promotional banners crafted for digital platforms and print materials.",
      "icon": "fa-solid fa-pen-nib",
      "features": [
        "Brand Identity Marks",
        "Promotional Banners",
        "High-Res Exports"
      ],
      "featured": true,
      "image": "1.jpg",
      "details": "Designs memorable brand emblems, social banners, and marketing creatives in high-resolution web and print formats."
    },
    {
      "id": "srv-16",
      "category": "General Digital Services",
      "title": "PDF to Word & Excel Conversion",
      "description": "Accurate conversion of static PDF files into clean, editable Word documents and structured Excel spreadsheets.",
      "icon": "fa-solid fa-file-export",
      "features": [
        "Layout Preservation",
        "Table Extraction",
        "Manual Accuracy Check"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Preserves tables, typography, and multi-column formatting when converting PDFs into editable DOCX and XLSX files."
    },
    {
      "id": "srv-17",
      "category": "General Digital Services",
      "title": "Virtual Assistant, Research & Data Entry",
      "description": "Reliable online research, structured data entry, email management, and day-to-day administrative support.",
      "icon": "fa-solid fa-headset",
      "features": [
        "Online Research",
        "Accurate Data Entry",
        "Email & Admin Support"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Provides structured web research, CRM/spreadsheet data entry, inbox triage, and ongoing operational support."
    }
  ],
  "certificates": [],
  "photos": [
    {
      "id": "photo-1",
      "title": "ECHO Brand Identity",
      "description": "Official emblem for ECHO Cybersecurity & Digital Services.",
      "image": "1.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-2",
      "title": "MD Ahammed — Portrait",
      "description": "Founder & Cybersecurity Specialist at ECHO Cybersecurity & Digital Services.",
      "image": "2.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-3",
      "title": "ECHO Digital Workspace Banner",
      "description": "Cybersecurity and modern web engineering visual banner.",
      "image": "3.jpg",
      "date": "2026-11-20"
    }
  ],
  "agency": {
    "name": "ECHO Cybersecurity & Digital Services",
    "tagline": "Resilient Security. Modern Web Craftsmanship. Reliable Digital Execution.",
    "intro": "ECHO Cybersecurity & Digital Services is a specialized independent digital practice led by MD Ahammed. We combine practical cybersecurity defense, web engineering, and everyday digital operations into one cohesive, dependable service experience.",
    "mission": "To empower businesses, creators, and professionals with secure web platforms, transparent security assessments, and dependable digital support—delivered with integrity, precision, and clear communication.",
    "whyChoose": [
      {
        "title": "Security-First Mindset",
        "description": "Every website, audit, and digital workflow is approached with proactive risk awareness and clean technical standards."
      },
      {
        "title": "Honest, Realistic Guidance",
        "description": "No exaggerated claims or false guarantees—only transparent diagnostics, documented findings, and practical solutions."
      },
      {
        "title": "Unified Technical & Creative Support",
        "description": "From vulnerability assessments and malware cleanup to web development, design, and admin support under one roof."
      },
      {
        "title": "Direct Communication",
        "description": "Work directly with the practitioner handling your project for faster clarity, accountability, and tailored execution."
      }
    ],
    "process": [
      {
        "step": "01",
        "title": "Discovery & Scope",
        "description": "We review your current website, security concern, or digital project requirements to define clear objectives."
      },
      {
        "step": "02",
        "title": "Assessment & Architecture",
        "description": "Conducting structured security analysis, technical planning, or creative layout preparation tailored to your goals."
      },
      {
        "step": "03",
        "title": "Execution & Hardening",
        "description": "Implementing fixes, building responsive interfaces, or completing digital deliverables with rigorous quality checks."
      },
      {
        "step": "04",
        "title": "Delivery & Ongoing Guidance",
        "description": "Providing clear documentation, post-delivery walkthroughs, and actionable recommendations for long-term resilience."
      }
    ],
    "highlights": [
      {
        "title": "Web Vulnerability & Hardening Audits",
        "category": "Cybersecurity",
        "description": "Structured security reviews identifying misconfigurations, outdated components, and exposure risks before attackers do."
      },
      {
        "title": "Compromised WordPress Recovery",
        "category": "Incident Response",
        "description": "End-to-end malware removal, backdoor cleanup, and defensive hardening for business and personal WordPress sites."
      },
      {
        "title": "Custom Portfolio & Agency Web Platforms",
        "category": "Web Development",
        "description": "Fast, responsive, JSON-powered websites designed for clarity, dark/light adaptability, and effortless maintenance."
      }
    ]
  },
  "serviceCategories": [
    "Cybersecurity",
    "Web and Digital Services",
    "General Digital Services"
  ]
};
    const $ = id => document.getElementById(id);
    const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
    function safeHref(url) {
      const u = String(url ?? '').trim();
      if (!u) return '#';
      if (/^(https?:\/\/|mailto:|tel:|#|\.?\/?[a-zA-Z0-9_\-./ %()]+\.(html|pdf))/i.test(u)) return safe(u);
      return '#';
    }
    async function getMaster() {
      if (window.location.protocol !== 'file:') {
        try {
          const res = await fetch(`master.json?t=${Date.now()}`, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            try { localStorage.setItem(MASTER_STORAGE_KEY, JSON.stringify(data)); } catch(e) {}
            return data;
          }
        } catch(e) {}
      }
      try {
        const local = localStorage.getItem(MASTER_STORAGE_KEY);
        if (local) return JSON.parse(local);
      } catch(e) {}
      return FALLBACK_MASTER;
    }
    function initCommonUI(master) {
      const toggleBtn = $('themeToggle');
      const iconWrap = $('themeIconWrap');
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      function applyUI(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (iconWrap) iconWrap.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
      }
      let saved = null;
      try { saved = localStorage.getItem('theme'); } catch(e) {}
      applyUI(saved || (media.matches ? 'dark' : 'light'));
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          try { localStorage.setItem('theme', next); } catch(e) {}
          applyUI(next);
        });
      }
      media.addEventListener('change', e => {
        let manual = null;
        try { manual = localStorage.getItem('theme'); } catch(err) {}
        if (!manual) applyUI(e.matches ? 'dark' : 'light');
      });
      if (master?.settings) {
        if ($('footerText')) $('footerText').textContent = master.settings.footerText || '';
        if ($('footerTagline')) $('footerTagline').textContent = master.settings.footerTagline || '';
      }
    }
    
document.addEventListener('DOMContentLoaded', async () => {
  const master = await getMaster();
  initCommonUI(master);
  const certs = Array.isArray(master.certificates) ? master.certificates : [];
  const grid = $('certsGrid');
  const lb = $('certLightbox');
  const tabsWrap = $('certCategoryTabs');
  const searchInput = $('certSearchInput');
  const countLabel = $('certsCountLabel');

  const categories = ['All', ...new Set(certs.map(c => c.category).filter(Boolean))];
  let activeCat = 'All';
  let query = '';

  if (tabsWrap) {
    tabsWrap.innerHTML = categories.map(cat => {
      const count = cat === 'All' ? certs.length : certs.filter(c => c.category === cat).length;
      return `<button type="button" class="cat-tab ${cat === 'All' ? 'active' : ''}" data-cat="${safe(cat)}">${safe(cat)} (${count})</button>`;
    }).join('');

    tabsWrap.addEventListener('click', e => {
      const btn = e.target.closest('.cat-tab');
      if (!btn) return;
      activeCat = btn.dataset.cat || 'All';
      tabsWrap.querySelectorAll('.cat-tab').forEach(b => b.classList.toggle('active', b === btn));
      renderCerts();
    });
  }

  function renderCerts() {
    const q = query.toLowerCase().trim();
    const filtered = certs
      .map((c, idx) => ({ c, idx }))
      .filter(({ c }) => {
        if (activeCat !== 'All' && c.category !== activeCat) return false;
        if (!q) return true;
        return (
          (c.title || '').toLowerCase().includes(q) ||
          (c.issuer || '').toLowerCase().includes(q) ||
          (c.category || '').toLowerCase().includes(q) ||
          (c.description || '').toLowerCase().includes(q)
        );
      });

    if (countLabel) {
      countLabel.textContent = certs.length
        ? `Showing ${filtered.length} of ${certs.length} verified certificates`
        : 'No certificates added yet';
    }

    if (!certs.length) {
      grid.innerHTML = `
        <div class="panel" style="grid-column:1/-1;text-align:center;padding:42px 24px;">
          <div style="width:56px;height:56px;border-radius:16px;margin:0 auto 14px;display:grid;place-items:center;background:var(--chip-bg);border:1px solid var(--chip-border);color:var(--cyan);font-size:22px;">
            <i class="fa-solid fa-certificate"></i>
          </div>
          <h3 style="margin:0 0 8px;font:800 20px Manrope,sans-serif;">Certificates Coming Soon</h3>
          <p style="margin:0 auto 20px;max-width:460px;color:var(--muted);font-size:14px;line-height:1.6;">
            Verified credentials and certificates will appear here once added. You can upload or link certificates anytime from the Admin Panel.
          </p>
          <a class="button button-primary" href="admin.html"><i class="fa-solid fa-plus"></i> Add Certificates in Admin</a>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.length ? filtered.map(({ c, idx }) => `
      <article class="panel cert-card">
        <div class="cert-img-frame" data-cert-idx="${idx}" title="Click to enlarge certificate">
          <img src="${safe(c.image || '1.jpg')}" alt="${safe(c.title)}" loading="lazy" referrerPolicy="no-referrer">
        </div>
        <div class="cert-body">
          <div>
            <div class="cert-meta-line">${safe(c.issuer)}${c.category ? `<span class="cert-meta-sep">·</span>${safe(c.category)}` : ''}</div>
            <h3>${safe(c.title)}</h3>
            <div class="cert-date"><i class="fa-regular fa-calendar"></i> Issued ${safe(c.date)}${c.serial ? ` · ID ${safe(c.serial.slice(0, 8))}` : ''}</div>
            <p class="cert-desc">${safe(c.description)}</p>
          </div>
          <div class="cert-actions">
            <button type="button" class="button button-primary" data-cert-idx="${idx}"><i class="fa-solid fa-expand"></i> Full View</button>
            ${c.pdfUrl ? `<a class="button button-soft" href="${safeHref(c.pdfUrl)}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf"></i> PDF</a>` : ''}
            ${c.verifyUrl ? `<a class="button button-soft" href="${safeHref(c.verifyUrl)}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Verify</a>` : ''}
          </div>
        </div>
      </article>
    `).join('') : '<div class="panel" style="grid-column:1/-1;text-align:center;color:var(--muted);">No matching certificates found. Try another keyword or category.</div>';
  }

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      query = e.target.value || '';
      renderCerts();
    });
  }

  grid.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const trigger = e.target.closest('[data-cert-idx]');
    if (!trigger) return;
    const c = certs[Number(trigger.dataset.certIdx)];
    if (!c) return;
    $('lbCertImg').src = c.image || '1.jpg';
    $('lbCertTitle').textContent = c.title || '';
    $('lbCertMeta').textContent = `${c.issuer || ''} · Issued ${c.date || ''}${c.serial ? ` · Serial ${c.serial}` : ''}`;
    const actionsEl = $('lbCertActions');
    if (actionsEl) {
      actionsEl.innerHTML = [
        c.image ? `<a class="button button-primary" href="${safe(c.image)}" target="_blank" rel="noopener"><i class="fa-regular fa-image"></i> Open Full Image</a>` : '',
        c.pdfUrl ? `<a class="button button-soft" href="${safeHref(c.pdfUrl)}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf"></i> Open PDF</a>` : '',
        c.verifyUrl ? `<a class="button button-soft" href="${safeHref(c.verifyUrl)}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Official Verification</a>` : ''
      ].join('');
    }
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
  });

  function closeLb() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }
  $('closeCertLb').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });

  renderCerts();
});
}


/* Contact page renderer */
if (document.body?.dataset.page === 'contact') {
const MASTER_STORAGE_KEY = 'echo_md_ahmed_master_v1';
    const FALLBACK_MASTER = {
  "settings": {
    "brandName": "MD Ahammed",
    "agencyName": "ECHO Cybersecurity & Digital Services",
    "agencyShort": "ECHO",
    "logo": "1.jpg",
    "profilePhoto": "2.jpg",
    "coverPhoto": "3.jpg",
    "footerText": "© 2027 MD Ahammed · ECHO Cybersecurity & Digital Services. All rights reserved.",
    "footerTagline": "Securing digital infrastructure & crafting modern web experiences."
  },
  "profile": {
    "name": "MD Ahammed",
    "eyebrow": "CYBERSECURITY & DIGITAL SERVICES",
    "coverHeadline": "Securing Digital Assets. Building Modern Web Solutions.",
    "tagline": "Cybersecurity Specialist · Web Developer · Digital Solutions Strategist",
    "location": "Bangladesh (Available Worldwide)",
    "availability": "Available for Projects",
    "shortIntro": "Welcome to my professional space. I specialize in web application security, vulnerability assessment, WordPress hardening, OSINT intelligence, and full-cycle digital solutions under ECHO Cybersecurity & Digital Services.",
    "website": "yourwebsite.com",
    "email": "hello@example.com",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile"
  },
  "about": {
    "headline": "Bridging Offensive Security Awareness with Resilient Digital Craftsmanship",
    "summary": "I am MD Ahammed, founder of ECHO Cybersecurity & Digital Services. My work focuses on helping individuals, creators, and growing businesses protect their web presence, recover compromised assets, and launch clean, reliable digital platforms.",
    "background": "With hands-on experience across web development, server environments, WordPress ecosystems, and security auditing, I approach every project with an attacker-informed defensive mindset. Whether auditing a web application for vulnerabilities, cleaning malware, or building a high-converting site from scratch, clarity and technical precision remain my top priorities.",
    "goals": "My goal is to make practical cybersecurity hygiene, structured OSINT research, and dependable digital execution accessible to businesses and professionals without unnecessary complexity or empty promises.",
    "highlights": [
      {
        "title": "Security-First Web Engineering",
        "description": "Designing and developing responsive websites built with clean architecture, hardened configurations, and performance in mind."
      },
      {
        "title": "Malware Remediation & Hardening",
        "description": "Diagnosing compromised WordPress installations, removing malicious payloads, patching entry points, and implementing layered defenses."
      },
      {
        "title": "OSINT & Digital Exposure Analysis",
        "description": "Conducting structured open-source intelligence reviews to help clients understand and reduce their public attack surface."
      },
      {
        "title": "End-to-End Digital Operations",
        "description": "Providing dependable administrative, document conversion, media editing, and business advertising assistance."
      }
    ]
  },
  "skills": [
    "Vulnerability Assessment (VAPT)",
    "Website Security",
    "WordPress Hardening",
    "Malware Removal",
    "OSINT Intelligence",
    "Web Development",
    "Security Auditing",
    "Digital Strategy",
    "Media & Design"
  ],
  "contact": {
    "email": "hello@example.com",
    "phone": "+880 1XXX-XXXXXX (Update in Admin)",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile",
    "location": "Bangladesh · Remote Worldwide",
    "responseTime": "Typically responds within a few hours",
    "note": "Reach out via WhatsApp, Messenger, or Email to discuss security audits, website recovery, web development, or digital support."
  },
  "socialLinks": [
    {
      "id": "soc-1",
      "platform": "GitHub",
      "handle": "@your-username",
      "url": "https://github.com/your-username",
      "icon": "fa-brands fa-github"
    },
    {
      "id": "soc-2",
      "platform": "LinkedIn",
      "handle": "MD Ahammed",
      "url": "https://www.linkedin.com/in/your-profile",
      "icon": "fa-brands fa-linkedin"
    },
    {
      "id": "soc-3",
      "platform": "Facebook",
      "handle": "ECHO Cybersecurity & Digital Services",
      "url": "https://facebook.com/your-profile",
      "icon": "fa-brands fa-facebook"
    }
  ],
  "posts": [
    {
      "id": "post-welcome-1",
      "title": "Welcome to ECHO Cybersecurity & Digital Services",
      "description": "Welcome to my official portfolio and digital services hub. Here I share technical updates, security insights, web development showcases, and service announcements. Click 'MD' in the top-left header anytime to open the Admin Panel and manage all site content via master.json.",
      "date": "2026-11-20",
      "image": "3.jpg",
      "tags": [
        "ECHO",
        "Cybersecurity",
        "Portfolio",
        "Web Development"
      ],
      "codeUrl": "https://github.com/your-username",
      "contactUrl": "contact.html"
    },
    {
      "id": "post-vapt-2",
      "title": "Web Application Security & WordPress Hardening Checklist",
      "description": "A structured approach to securing modern web properties: principle of least privilege, strict input validation, HTTP security headers, file integrity monitoring, and proactive vulnerability assessments before deployment.",
      "date": "2026-11-15",
      "image": "",
      "tags": [
        "VAPT",
        "WordPress Security",
        "Security Auditing"
      ],
      "codeUrl": "",
      "contactUrl": "services.html"
    }
  ],
  "services": [
    {
      "id": "srv-1",
      "category": "Cybersecurity",
      "title": "Vulnerability Assessment and Penetration Testing (VAPT)",
      "description": "Systematic identification and verification of security weaknesses across web applications and digital assets with actionable remediation guidance.",
      "icon": "fa-solid fa-shield-halved",
      "features": [
        "OWASP Top 10 Testing",
        "Detailed Risk Report",
        "Remediation Roadmap"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Includes passive and active reconnaissance, manual OWASP Top 10 verification, business logic testing, CVSS severity scoring, and a step-by-step developer remediation guide."
    },
    {
      "id": "srv-2",
      "category": "Cybersecurity",
      "title": "Professional Website Security",
      "description": "Comprehensive protection setup including firewall configuration, SSL/TLS enforcement, secure headers, and continuous hardening best practices.",
      "icon": "fa-solid fa-lock",
      "features": [
        "WAF & DNS Protection",
        "HTTP Security Headers",
        "Access Control Audit"
      ],
      "featured": true,
      "image": "1.jpg",
      "details": "Covers Cloudflare/WAF rule tuning, HTTPS/HSTS enforcement, Content-Security-Policy & X-Frame-Options headers, and server hardening."
    },
    {
      "id": "srv-3",
      "category": "Cybersecurity",
      "title": "WordPress Malware Removal",
      "description": "Thorough inspection and cleanup of infected WordPress core files, themes, plugins, and databases to restore clean site operation.",
      "icon": "fa-solid fa-bug-slash",
      "features": [
        "Backdoor & Shell Removal",
        "Database Sanitization",
        "Post-Cleanup Hardening"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Full file-by-file core integrity verification, obfuscated PHP backdoor cleanup, database injection scrubbing, and post-recovery firewall setup."
    },
    {
      "id": "srv-4",
      "category": "Cybersecurity",
      "title": "Recover Hacked Websites",
      "description": "Incident response assistance to regain control of compromised websites, patch exploited entry points, and assist with blacklist review requests.",
      "icon": "fa-solid fa-kit-medical",
      "features": [
        "Incident Triage",
        "Entry-Point Patching",
        "Safe Restoration"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Rapid containment of defaced or blacklisted websites, credential rotation, vulnerability patching, and Google Safe Browsing reconsideration support."
    },
    {
      "id": "srv-5",
      "category": "Cybersecurity",
      "title": "WordPress Security Hardening",
      "description": "Locking down administrative endpoints, file permissions, login security, and plugin configurations to reduce attack surface.",
      "icon": "fa-solid fa-server",
      "features": [
        "Login & 2FA Hardening",
        "File Permission Lockdown",
        "Security Policy Setup"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Secures wp-config.php, disables XML-RPC/file editing, enforces strong 2FA authentication, and applies least-privilege directory permissions."
    },
    {
      "id": "srv-6",
      "category": "Cybersecurity",
      "title": "OSINT and Digital Exposure Intelligence",
      "description": "Ethical open-source intelligence assessment to discover publicly exposed metadata, leaked credentials, and digital footprint risks.",
      "icon": "fa-solid fa-magnifying-glass-chart",
      "features": [
        "Public Footprint Mapping",
        "Exposure Assessment",
        "Privacy Recommendations"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Maps exposed subdomains, public repositories, breach exposure indicators, and metadata leaks with actionable privacy mitigation steps."
    },
    {
      "id": "srv-7",
      "category": "Cybersecurity",
      "title": "Security Auditing",
      "description": "In-depth configuration and architecture review of websites, hosting panels, and digital workflows against security standards.",
      "icon": "fa-solid fa-clipboard-check",
      "features": [
        "Configuration Review",
        "Vulnerability Prioritization",
        "Executive Summary"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Holistic audit of DNS, SSL/TLS ciphers, hosting access controls, CMS plugins, and operational security posture."
    },
    {
      "id": "srv-8",
      "category": "Web and Digital Services",
      "title": "Website Design and Development",
      "description": "Modern, fast, mobile-first websites and portfolios engineered with clean HTML5, CSS3, JavaScript, or CMS platforms.",
      "icon": "fa-solid fa-code",
      "features": [
        "Responsive UI/UX",
        "SEO-Ready Structure",
        "Performance Optimization"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Custom responsive frontend and CMS builds engineered for fast Core Web Vitals, clean semantic HTML, dark/light theme support, and SEO readiness."
    },
    {
      "id": "srv-9",
      "category": "Web and Digital Services",
      "title": "Web Hosting Assistance",
      "description": "Guidance and technical setup for domain configuration, DNS records, SSL certificates, migrations, and hosting optimization.",
      "icon": "fa-solid fa-cloud-arrow-up",
      "features": [
        "Domain & DNS Setup",
        "Site Migration",
        "SSL & Speed Tuning"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "End-to-end cPanel/VPS setup, domain & DNS routing (A, CNAME, MX, SPF/DKIM), zero-downtime migrations, and SSL activation."
    },
    {
      "id": "srv-10",
      "category": "Web and Digital Services",
      "title": "Social Account Recovery Assistance",
      "description": "Step-by-step technical guidance and official appeal preparation to help recover compromised or locked social media accounts.",
      "icon": "fa-solid fa-user-shield",
      "features": [
        "Official Appeal Guidance",
        "Security Checkup",
        "2FA Recovery Setup"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Structured recovery checklist, identity verification preparation, official platform appeal formatting, and post-recovery 2FA lockdown."
    },
    {
      "id": "srv-11",
      "category": "Web and Digital Services",
      "title": "Meta Verification Assistance",
      "description": "Eligibility review, profile readiness checklist, and documentation preparation support for Meta verification applications.",
      "icon": "fa-solid fa-circle-check",
      "features": [
        "Profile Readiness Audit",
        "Documentation Checklist",
        "Application Guidance"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Evaluates notability, profile completeness, two-factor security, and official documentation requirements prior to submission."
    },
    {
      "id": "srv-12",
      "category": "Web and Digital Services",
      "title": "Business Advertising",
      "description": "Structured digital ad campaign setup, audience targeting, and creative presentation to help businesses reach relevant customers.",
      "icon": "fa-solid fa-bullhorn",
      "features": [
        "Campaign Setup",
        "Audience Targeting",
        "Creative Ad Copy"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Sets up Meta and search ad funnels, audience segmentation, conversion tracking pixels, and high-clarity ad visuals."
    },
    {
      "id": "srv-13",
      "category": "General Digital Services",
      "title": "Microsoft Word & Excel",
      "description": "Professional document formatting, structured spreadsheets, formulas, reports, and clean business templates.",
      "icon": "fa-solid fa-file-excel",
      "features": [
        "Formatted Reports",
        "Dynamic Spreadsheets",
        "Data Organization"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Creates executive Word reports, automated Excel trackers with formulas/charts, and standardized business documentation."
    },
    {
      "id": "srv-14",
      "category": "General Digital Services",
      "title": "Photo & Video Editing",
      "description": "Clean visual retouching, background refinement, social media graphics, and engaging short-form or promotional video edits.",
      "icon": "fa-solid fa-photo-film",
      "features": [
        "Color & Retouching",
        "Social Media Cuts",
        "Brand Consistency"
      ],
      "featured": false,
      "image": "2.jpg",
      "details": "Delivers portrait retouching, social media promotional graphics, clean color grading, and crisp short-form video cuts."
    },
    {
      "id": "srv-15",
      "category": "General Digital Services",
      "title": "Logo & Advertisement Design",
      "description": "Distinctive brand marks and high-clarity promotional banners crafted for digital platforms and print materials.",
      "icon": "fa-solid fa-pen-nib",
      "features": [
        "Brand Identity Marks",
        "Promotional Banners",
        "High-Res Exports"
      ],
      "featured": true,
      "image": "1.jpg",
      "details": "Designs memorable brand emblems, social banners, and marketing creatives in high-resolution web and print formats."
    },
    {
      "id": "srv-16",
      "category": "General Digital Services",
      "title": "PDF to Word & Excel Conversion",
      "description": "Accurate conversion of static PDF files into clean, editable Word documents and structured Excel spreadsheets.",
      "icon": "fa-solid fa-file-export",
      "features": [
        "Layout Preservation",
        "Table Extraction",
        "Manual Accuracy Check"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Preserves tables, typography, and multi-column formatting when converting PDFs into editable DOCX and XLSX files."
    },
    {
      "id": "srv-17",
      "category": "General Digital Services",
      "title": "Virtual Assistant, Research & Data Entry",
      "description": "Reliable online research, structured data entry, email management, and day-to-day administrative support.",
      "icon": "fa-solid fa-headset",
      "features": [
        "Online Research",
        "Accurate Data Entry",
        "Email & Admin Support"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Provides structured web research, CRM/spreadsheet data entry, inbox triage, and ongoing operational support."
    }
  ],
  "certificates": [],
  "photos": [
    {
      "id": "photo-1",
      "title": "ECHO Brand Identity",
      "description": "Official emblem for ECHO Cybersecurity & Digital Services.",
      "image": "1.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-2",
      "title": "MD Ahammed — Portrait",
      "description": "Founder & Cybersecurity Specialist at ECHO Cybersecurity & Digital Services.",
      "image": "2.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-3",
      "title": "ECHO Digital Workspace Banner",
      "description": "Cybersecurity and modern web engineering visual banner.",
      "image": "3.jpg",
      "date": "2026-11-20"
    }
  ],
  "agency": {
    "name": "ECHO Cybersecurity & Digital Services",
    "tagline": "Resilient Security. Modern Web Craftsmanship. Reliable Digital Execution.",
    "intro": "ECHO Cybersecurity & Digital Services is a specialized independent digital practice led by MD Ahammed. We combine practical cybersecurity defense, web engineering, and everyday digital operations into one cohesive, dependable service experience.",
    "mission": "To empower businesses, creators, and professionals with secure web platforms, transparent security assessments, and dependable digital support—delivered with integrity, precision, and clear communication.",
    "whyChoose": [
      {
        "title": "Security-First Mindset",
        "description": "Every website, audit, and digital workflow is approached with proactive risk awareness and clean technical standards."
      },
      {
        "title": "Honest, Realistic Guidance",
        "description": "No exaggerated claims or false guarantees—only transparent diagnostics, documented findings, and practical solutions."
      },
      {
        "title": "Unified Technical & Creative Support",
        "description": "From vulnerability assessments and malware cleanup to web development, design, and admin support under one roof."
      },
      {
        "title": "Direct Communication",
        "description": "Work directly with the practitioner handling your project for faster clarity, accountability, and tailored execution."
      }
    ],
    "process": [
      {
        "step": "01",
        "title": "Discovery & Scope",
        "description": "We review your current website, security concern, or digital project requirements to define clear objectives."
      },
      {
        "step": "02",
        "title": "Assessment & Architecture",
        "description": "Conducting structured security analysis, technical planning, or creative layout preparation tailored to your goals."
      },
      {
        "step": "03",
        "title": "Execution & Hardening",
        "description": "Implementing fixes, building responsive interfaces, or completing digital deliverables with rigorous quality checks."
      },
      {
        "step": "04",
        "title": "Delivery & Ongoing Guidance",
        "description": "Providing clear documentation, post-delivery walkthroughs, and actionable recommendations for long-term resilience."
      }
    ],
    "highlights": [
      {
        "title": "Web Vulnerability & Hardening Audits",
        "category": "Cybersecurity",
        "description": "Structured security reviews identifying misconfigurations, outdated components, and exposure risks before attackers do."
      },
      {
        "title": "Compromised WordPress Recovery",
        "category": "Incident Response",
        "description": "End-to-end malware removal, backdoor cleanup, and defensive hardening for business and personal WordPress sites."
      },
      {
        "title": "Custom Portfolio & Agency Web Platforms",
        "category": "Web Development",
        "description": "Fast, responsive, JSON-powered websites designed for clarity, dark/light adaptability, and effortless maintenance."
      }
    ]
  },
  "serviceCategories": [
    "Cybersecurity",
    "Web and Digital Services",
    "General Digital Services"
  ]
};
    const $ = id => document.getElementById(id);
    const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
    function safeHref(url) {
      const u = String(url ?? '').trim();
      if (!u) return '#';
      if (/^(https?:\/\/|mailto:|tel:|#|\.?\/?[a-zA-Z0-9_\-./]+\.html)/i.test(u)) return safe(u);
      return '#';
    }
    async function getMaster() {
      if (window.location.protocol !== 'file:') {
        try {
          const res = await fetch(`master.json?t=${Date.now()}`, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            try { localStorage.setItem(MASTER_STORAGE_KEY, JSON.stringify(data)); } catch(e) {}
            return data;
          }
        } catch(e) {}
      }
      try {
        const local = localStorage.getItem(MASTER_STORAGE_KEY);
        if (local) return JSON.parse(local);
      } catch(e) {}
      return FALLBACK_MASTER;
    }
    function initCommonUI(master) {
      const toggleBtn = $('themeToggle');
      const iconWrap = $('themeIconWrap');
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      function applyUI(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (iconWrap) iconWrap.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
      }
      let saved = null;
      try { saved = localStorage.getItem('theme'); } catch(e) {}
      applyUI(saved || (media.matches ? 'dark' : 'light'));
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          try { localStorage.setItem('theme', next); } catch(e) {}
          applyUI(next);
        });
      }
      media.addEventListener('change', e => {
        let manual = null;
        try { manual = localStorage.getItem('theme'); } catch(err) {}
        if (!manual) applyUI(e.matches ? 'dark' : 'light');
      });
      const menuBtn = $('mobileMenuBtn');
      const drawer = $('mobileDrawer');
      if (menuBtn && drawer) {
        menuBtn.addEventListener('click', () => drawer.classList.toggle('open'));
      }
      if (master?.settings) {
        if ($('footerText')) $('footerText').textContent = master.settings.footerText || '';
        if ($('footerTagline')) $('footerTagline').textContent = master.settings.footerTagline || '';
      }
    }
    
document.addEventListener('DOMContentLoaded', async () => {
  const master = await getMaster();
  initCommonUI(master);
  const c = master.contact || {};
  if ($('contactNote')) $('contactNote').textContent = c.note || '';
  if ($('dispEmail')) $('dispEmail').textContent = c.email || '';
  if ($('dispPhone')) $('dispPhone').textContent = c.phone || '';
  if ($('dispLocation')) $('dispLocation').textContent = c.location || '';
  if ($('dispResponse')) $('dispResponse').textContent = c.responseTime || '';

  if ($('ctWaBtn')) $('ctWaBtn').href = safeHref(c.whatsapp);
  if ($('ctMsgBtn')) $('ctMsgBtn').href = safeHref(c.messenger);
  if ($('ctMailBtn')) $('ctMailBtn').href = safeHref(`mailto:${c.email || ''}`);

  if ($('contactSocialList')) {
    $('contactSocialList').innerHTML = (master.socialLinks || []).map(s => `
      <a href="${safeHref(s.url)}" target="_blank" rel="noopener">
        <span><i class="${safe(s.icon || 'fa-solid fa-link')}" style="color:var(--blue);margin-right:8px;"></i> ${safe(s.platform)} (${safe(s.handle)})</span>
        <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px;color:var(--muted);"></i>
      </a>
    `).join('');
  }

  const form = $('quickMailForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = $('inqName').value.trim();
      const srv = $('inqService').value.trim() || 'General Inquiry';
      const msg = $('inqMsg').value.trim();
      const to = window.__ECHO_CONTACT_EMAIL__ || c.email || 'hello@example.com';
      const subject = encodeURIComponent(`[ECHO Inquiry] ${srv} — ${name}`);
      const body = encodeURIComponent(`Name: ${name}
Service: ${srv}

Details:
${msg}`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    });
  }
});
}


/* Photos page renderer */
if (document.body?.dataset.page === 'photos') {
const MASTER_STORAGE_KEY = 'echo_md_ahmed_master_v1';
    const FALLBACK_MASTER = {
  "settings": {
    "brandName": "MD Ahammed",
    "agencyName": "ECHO Cybersecurity & Digital Services",
    "agencyShort": "ECHO",
    "logo": "1.jpg",
    "profilePhoto": "2.jpg",
    "coverPhoto": "3.jpg",
    "footerText": "© 2027 MD Ahammed · ECHO Cybersecurity & Digital Services. All rights reserved.",
    "footerTagline": "Securing digital infrastructure & crafting modern web experiences."
  },
  "profile": {
    "name": "MD Ahammed",
    "eyebrow": "CYBERSECURITY & DIGITAL SERVICES",
    "coverHeadline": "Securing Digital Assets. Building Modern Web Solutions.",
    "tagline": "Cybersecurity Specialist · Web Developer · Digital Solutions Strategist",
    "location": "Bangladesh (Available Worldwide)",
    "availability": "Available for Projects",
    "shortIntro": "Welcome to my professional space. I specialize in web application security, vulnerability assessment, WordPress hardening, OSINT intelligence, and full-cycle digital solutions under ECHO Cybersecurity & Digital Services.",
    "website": "yourwebsite.com",
    "email": "hello@example.com",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile"
  },
  "about": {
    "headline": "Bridging Offensive Security Awareness with Resilient Digital Craftsmanship",
    "summary": "I am MD Ahammed, founder of ECHO Cybersecurity & Digital Services. My work focuses on helping individuals, creators, and growing businesses protect their web presence, recover compromised assets, and launch clean, reliable digital platforms.",
    "background": "With hands-on experience across web development, server environments, WordPress ecosystems, and security auditing, I approach every project with an attacker-informed defensive mindset. Whether auditing a web application for vulnerabilities, cleaning malware, or building a high-converting site from scratch, clarity and technical precision remain my top priorities.",
    "goals": "My goal is to make practical cybersecurity hygiene, structured OSINT research, and dependable digital execution accessible to businesses and professionals without unnecessary complexity or empty promises.",
    "highlights": [
      {
        "title": "Security-First Web Engineering",
        "description": "Designing and developing responsive websites built with clean architecture, hardened configurations, and performance in mind."
      },
      {
        "title": "Malware Remediation & Hardening",
        "description": "Diagnosing compromised WordPress installations, removing malicious payloads, patching entry points, and implementing layered defenses."
      },
      {
        "title": "OSINT & Digital Exposure Analysis",
        "description": "Conducting structured open-source intelligence reviews to help clients understand and reduce their public attack surface."
      },
      {
        "title": "End-to-End Digital Operations",
        "description": "Providing dependable administrative, document conversion, media editing, and business advertising assistance."
      }
    ]
  },
  "skills": [
    "Vulnerability Assessment (VAPT)",
    "Website Security",
    "WordPress Hardening",
    "Malware Removal",
    "OSINT Intelligence",
    "Web Development",
    "Security Auditing",
    "Digital Strategy",
    "Media & Design"
  ],
  "contact": {
    "email": "hello@example.com",
    "phone": "+880 1XXX-XXXXXX (Update in Admin)",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile",
    "location": "Bangladesh · Remote Worldwide",
    "responseTime": "Typically responds within a few hours",
    "note": "Reach out via WhatsApp, Messenger, or Email to discuss security audits, website recovery, web development, or digital support."
  },
  "socialLinks": [
    {
      "id": "soc-1",
      "platform": "GitHub",
      "handle": "@your-username",
      "url": "https://github.com/your-username",
      "icon": "fa-brands fa-github"
    },
    {
      "id": "soc-2",
      "platform": "LinkedIn",
      "handle": "MD Ahammed",
      "url": "https://www.linkedin.com/in/your-profile",
      "icon": "fa-brands fa-linkedin"
    },
    {
      "id": "soc-3",
      "platform": "Facebook",
      "handle": "ECHO Cybersecurity & Digital Services",
      "url": "https://facebook.com/your-profile",
      "icon": "fa-brands fa-facebook"
    }
  ],
  "posts": [
    {
      "id": "post-welcome-1",
      "title": "Welcome to ECHO Cybersecurity & Digital Services",
      "description": "Welcome to my official portfolio and digital services hub. Here I share technical updates, security insights, web development showcases, and service announcements. Click 'MD' in the top-left header anytime to open the Admin Panel and manage all site content via master.json.",
      "date": "2026-11-20",
      "image": "3.jpg",
      "tags": [
        "ECHO",
        "Cybersecurity",
        "Portfolio",
        "Web Development"
      ],
      "codeUrl": "https://github.com/your-username",
      "contactUrl": "contact.html"
    },
    {
      "id": "post-vapt-2",
      "title": "Web Application Security & WordPress Hardening Checklist",
      "description": "A structured approach to securing modern web properties: principle of least privilege, strict input validation, HTTP security headers, file integrity monitoring, and proactive vulnerability assessments before deployment.",
      "date": "2026-11-15",
      "image": "",
      "tags": [
        "VAPT",
        "WordPress Security",
        "Security Auditing"
      ],
      "codeUrl": "",
      "contactUrl": "services.html"
    }
  ],
  "services": [
    {
      "id": "srv-1",
      "category": "Cybersecurity",
      "title": "Vulnerability Assessment and Penetration Testing (VAPT)",
      "description": "Systematic identification and verification of security weaknesses across web applications and digital assets with actionable remediation guidance.",
      "icon": "fa-solid fa-shield-halved",
      "features": [
        "OWASP Top 10 Testing",
        "Detailed Risk Report",
        "Remediation Roadmap"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Includes passive and active reconnaissance, manual OWASP Top 10 verification, business logic testing, CVSS severity scoring, and a step-by-step developer remediation guide."
    },
    {
      "id": "srv-2",
      "category": "Cybersecurity",
      "title": "Professional Website Security",
      "description": "Comprehensive protection setup including firewall configuration, SSL/TLS enforcement, secure headers, and continuous hardening best practices.",
      "icon": "fa-solid fa-lock",
      "features": [
        "WAF & DNS Protection",
        "HTTP Security Headers",
        "Access Control Audit"
      ],
      "featured": true,
      "image": "1.jpg",
      "details": "Covers Cloudflare/WAF rule tuning, HTTPS/HSTS enforcement, Content-Security-Policy & X-Frame-Options headers, and server hardening."
    },
    {
      "id": "srv-3",
      "category": "Cybersecurity",
      "title": "WordPress Malware Removal",
      "description": "Thorough inspection and cleanup of infected WordPress core files, themes, plugins, and databases to restore clean site operation.",
      "icon": "fa-solid fa-bug-slash",
      "features": [
        "Backdoor & Shell Removal",
        "Database Sanitization",
        "Post-Cleanup Hardening"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Full file-by-file core integrity verification, obfuscated PHP backdoor cleanup, database injection scrubbing, and post-recovery firewall setup."
    },
    {
      "id": "srv-4",
      "category": "Cybersecurity",
      "title": "Recover Hacked Websites",
      "description": "Incident response assistance to regain control of compromised websites, patch exploited entry points, and assist with blacklist review requests.",
      "icon": "fa-solid fa-kit-medical",
      "features": [
        "Incident Triage",
        "Entry-Point Patching",
        "Safe Restoration"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Rapid containment of defaced or blacklisted websites, credential rotation, vulnerability patching, and Google Safe Browsing reconsideration support."
    },
    {
      "id": "srv-5",
      "category": "Cybersecurity",
      "title": "WordPress Security Hardening",
      "description": "Locking down administrative endpoints, file permissions, login security, and plugin configurations to reduce attack surface.",
      "icon": "fa-solid fa-server",
      "features": [
        "Login & 2FA Hardening",
        "File Permission Lockdown",
        "Security Policy Setup"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Secures wp-config.php, disables XML-RPC/file editing, enforces strong 2FA authentication, and applies least-privilege directory permissions."
    },
    {
      "id": "srv-6",
      "category": "Cybersecurity",
      "title": "OSINT and Digital Exposure Intelligence",
      "description": "Ethical open-source intelligence assessment to discover publicly exposed metadata, leaked credentials, and digital footprint risks.",
      "icon": "fa-solid fa-magnifying-glass-chart",
      "features": [
        "Public Footprint Mapping",
        "Exposure Assessment",
        "Privacy Recommendations"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Maps exposed subdomains, public repositories, breach exposure indicators, and metadata leaks with actionable privacy mitigation steps."
    },
    {
      "id": "srv-7",
      "category": "Cybersecurity",
      "title": "Security Auditing",
      "description": "In-depth configuration and architecture review of websites, hosting panels, and digital workflows against security standards.",
      "icon": "fa-solid fa-clipboard-check",
      "features": [
        "Configuration Review",
        "Vulnerability Prioritization",
        "Executive Summary"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Holistic audit of DNS, SSL/TLS ciphers, hosting access controls, CMS plugins, and operational security posture."
    },
    {
      "id": "srv-8",
      "category": "Web and Digital Services",
      "title": "Website Design and Development",
      "description": "Modern, fast, mobile-first websites and portfolios engineered with clean HTML5, CSS3, JavaScript, or CMS platforms.",
      "icon": "fa-solid fa-code",
      "features": [
        "Responsive UI/UX",
        "SEO-Ready Structure",
        "Performance Optimization"
      ],
      "featured": true,
      "image": "3.jpg",
      "details": "Custom responsive frontend and CMS builds engineered for fast Core Web Vitals, clean semantic HTML, dark/light theme support, and SEO readiness."
    },
    {
      "id": "srv-9",
      "category": "Web and Digital Services",
      "title": "Web Hosting Assistance",
      "description": "Guidance and technical setup for domain configuration, DNS records, SSL certificates, migrations, and hosting optimization.",
      "icon": "fa-solid fa-cloud-arrow-up",
      "features": [
        "Domain & DNS Setup",
        "Site Migration",
        "SSL & Speed Tuning"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "End-to-end cPanel/VPS setup, domain & DNS routing (A, CNAME, MX, SPF/DKIM), zero-downtime migrations, and SSL activation."
    },
    {
      "id": "srv-10",
      "category": "Web and Digital Services",
      "title": "Social Account Recovery Assistance",
      "description": "Step-by-step technical guidance and official appeal preparation to help recover compromised or locked social media accounts.",
      "icon": "fa-solid fa-user-shield",
      "features": [
        "Official Appeal Guidance",
        "Security Checkup",
        "2FA Recovery Setup"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Structured recovery checklist, identity verification preparation, official platform appeal formatting, and post-recovery 2FA lockdown."
    },
    {
      "id": "srv-11",
      "category": "Web and Digital Services",
      "title": "Meta Verification Assistance",
      "description": "Eligibility review, profile readiness checklist, and documentation preparation support for Meta verification applications.",
      "icon": "fa-solid fa-circle-check",
      "features": [
        "Profile Readiness Audit",
        "Documentation Checklist",
        "Application Guidance"
      ],
      "featured": false,
      "image": "1.jpg",
      "details": "Evaluates notability, profile completeness, two-factor security, and official documentation requirements prior to submission."
    },
    {
      "id": "srv-12",
      "category": "Web and Digital Services",
      "title": "Business Advertising",
      "description": "Structured digital ad campaign setup, audience targeting, and creative presentation to help businesses reach relevant customers.",
      "icon": "fa-solid fa-bullhorn",
      "features": [
        "Campaign Setup",
        "Audience Targeting",
        "Creative Ad Copy"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Sets up Meta and search ad funnels, audience segmentation, conversion tracking pixels, and high-clarity ad visuals."
    },
    {
      "id": "srv-13",
      "category": "General Digital Services",
      "title": "Microsoft Word & Excel",
      "description": "Professional document formatting, structured spreadsheets, formulas, reports, and clean business templates.",
      "icon": "fa-solid fa-file-excel",
      "features": [
        "Formatted Reports",
        "Dynamic Spreadsheets",
        "Data Organization"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Creates executive Word reports, automated Excel trackers with formulas/charts, and standardized business documentation."
    },
    {
      "id": "srv-14",
      "category": "General Digital Services",
      "title": "Photo & Video Editing",
      "description": "Clean visual retouching, background refinement, social media graphics, and engaging short-form or promotional video edits.",
      "icon": "fa-solid fa-photo-film",
      "features": [
        "Color & Retouching",
        "Social Media Cuts",
        "Brand Consistency"
      ],
      "featured": false,
      "image": "2.jpg",
      "details": "Delivers portrait retouching, social media promotional graphics, clean color grading, and crisp short-form video cuts."
    },
    {
      "id": "srv-15",
      "category": "General Digital Services",
      "title": "Logo & Advertisement Design",
      "description": "Distinctive brand marks and high-clarity promotional banners crafted for digital platforms and print materials.",
      "icon": "fa-solid fa-pen-nib",
      "features": [
        "Brand Identity Marks",
        "Promotional Banners",
        "High-Res Exports"
      ],
      "featured": true,
      "image": "1.jpg",
      "details": "Designs memorable brand emblems, social banners, and marketing creatives in high-resolution web and print formats."
    },
    {
      "id": "srv-16",
      "category": "General Digital Services",
      "title": "PDF to Word & Excel Conversion",
      "description": "Accurate conversion of static PDF files into clean, editable Word documents and structured Excel spreadsheets.",
      "icon": "fa-solid fa-file-export",
      "features": [
        "Layout Preservation",
        "Table Extraction",
        "Manual Accuracy Check"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Preserves tables, typography, and multi-column formatting when converting PDFs into editable DOCX and XLSX files."
    },
    {
      "id": "srv-17",
      "category": "General Digital Services",
      "title": "Virtual Assistant, Research & Data Entry",
      "description": "Reliable online research, structured data entry, email management, and day-to-day administrative support.",
      "icon": "fa-solid fa-headset",
      "features": [
        "Online Research",
        "Accurate Data Entry",
        "Email & Admin Support"
      ],
      "featured": false,
      "image": "3.jpg",
      "details": "Provides structured web research, CRM/spreadsheet data entry, inbox triage, and ongoing operational support."
    }
  ],
  "certificates": [],
  "photos": [
    {
      "id": "photo-1",
      "title": "ECHO Brand Identity",
      "description": "Official emblem for ECHO Cybersecurity & Digital Services.",
      "image": "1.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-2",
      "title": "MD Ahammed — Portrait",
      "description": "Founder & Cybersecurity Specialist at ECHO Cybersecurity & Digital Services.",
      "image": "2.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-3",
      "title": "ECHO Digital Workspace Banner",
      "description": "Cybersecurity and modern web engineering visual banner.",
      "image": "3.jpg",
      "date": "2026-11-20"
    }
  ],
  "agency": {
    "name": "ECHO Cybersecurity & Digital Services",
    "tagline": "Resilient Security. Modern Web Craftsmanship. Reliable Digital Execution.",
    "intro": "ECHO Cybersecurity & Digital Services is a specialized independent digital practice led by MD Ahammed. We combine practical cybersecurity defense, web engineering, and everyday digital operations into one cohesive, dependable service experience.",
    "mission": "To empower businesses, creators, and professionals with secure web platforms, transparent security assessments, and dependable digital support—delivered with integrity, precision, and clear communication.",
    "whyChoose": [
      {
        "title": "Security-First Mindset",
        "description": "Every website, audit, and digital workflow is approached with proactive risk awareness and clean technical standards."
      },
      {
        "title": "Honest, Realistic Guidance",
        "description": "No exaggerated claims or false guarantees—only transparent diagnostics, documented findings, and practical solutions."
      },
      {
        "title": "Unified Technical & Creative Support",
        "description": "From vulnerability assessments and malware cleanup to web development, design, and admin support under one roof."
      },
      {
        "title": "Direct Communication",
        "description": "Work directly with the practitioner handling your project for faster clarity, accountability, and tailored execution."
      }
    ],
    "process": [
      {
        "step": "01",
        "title": "Discovery & Scope",
        "description": "We review your current website, security concern, or digital project requirements to define clear objectives."
      },
      {
        "step": "02",
        "title": "Assessment & Architecture",
        "description": "Conducting structured security analysis, technical planning, or creative layout preparation tailored to your goals."
      },
      {
        "step": "03",
        "title": "Execution & Hardening",
        "description": "Implementing fixes, building responsive interfaces, or completing digital deliverables with rigorous quality checks."
      },
      {
        "step": "04",
        "title": "Delivery & Ongoing Guidance",
        "description": "Providing clear documentation, post-delivery walkthroughs, and actionable recommendations for long-term resilience."
      }
    ],
    "highlights": [
      {
        "title": "Web Vulnerability & Hardening Audits",
        "category": "Cybersecurity",
        "description": "Structured security reviews identifying misconfigurations, outdated components, and exposure risks before attackers do."
      },
      {
        "title": "Compromised WordPress Recovery",
        "category": "Incident Response",
        "description": "End-to-end malware removal, backdoor cleanup, and defensive hardening for business and personal WordPress sites."
      },
      {
        "title": "Custom Portfolio & Agency Web Platforms",
        "category": "Web Development",
        "description": "Fast, responsive, JSON-powered websites designed for clarity, dark/light adaptability, and effortless maintenance."
      }
    ]
  },
  "serviceCategories": [
    "Cybersecurity",
    "Web and Digital Services",
    "General Digital Services"
  ]
};
    const $ = id => document.getElementById(id);
    const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
    function safeHref(url) {
      const u = String(url ?? '').trim();
      if (!u) return '#';
      if (/^(https?:\/\/|mailto:|tel:|#|\.?\/?[a-zA-Z0-9_\-./]+\.html)/i.test(u)) return safe(u);
      return '#';
    }
    async function getMaster() {
      if (window.location.protocol !== 'file:') {
        try {
          const res = await fetch(`master.json?t=${Date.now()}`, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            try { localStorage.setItem(MASTER_STORAGE_KEY, JSON.stringify(data)); } catch(e) {}
            return data;
          }
        } catch(e) {}
      }
      try {
        const local = localStorage.getItem(MASTER_STORAGE_KEY);
        if (local) return JSON.parse(local);
      } catch(e) {}
      return FALLBACK_MASTER;
    }
    function initCommonUI(master) {
      const toggleBtn = $('themeToggle');
      const iconWrap = $('themeIconWrap');
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      function applyUI(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (iconWrap) iconWrap.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
      }
      let saved = null;
      try { saved = localStorage.getItem('theme'); } catch(e) {}
      applyUI(saved || (media.matches ? 'dark' : 'light'));
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          try { localStorage.setItem('theme', next); } catch(e) {}
          applyUI(next);
        });
      }
      media.addEventListener('change', e => {
        let manual = null;
        try { manual = localStorage.getItem('theme'); } catch(err) {}
        if (!manual) applyUI(e.matches ? 'dark' : 'light');
      });
      const menuBtn = $('mobileMenuBtn');
      const drawer = $('mobileDrawer');
      if (menuBtn && drawer) {
        menuBtn.addEventListener('click', () => drawer.classList.toggle('open'));
      }
      if (master?.settings) {
        if ($('footerText')) $('footerText').textContent = master.settings.footerText || '';
        if ($('footerTagline')) $('footerTagline').textContent = master.settings.footerTagline || '';
      }
    }
    
document.addEventListener('DOMContentLoaded', async () => {
  const master = await getMaster();
  initCommonUI(master);
  const photos = master.photos || [];
  const grid = $('photosGrid');
  const lb = $('photoLightbox');

  grid.innerHTML = photos.length ? photos.map((ph, i) => `
    <article class="panel photo-card" data-photo-idx="${i}">
      <div class="photo-square">
        <img src="${safe(ph.image || '1.jpg')}" alt="${safe(ph.title)}">
      </div>
      <div class="photo-meta">
        <h3>${safe(ph.title)}</h3>
        <p>${safe(ph.description || ph.date || '')}</p>
      </div>
    </article>
  `).join('') : '<div class="panel" style="grid-column:1/-1;text-align:center;color:var(--muted);">No photos added yet.</div>';

  grid.addEventListener('click', e => {
    const card = e.target.closest('[data-photo-idx]');
    if (!card) return;
    const ph = photos[Number(card.dataset.photoIdx)];
    if (!ph) return;
    $('lbPhotoImg').src = ph.image || '1.jpg';
    $('lbPhotoTitle').textContent = ph.title || '';
    $('lbPhotoDesc').textContent = ph.description || '';
    lb.classList.add('open');
  });

  $('closePhotoLb').addEventListener('click', () => lb.classList.remove('open'));
  lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
});
}


/* Services page renderer */
if (document.body?.dataset.page === 'services') {
const MASTER_STORAGE_KEY = 'echo_md_ahmed_master_v1';
    const FALLBACK_MASTER = {
  "settings": {
    "brandName": "MD Ahammed",
    "agencyName": "ECHO Cybersecurity & Digital Services",
    "agencyShort": "ECHO",
    "logo": "1.jpg",
    "profilePhoto": "2.jpg",
    "coverPhoto": "3.jpg",
    "footerText": "© 2027 MD Ahammed · ECHO Cybersecurity & Digital Services. All rights reserved.",
    "footerTagline": "Securing digital infrastructure & crafting modern web experiences."
  },
  "profile": {
    "name": "MD Ahammed",
    "eyebrow": "CYBERSECURITY & DIGITAL SERVICES",
    "coverHeadline": "Securing Digital Assets. Building Modern Web Solutions.",
    "tagline": "Cybersecurity Specialist · Web Developer · Digital Solutions Strategist",
    "location": "Bangladesh (Available Worldwide)",
    "availability": "Available for Projects",
    "shortIntro": "Welcome to my professional space. I specialize in web application security, vulnerability assessment, WordPress hardening, OSINT intelligence, and full-cycle digital solutions under ECHO Cybersecurity & Digital Services.",
    "website": "yourwebsite.com",
    "email": "hello@example.com",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile"
  },
  "about": {
    "headline": "Bridging Offensive Security Awareness with Resilient Digital Craftsmanship",
    "summary": "I am MD Ahammed, founder of ECHO Cybersecurity & Digital Services. My work focuses on helping individuals, creators, and growing businesses protect their web presence, recover compromised assets, and launch clean, reliable digital platforms.",
    "background": "With hands-on experience across web development, server environments, WordPress ecosystems, and security auditing, I approach every project with an attacker-informed defensive mindset. Whether auditing a web application for vulnerabilities, cleaning malware, or building a high-converting site from scratch, clarity and technical precision remain my top priorities.",
    "goals": "My goal is to make practical cybersecurity hygiene, structured OSINT research, and dependable digital execution accessible to businesses and professionals without unnecessary complexity or empty promises.",
    "highlights": [
      {
        "title": "Security-First Web Engineering",
        "description": "Designing and developing responsive websites built with clean architecture, hardened configurations, and performance in mind."
      },
      {
        "title": "Malware Remediation & Hardening",
        "description": "Diagnosing compromised WordPress installations, removing malicious payloads, patching entry points, and implementing layered defenses."
      },
      {
        "title": "OSINT & Digital Exposure Analysis",
        "description": "Conducting structured open-source intelligence reviews to help clients understand and reduce their public attack surface."
      },
      {
        "title": "End-to-End Digital Operations",
        "description": "Providing dependable administrative, document conversion, media editing, and business advertising assistance."
      }
    ]
  },
  "skills": [
    "Vulnerability Assessment (VAPT)",
    "Website Security",
    "WordPress Hardening",
    "Malware Removal",
    "OSINT Intelligence",
    "Web Development",
    "Security Auditing",
    "Digital Strategy",
    "Media & Design"
  ],
  "contact": {
    "email": "hello@example.com",
    "phone": "+880 1XXX-XXXXXX (Update in Admin)",
    "whatsapp": "https://wa.me/8801XXXXXXXXX",
    "messenger": "https://m.me/your-profile",
    "location": "Bangladesh · Remote Worldwide",
    "responseTime": "Typically responds within a few hours",
    "note": "Reach out via WhatsApp, Messenger, or Email to discuss security audits, website recovery, web development, or digital support."
  },
  "socialLinks": [
    {
      "id": "soc-1",
      "platform": "GitHub",
      "handle": "@your-username",
      "url": "https://github.com/your-username",
      "icon": "fa-brands fa-github"
    },
    {
      "id": "soc-2",
      "platform": "LinkedIn",
      "handle": "MD Ahammed",
      "url": "https://www.linkedin.com/in/your-profile",
      "icon": "fa-brands fa-linkedin"
    },
    {
      "id": "soc-3",
      "platform": "Facebook",
      "handle": "ECHO Cybersecurity & Digital Services",
      "url": "https://facebook.com/your-profile",
      "icon": "fa-brands fa-facebook"
    }
  ],
  "posts": [
    {
      "id": "post-welcome-1",
      "title": "Welcome to ECHO Cybersecurity & Digital Services",
      "description": "Welcome to my official portfolio and digital services hub. Here I share technical updates, security insights, web development showcases, and service announcements. Click 'MD' in the top-left header anytime to open the Admin Panel and manage all site content via master.json.",
      "date": "2026-11-20",
      "image": "3.jpg",
      "tags": [
        "ECHO",
        "Cybersecurity",
        "Portfolio",
        "Web Development"
      ],
      "codeUrl": "https://github.com/your-username",
      "contactUrl": "contact.html"
    },
    {
      "id": "post-vapt-2",
      "title": "Web Application Security & WordPress Hardening Checklist",
      "description": "A structured approach to securing modern web properties: principle of least privilege, strict input validation, HTTP security headers, file integrity monitoring, and proactive vulnerability assessments before deployment.",
      "date": "2026-11-15",
      "image": "",
      "tags": [
        "VAPT",
        "WordPress Security",
        "Security Auditing"
      ],
      "codeUrl": "",
      "contactUrl": "services.html"
    }
  ],
  "services": [
    {
      "id": "srv-1",
      "category": "Cybersecurity",
      "title": "Vulnerability Assessment and Penetration Testing (VAPT)",
      "description": "Systematic identification and verification of security weaknesses across web applications and digital assets with actionable remediation guidance.",
      "icon": "fa-solid fa-shield-halved",
      "features": [
        "OWASP Top 10 Testing",
        "Detailed Risk Report",
        "Remediation Roadmap"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80",
      "details": "Includes passive and active reconnaissance, manual OWASP Top 10 verification, business logic testing, CVSS severity scoring, and a step-by-step developer remediation guide."
    },
    {
      "id": "srv-2",
      "category": "Cybersecurity",
      "title": "Professional Website Security",
      "description": "Comprehensive protection setup including firewall configuration, SSL/TLS enforcement, secure headers, and continuous hardening best practices.",
      "icon": "fa-solid fa-lock",
      "features": [
        "WAF & DNS Protection",
        "HTTP Security Headers",
        "Access Control Audit"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=900&q=80",
      "details": "Covers Cloudflare/WAF rule tuning, HTTPS/HSTS enforcement, Content-Security-Policy & X-Frame-Options headers, and server hardening."
    },
    {
      "id": "srv-3",
      "category": "Cybersecurity",
      "title": "WordPress Malware Removal",
      "description": "Thorough inspection and cleanup of infected WordPress core files, themes, plugins, and databases to restore clean site operation.",
      "icon": "fa-solid fa-bug-slash",
      "features": [
        "Backdoor & Shell Removal",
        "Database Sanitization",
        "Post-Cleanup Hardening"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=900&q=80",
      "details": "Full file-by-file core integrity verification, obfuscated PHP backdoor cleanup, database injection scrubbing, and post-recovery firewall setup."
    },
    {
      "id": "srv-4",
      "category": "Cybersecurity",
      "title": "Recover Hacked Websites",
      "description": "Incident response assistance to regain control of compromised websites, patch exploited entry points, and assist with blacklist review requests.",
      "icon": "fa-solid fa-kit-medical",
      "features": [
        "Incident Triage",
        "Entry-Point Patching",
        "Safe Restoration"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80",
      "details": "Rapid containment of defaced or blacklisted websites, credential rotation, vulnerability patching, and Google Safe Browsing reconsideration support."
    },
    {
      "id": "srv-5",
      "category": "Cybersecurity",
      "title": "WordPress Security Hardening",
      "description": "Locking down administrative endpoints, file permissions, login security, and plugin configurations to reduce attack surface.",
      "icon": "fa-solid fa-server",
      "features": [
        "Login & 2FA Hardening",
        "File Permission Lockdown",
        "Security Policy Setup"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80",
      "details": "Secures wp-config.php, disables XML-RPC/file editing, enforces strong 2FA authentication, and applies least-privilege directory permissions."
    },
    {
      "id": "srv-6",
      "category": "Cybersecurity",
      "title": "OSINT and Digital Exposure Intelligence",
      "description": "Ethical open-source intelligence assessment to discover publicly exposed metadata, leaked credentials, and digital footprint risks.",
      "icon": "fa-solid fa-magnifying-glass-chart",
      "features": [
        "Public Footprint Mapping",
        "Exposure Assessment",
        "Privacy Recommendations"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=900&q=80",
      "details": "Maps exposed subdomains, public repositories, breach exposure indicators, and metadata leaks with actionable privacy mitigation steps."
    },
    {
      "id": "srv-7",
      "category": "Cybersecurity",
      "title": "Security Auditing",
      "description": "In-depth configuration and architecture review of websites, hosting panels, and digital workflows against security standards.",
      "icon": "fa-solid fa-clipboard-check",
      "features": [
        "Configuration Review",
        "Vulnerability Prioritization",
        "Executive Summary"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      "details": "Holistic audit of DNS, SSL/TLS ciphers, hosting access controls, CMS plugins, and operational security posture."
    },
    {
      "id": "srv-8",
      "category": "Web and Digital Services",
      "title": "Website Design and Development",
      "description": "Modern, fast, mobile-first websites and portfolios engineered with clean HTML5, CSS3, JavaScript, or CMS platforms.",
      "icon": "fa-solid fa-code",
      "features": [
        "Responsive UI/UX",
        "SEO-Ready Structure",
        "Performance Optimization"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
      "details": "Custom responsive frontend and CMS builds engineered for fast Core Web Vitals, clean semantic HTML, dark/light theme support, and SEO readiness."
    },
    {
      "id": "srv-9",
      "category": "Web and Digital Services",
      "title": "Web Hosting Assistance",
      "description": "Guidance and technical setup for domain configuration, DNS records, SSL certificates, migrations, and hosting optimization.",
      "icon": "fa-solid fa-cloud-arrow-up",
      "features": [
        "Domain & DNS Setup",
        "Site Migration",
        "SSL & Speed Tuning"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
      "details": "End-to-end cPanel/VPS setup, domain & DNS routing (A, CNAME, MX, SPF/DKIM), zero-downtime migrations, and SSL activation."
    },
    {
      "id": "srv-10",
      "category": "Web and Digital Services",
      "title": "Social Account Recovery Assistance",
      "description": "Step-by-step technical guidance and official appeal preparation to help recover compromised or locked social media accounts.",
      "icon": "fa-solid fa-user-shield",
      "features": [
        "Official Appeal Guidance",
        "Security Checkup",
        "2FA Recovery Setup"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=900&q=80",
      "details": "Structured recovery checklist, identity verification preparation, official platform appeal formatting, and post-recovery 2FA lockdown."
    },
    {
      "id": "srv-11",
      "category": "Web and Digital Services",
      "title": "Meta Verification Assistance",
      "description": "Eligibility review, profile readiness checklist, and documentation preparation support for Meta verification applications.",
      "icon": "fa-solid fa-circle-check",
      "features": [
        "Profile Readiness Audit",
        "Documentation Checklist",
        "Application Guidance"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80",
      "details": "Evaluates notability, profile completeness, two-factor security, and official documentation requirements prior to submission."
    },
    {
      "id": "srv-12",
      "category": "Web and Digital Services",
      "title": "Business Advertising",
      "description": "Structured digital ad campaign setup, audience targeting, and creative presentation to help businesses reach relevant customers.",
      "icon": "fa-solid fa-bullhorn",
      "features": [
        "Campaign Setup",
        "Audience Targeting",
        "Creative Ad Copy"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      "details": "Sets up Meta and search ad funnels, audience segmentation, conversion tracking pixels, and high-clarity ad visuals."
    },
    {
      "id": "srv-13",
      "category": "General Digital Services",
      "title": "Microsoft Word & Excel",
      "description": "Professional document formatting, structured spreadsheets, formulas, reports, and clean business templates.",
      "icon": "fa-solid fa-file-excel",
      "features": [
        "Formatted Reports",
        "Dynamic Spreadsheets",
        "Data Organization"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=900&q=80",
      "details": "Creates executive Word reports, automated Excel trackers with formulas/charts, and standardized business documentation."
    },
    {
      "id": "srv-14",
      "category": "General Digital Services",
      "title": "Photo & Video Editing",
      "description": "Clean visual retouching, background refinement, social media graphics, and engaging short-form or promotional video edits.",
      "icon": "fa-solid fa-photo-film",
      "features": [
        "Color & Retouching",
        "Social Media Cuts",
        "Brand Consistency"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80",
      "details": "Delivers portrait retouching, social media promotional graphics, clean color grading, and crisp short-form video cuts."
    },
    {
      "id": "srv-15",
      "category": "General Digital Services",
      "title": "Logo & Advertisement Design",
      "description": "Distinctive brand marks and high-clarity promotional banners crafted for digital platforms and print materials.",
      "icon": "fa-solid fa-pen-nib",
      "features": [
        "Brand Identity Marks",
        "Promotional Banners",
        "High-Res Exports"
      ],
      "featured": true,
      "image": "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80",
      "details": "Designs memorable brand emblems, social banners, and marketing creatives in high-resolution web and print formats."
    },
    {
      "id": "srv-16",
      "category": "General Digital Services",
      "title": "PDF to Word & Excel Conversion",
      "description": "Accurate conversion of static PDF files into clean, editable Word documents and structured Excel spreadsheets.",
      "icon": "fa-solid fa-file-export",
      "features": [
        "Layout Preservation",
        "Table Extraction",
        "Manual Accuracy Check"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
      "details": "Preserves tables, typography, and multi-column formatting when converting PDFs into editable DOCX and XLSX files."
    },
    {
      "id": "srv-17",
      "category": "General Digital Services",
      "title": "Virtual Assistant, Research & Data Entry",
      "description": "Reliable online research, structured data entry, email management, and day-to-day administrative support.",
      "icon": "fa-solid fa-headset",
      "features": [
        "Online Research",
        "Accurate Data Entry",
        "Email & Admin Support"
      ],
      "featured": false,
      "image": "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=900&q=80",
      "details": "Provides structured web research, CRM/spreadsheet data entry, inbox triage, and ongoing operational support."
    }
  ],
  "certificates": [],
  "photos": [
    {
      "id": "photo-1",
      "title": "ECHO Brand Identity",
      "description": "Official emblem for ECHO Cybersecurity & Digital Services.",
      "image": "1.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-2",
      "title": "MD Ahammed — Portrait",
      "description": "Founder & Cybersecurity Specialist at ECHO Cybersecurity & Digital Services.",
      "image": "2.jpg",
      "date": "2026-11-20"
    },
    {
      "id": "photo-3",
      "title": "ECHO Digital Workspace Banner",
      "description": "Cybersecurity and modern web engineering visual banner.",
      "image": "3.jpg",
      "date": "2026-11-20"
    }
  ],
  "agency": {
    "name": "ECHO Cybersecurity & Digital Services",
    "tagline": "Resilient Security. Modern Web Craftsmanship. Reliable Digital Execution.",
    "intro": "ECHO Cybersecurity & Digital Services is a specialized independent digital practice led by MD Ahammed. We combine practical cybersecurity defense, web engineering, and everyday digital operations into one cohesive, dependable service experience.",
    "mission": "To empower businesses, creators, and professionals with secure web platforms, transparent security assessments, and dependable digital support—delivered with integrity, precision, and clear communication.",
    "whyChoose": [
      {
        "title": "Security-First Mindset",
        "description": "Every website, audit, and digital workflow is approached with proactive risk awareness and clean technical standards."
      },
      {
        "title": "Honest, Realistic Guidance",
        "description": "No exaggerated claims or false guarantees—only transparent diagnostics, documented findings, and practical solutions."
      },
      {
        "title": "Unified Technical & Creative Support",
        "description": "From vulnerability assessments and malware cleanup to web development, design, and admin support under one roof."
      },
      {
        "title": "Direct Communication",
        "description": "Work directly with the practitioner handling your project for faster clarity, accountability, and tailored execution."
      }
    ],
    "process": [
      {
        "step": "01",
        "title": "Discovery & Scope",
        "description": "We review your current website, security concern, or digital project requirements to define clear objectives."
      },
      {
        "step": "02",
        "title": "Assessment & Architecture",
        "description": "Conducting structured security analysis, technical planning, or creative layout preparation tailored to your goals."
      },
      {
        "step": "03",
        "title": "Execution & Hardening",
        "description": "Implementing fixes, building responsive interfaces, or completing digital deliverables with rigorous quality checks."
      },
      {
        "step": "04",
        "title": "Delivery & Ongoing Guidance",
        "description": "Providing clear documentation, post-delivery walkthroughs, and actionable recommendations for long-term resilience."
      }
    ],
    "highlights": [
      {
        "title": "Web Vulnerability & Hardening Audits",
        "category": "Cybersecurity",
        "description": "Structured security reviews identifying misconfigurations, outdated components, and exposure risks before attackers do."
      },
      {
        "title": "Compromised WordPress Recovery",
        "category": "Incident Response",
        "description": "End-to-end malware removal, backdoor cleanup, and defensive hardening for business and personal WordPress sites."
      },
      {
        "title": "Custom Portfolio & Agency Web Platforms",
        "category": "Web Development",
        "description": "Fast, responsive, JSON-powered websites designed for clarity, dark/light adaptability, and effortless maintenance."
      }
    ]
  },
  "serviceCategories": [
    "Cybersecurity",
    "Web and Digital Services",
    "General Digital Services"
  ]
};
    const $ = id => document.getElementById(id);
    const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
    function safeHref(url) {
      const u = String(url ?? '').trim();
      if (!u) return '#';
      if (/^(https?:\/\/|mailto:|tel:|#|\.?\/?[a-zA-Z0-9_\-./]+\.html)/i.test(u)) return safe(u);
      return '#';
    }
    async function getMaster() {
      if (window.location.protocol !== 'file:') {
        try {
          const res = await fetch(`master.json?t=${Date.now()}`, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            try { localStorage.setItem(MASTER_STORAGE_KEY, JSON.stringify(data)); } catch(e) {}
            return data;
          }
        } catch(e) {}
      }
      try {
        const local = localStorage.getItem(MASTER_STORAGE_KEY);
        if (local) return JSON.parse(local);
      } catch(e) {}
      return FALLBACK_MASTER;
    }
    function initCommonUI(master) {
      const toggleBtn = $('themeToggle');
      const iconWrap = $('themeIconWrap');
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      function applyUI(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (iconWrap) iconWrap.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
      }
      let saved = null;
      try { saved = localStorage.getItem('theme'); } catch(e) {}
      applyUI(saved || (media.matches ? 'dark' : 'light'));
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          try { localStorage.setItem('theme', next); } catch(e) {}
          applyUI(next);
        });
      }
      media.addEventListener('change', e => {
        let manual = null;
        try { manual = localStorage.getItem('theme'); } catch(err) {}
        if (!manual) applyUI(e.matches ? 'dark' : 'light');
      });
      const menuBtn = $('mobileMenuBtn');
      const drawer = $('mobileDrawer');
      if (menuBtn && drawer) {
        menuBtn.addEventListener('click', () => drawer.classList.toggle('open'));
      }
      if (master?.settings) {
        if ($('footerText')) $('footerText').textContent = master.settings.footerText || '';
        if ($('footerTagline')) $('footerTagline').textContent = master.settings.footerTagline || '';
      }
    }
    
document.addEventListener('DOMContentLoaded', async () => {
  const master = await getMaster();
  initCommonUI(master);
  const services = master.services || [];
  if ($('srvWaBtn') && master.contact?.whatsapp) {
    $('srvWaBtn').href = safeHref(master.contact.whatsapp);
  }

  const savedCats = Array.isArray(master.serviceCategories) && master.serviceCategories.length
    ? master.serviceCategories
    : ['Cybersecurity', 'Web and Digital Services', 'General Digital Services'];
  const dynamicCats = [...new Set([...savedCats, ...services.map(s => s.category).filter(Boolean)])];

  const tabsWrap = $('serviceCategoryTabs');
  if (tabsWrap) {
    tabsWrap.innerHTML = `<button type="button" class="cat-tab active" data-cat="All">All Services</button>` +
      dynamicCats.map(cat => `<button type="button" class="cat-tab" data-cat="${safe(cat)}">${safe(cat)}</button>`).join('');
  }

  function renderServices(filterCat) {
    const container = $('servicesSectionsContainer');
    const allCats = dynamicCats.filter(c => filterCat === 'All' || c === filterCat);

    container.innerHTML = allCats.map(cat => {
      const items = services.filter(s => s.category === cat);
      if (!items.length) return '';
      return `
        <section class="srv-group">
          <div class="srv-group-head">
            <h2>${safe(cat)}</h2>
            <span style="font-size:12px;color:var(--muted);font-weight:600;">${items.length} Services</span>
          </div>
          <div class="srv-grid">
            ${items.map(s => {
              const globalIdx = services.indexOf(s);
              return `
              <article class="panel srv-card">
                <div class="srv-img-frame" data-srv-idx="${globalIdx}">
                  <img src="${safe(s.image || '3.jpg')}" alt="${safe(s.title)}" loading="lazy" referrerPolicy="no-referrer">
                  <div class="srv-icon-badge"><i class="${safe(s.icon || 'fa-solid fa-shield-halved')}"></i></div>
                </div>
                <div class="srv-body">
                  <div>
                    <div class="srv-cat-label">${safe(s.category)}</div>
                    <h3>${safe(s.title)}</h3>
                    <p>${safe(s.description)}</p>
                    ${s.details ? `<div class="srv-details-note">${safe(s.details)}</div>` : ''}
                    ${Array.isArray(s.features) && s.features.length ? `
                      <ul class="srv-features">
                        ${s.features.map(f => `<li><i class="fa-solid fa-check"></i> <span>${safe(f)}</span></li>`).join('')}
                      </ul>
                    ` : ''}
                  </div>
                  <div class="srv-actions">
                    <button type="button" class="button button-soft" data-srv-idx="${globalIdx}"><i class="fa-solid fa-circle-info"></i> Details</button>
                    <a class="button button-primary" style="flex:1;" href="contact.html">Inquire <i class="fa-solid fa-arrow-right"></i></a>
                  </div>
                </div>
              </article>
            `;}).join('')}
          </div>
        </section>
      `;
    }).join('');
  }

  document.querySelectorAll('.cat-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderServices(btn.dataset.cat);
    });
  });

  const srvContainer = $('servicesSectionsContainer');
  const srvLb = $('serviceLightbox');
  if (srvContainer && srvLb) {
    srvContainer.addEventListener('click', e => {
      const trigger = e.target.closest('[data-srv-idx]');
      if (!trigger) return;
      const s = services[Number(trigger.dataset.srvIdx)];
      if (!s) return;
      $('lbSrvImg').src = s.image || '3.jpg';
      $('lbSrvCat').textContent = s.category || '';
      $('lbSrvTitle').textContent = s.title || '';
      $('lbSrvDesc').textContent = s.description || '';
      $('lbSrvDetails').textContent = s.details || '';
      $('lbSrvFeatures').innerHTML = (s.features || []).map(f => `<li><i class="fa-solid fa-check"></i> <span>${safe(f)}</span></li>`).join('');
      srvLb.classList.add('open');
      srvLb.setAttribute('aria-hidden', 'false');
    });
    const closeSrv = () => {
      srvLb.classList.remove('open');
      srvLb.setAttribute('aria-hidden', 'true');
    };
    $('closeSrvLb').addEventListener('click', closeSrv);
    srvLb.addEventListener('click', e => { if (e.target === srvLb) closeSrv(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && srvLb.classList.contains('open')) closeSrv(); });
  }

  renderServices('All');
});
}
