import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Award,
  BookOpen,
  Brain,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Database,
  ExternalLink,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Rocket,
  Shield,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import './styles.css';

/* ----------------------------------------------------------------
   DATA
---------------------------------------------------------------- */

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'How I Work' },
  { id: 'contact', label: 'Contact' },
];

// Module-level constant so the reference is stable across renders.
const NAV_IDS = NAV_LINKS.map((l) => l.id);

const EXPERTISE = [
  {
    icon: Code2,
    title: 'Frontend Development',
    items: [
      'HTML5 & CSS3',
      'JavaScript ES6+',
      'React.js',
      'React Router',
      'Context API & Redux',
      'React Query',
      'Bootstrap 5 & Tailwind CSS',
      'Next.js',
      'TypeScript foundations',
    ],
  },
  {
    icon: Database,
    title: 'Backend & Data Integration',
    items: [
      'Firebase Authentication',
      'Cloud Firestore & Realtime DB',
      'Supabase',
      'REST APIs & JSON',
      'API integration',
      'Authentication workflows',
      'Database integration',
    ],
  },
  {
    icon: Layers,
    title: 'Application Functionality',
    items: [
      'User authentication',
      'Registration & login systems',
      'JWT-based authentication',
      'Role-Based Access Control',
      'Google authentication',
      'Password reset & email verification',
      'Dashboard development & CRUD',
      'File upload & email integrations',
    ],
  },
  {
    icon: Brain,
    title: 'AI & Modern Development',
    items: [
      'OpenAI API integration',
      'AI-assisted development',
      'Claude & OpenAI Codex',
      'DeepSeek',
      'AI-integrated web concepts',
    ],
  },
  {
    icon: Rocket,
    title: 'Deployment & Version Control',
    items: ['Git & GitHub', 'Netlify', 'Vercel', 'Firebase deployment'],
  },
];

const PROJECTS = [
  {
    id: 'clearpath',
    name: 'ClearPath',
    subtitle: 'Student Clearance Management System',
    category: 'Business Workflow',
    description:
      'A student clearance management application designed to simplify institutional clearance procedures through structured approval workflows. Provides separate student, staff, and administrative interfaces.',
    features: [
      'Student dashboard',
      'Staff & admin dashboards',
      'Departmental approval workflows',
      'Clearance tracking',
      'Role-based access',
    ],
    tags: ['React', 'Firebase', 'RBAC', 'Workflow'],
    image: '/images/projects/clearpath.png',
    live: 'https://studentclearance.netlify.app/',
    repo: 'https://github.com/FaymusMike/studentClearance',
  },
  {
    id: 'agrotrade',
    name: 'AgroTrade FX',
    subtitle: 'Agricultural Export Financial Management Platform',
    category: 'Business Workflow',
    description:
      'A digital agricultural export management concept designed to support the organisation of agricultural product information and export-related financial activities.',
    features: [
      'Product management',
      'Financial calculations',
      'Currency conversion',
      'Business-oriented reporting',
    ],
    tags: ['React', 'JavaScript', 'Finance', 'Dashboard'],
    image: '/images/projects/agrotrade.png',
    live: 'https://digitalexport.netlify.app/',
    repo: 'https://github.com/FaymusMike/farm_produce_export',
  },
  {
    id: 'threatlens',
    name: 'ThreatLens',
    subtitle: 'Cyber Threat Intelligence & Threat Hunting Dashboard',
    category: 'Security & APIs',
    description:
      'A browser-based cybersecurity dashboard concept designed to provide a centralised interface for investigating and analysing potential cyber threats through interactive data presentation.',
    features: [
      'Threat intelligence data presentation',
      'Interactive dashboard interface',
      'API integration concepts (VirusTotal, Shodan, AbuseIPDB, NVD)',
      'Security-focused UX',
    ],
    tags: ['React', 'REST APIs', 'Security', 'Dashboard'],
    image: '/images/projects/threatlens.png',
    live: 'https://awanneemmanuelfrauddection.netlify.app/',
    repo: 'https://github.com/FaymusMike/ThreatLens',
  },
  {
    id: 'bioverify',
    name: 'BioVerify',
    subtitle: 'Biometric Authentication & Identity Verification Prototype',
    category: 'Security & APIs',
    description:
      'An independent biometric authentication and identity verification prototype exploring how biometric-related workflows can be represented in a web application.',
    features: [
      'Frontend interface design',
      'Identity verification concepts',
      'Authentication workflow prototype',
    ],
    tags: ['React', 'JavaScript', 'Prototype', 'Auth'],
    image: '/images/projects/bioverify.png',
    live: 'https://firstbiometricprototype.netlify.app/',
    repo: 'https://github.com/FaymusMike/FirstBankBiometrics',
  },
  {
    id: 'evoting',
    name: 'E-Voting System',
    subtitle: 'Electronic Voters Registration & Voting System',
    category: 'Business Workflow',
    description:
      'An electronic voter registration and election management application demonstrating how digital systems can support voter registration, election administration, and structured election workflows. The deployed demonstration uses browser-based LocalStorage.',
    features: [
      'Voter registration',
      'Role-based access',
      'Election lifecycle management',
      'Administrative workflows',
      'Voter information management',
    ],
    tags: ['React', 'LocalStorage', 'RBAC', 'Forms'],
    image: '/images/projects/evoting.png',
    live: 'https://votewithjeffery.netlify.app/',
    repo: 'https://github.com/FaymusMike/UEMVRS-Implementation',
  },
  {
    id: 'career-guidance',
    name: 'Career Guidance System',
    subtitle: 'Career Guidance Information System',
    category: 'Education',
    description:
      'A career guidance and educational information system designed to help users access structured career-related information through a web-based interface.',
    features: [
      'Structured career information',
      'User-oriented interface',
      'Educational content presentation',
    ],
    tags: ['React', 'Education', 'UX'],
    image: '/images/projects/career-guidance.png',
    live: 'https://augustinecareerapp.netlify.app/',
    repo: 'https://github.com/FaymusMike/career-guidiance-info-system',
  },
  {
    id: 'opara-stockflow',
    name: 'OparaStockFlow',
    subtitle: 'Stock Market Monitoring Dashboard',
    category: 'Business Workflow',
    description:
      'A stock-market dashboard concept featuring market information panels, visual charts, search functionality and a watchlist-oriented interface.',
    features: [
      'Stock information dashboard',
      'Market chart visualisation',
      'Stock search interface',
      'Watchlist display',
      'Responsive dashboard layout',
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Chart.js'],
    image: '/images/projects/opara-stockflow.png',
    live: 'https://oostockie.netlify.app/',
    repo: 'https://github.com/FaymusMike/OparaStockMarket',
  },
  {
    id: 'abu-library-pmis',
    name: 'ABU Library PMIS',
    subtitle: 'Personnel Management Information System',
    category: 'Business Workflow',
    description:
      'A client-oriented personnel management system prototype developed for an ABU Library environment, bringing staff administration and library personnel workflows into a unified interface.',
    features: [
      'Personnel management dashboard',
      'Staff record management interface',
      'Library administration sections',
      'Leave management interface',
      'Dashboard reporting and visualisation',
    ],
    tags: ['JavaScript', 'Bootstrap 5', 'Chart.js', 'HTML5', 'CSS3'],
    image: '/images/projects/abu-library-pmis.png',
    live: 'https://inyanglibrarypmisystem.netlify.app/',
    repo: 'https://github.com/FaymusMike/PMISystem',
  },
  {
    id: 'grade-evaluation-system',
    name: 'Grade Evaluation System',
    subtitle: 'Academic Results & Grade Management',
    category: 'Education',
    description:
      'An academic grade management application with dedicated authentication and dashboard interfaces for organising and presenting student assessment information.',
    features: [
      'Academic grade management interface',
      'Dashboard and results overview',
      'Login and password recovery pages',
      'Academic information organisation',
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Education'],
    image: '/images/projects/grade-evaluation.png',
    live: 'https://egradingsystem.netlify.app/',
    repo: 'https://github.com/FaymusMike/GRADE-EVALUATION-SYSTEM',
  },
  {
    id: 'fraud-detection',
    name: 'Fraud Detection',
    subtitle: 'Fraud Monitoring & Alert Management Dashboard',
    category: 'Security & APIs',
    description:
      'A fraud monitoring dashboard concept featuring alert management pages, a central dashboard and structured interfaces for organising fraud-related investigation activities.',
    features: [
      'Fraud monitoring dashboard',
      'Alert management interface',
      'New alert workflow',
      'Login interface',
      'Organised fraud-related information views',
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Security Dashboard'],
    image: '/images/projects/fraud-detection.png',
    live: 'https://gods-eye.netlify.app/',
    repo: 'https://github.com/FaymusMike/Fraud-Detection',
  },
];

const PROJECT_FILTERS = ['All', 'Business Workflow', 'Security & APIs', 'Education'];

const PROCESS_STEPS = [
  {
    num: '01',
    icon: Target,
    title: 'Understand the Problem',
    description:
      'Understand the business requirement, user needs, and purpose of the application before writing a single line of code.',
  },
  {
    num: '02',
    icon: BookOpen,
    title: 'Plan the Experience',
    description:
      'Organise the application structure, user journeys, interface requirements, and functionality.',
  },
  {
    num: '03',
    icon: Code2,
    title: 'Develop the Solution',
    description:
      'Build responsive interfaces, integrate required services, and implement application functionality.',
  },
  {
    num: '04',
    icon: CheckCircle2,
    title: 'Test and Refine',
    description:
      'Review functionality, responsiveness, usability, and overall implementation quality.',
  },
  {
    num: '05',
    icon: Rocket,
    title: 'Deploy and Improve',
    description:
      'Deploy the application and make improvements based on feedback and evolving requirements.',
  },
];

const CONTACT = {
  name: 'Michael Adedeji Fayoyiwa',
  email: 'fayosmichael@gmail.com',
  github: 'https://github.com/FaymusMike',
  linkedin: 'https://www.linkedin.com/in/michael-adedeji-fayoyiwa/',
};

/* ----------------------------------------------------------------
   EMAIL TEMPLATES & MAILTO BUILDER
---------------------------------------------------------------- */

const EMAIL_TEMPLATES = {
  hire: {
    subject: 'Professional Opportunity – Frontend Software Engineer',
    body: [
      'Hello Michael,',
      '',
      'My name is [Your Name], and I am reaching out regarding a professional opportunity.',
      '',
      'Company/Organisation: [Company Name]',
      'Position/Role: [Job Title]',
      'Opportunity Type: [Remote Employment / Contract / Freelance / Part-Time / Project-Based]',
      '',
      'Brief Description of the Opportunity:',
      '[Please provide a brief description of the opportunity.]',
      '',
      'Expected Start Date: [Optional]',
      '',
      'Additional Information:',
      '[Include any other relevant information.]',
      '',
      'I would appreciate the opportunity to discuss this further with you.',
      '',
      'Best regards,',
      '[Your Name]',
    ].join('\n'),
  },
  project: {
    subject: 'Project Enquiry – Web Development',
    body: [
      'Hello Michael,',
      '',
      'I would like to discuss a potential web development project with you.',
      '',
      'My Name: [Your Name]',
      'Company/Business: [Company Name, if applicable]',
      'Project Type: [Website Development / Web Application / Dashboard / Business Automation / API Integration / Other]',
      '',
      'Project Description:',
      '[Briefly explain what you want to build or the problem you want to solve.]',
      '',
      'Expected Timeline: [Optional]',
      'Estimated Budget: [Optional]',
      '',
      'Additional Requirements:',
      '[Include any specific requirements or expectations.]',
      '',
      'I look forward to discussing this project with you.',
      '',
      'Best regards,',
      '[Your Name]',
    ].join('\n'),
  },
  general: {
    subject: 'General Enquiry – Michael Adedeji Fayoyiwa',
    body: [
      'Hello Michael,',
      '',
      'I am contacting you regarding the following:',
      '',
      'Name: [Your Name]',
      'Organisation: [Optional]',
      'Subject of Enquiry: [Your Subject]',
      '',
      'Message:',
      '[Write your message here.]',
      '',
      'Thank you for your time. I look forward to hearing from you.',
      '',
      'Best regards,',
      '[Your Name]',
    ].join('\n'),
  },
};

function buildMailto(templateKey = 'general', to = CONTACT.email) {
  const template = EMAIL_TEMPLATES[templateKey] || EMAIL_TEMPLATES.general;
  const subject = encodeURIComponent(template.subject);
  const body = encodeURIComponent(template.body);
  return `mailto:${to}?subject=${subject}&body=${body}`;
}

/* ----------------------------------------------------------------
   HOOKS
---------------------------------------------------------------- */

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

/**
 * Reveal animation hook.
 * - Observes all current [data-reveal] elements.
 * - Uses a MutationObserver so newly rendered elements (e.g. after project
 *   category filtering) are observed and revealed as well.
 * - Cleans up both observers on unmount.
 */
function useReveal() {
  useEffect(() => {
    const revealed = new WeakSet();

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    const observeAll = (root = document) => {
      const els = root.querySelectorAll?.('[data-reveal]') ?? [];
      els.forEach((el) => {
        if (revealed.has(el)) return;
        revealed.add(el);
        revealObserver.observe(el);
      });
    };

    observeAll();

    // Re-observe elements added after mount (filter changes, modal content, etc.).
    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.matches?.('[data-reveal]')) {
            if (!revealed.has(node)) {
              revealed.add(node);
              revealObserver.observe(node);
            }
          }
          node.querySelectorAll?.('[data-reveal]').forEach((el) => {
            if (!revealed.has(el)) {
              revealed.add(el);
              revealObserver.observe(el);
            }
          });
        });
      }
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      revealObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}

/* ----------------------------------------------------------------
   APP
---------------------------------------------------------------- */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeSection = useActiveSection(NAV_IDS);
  useReveal();

  const modalRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowTop(window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen, selectedProject]);

  // Close mobile menu on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Modal: Escape to close, focus in, focus trap, restore focus.
  useEffect(() => {
    if (!selectedProject) return;

    lastFocusedRef.current = document.activeElement;

    // Focus the modal container after it mounts.
    const focusTarget = modalRef.current;
    if (focusTarget) {
      // Small timeout ensures the element is rendered.
      setTimeout(() => focusTarget.focus(), 0);
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedProject(null);
        return;
      }
      if (e.key !== 'Tab') return;
      const root = modalRef.current;
      if (!root) return;
      const focusables = root.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (lastFocusedRef.current && lastFocusedRef.current.focus) {
        lastFocusedRef.current.focus();
      }
    };
  }, [selectedProject]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const filteredProjects = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT.email);
      } else {
        // Fallback for very old browsers.
        const el = document.createElement('textarea');
        el.value = CONTACT.email;
        el.setAttribute('readonly', '');
        el.style.position = 'absolute';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Silent failure — user still has the mailto link.
    }
  }, []);

  return (
    <div className="app">
      {/* ---------------- NAV ---------------- */}
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <a href="#home" onClick={scrollTo('home')} className="nav__logo">
            <span className="nav__logo-mark">M</span>
            <span className="nav__logo-text">
              Michael <span>Fayoyiwa</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={scrollTo(link.id)}
                className={`nav__link ${activeSection === link.id ? 'is-active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              href={buildMailto('hire')}
              className="btn btn--primary btn--sm nav__cta"
            >
              Hire Me
              <ArrowRight size={15} strokeWidth={2.4} />
            </a>
            <button
              className="nav__toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-navigation"
          className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        >
          <nav aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={scrollTo(link.id)}
                className={`mobile-menu__link ${activeSection === link.id ? 'is-active' : ''}`}
              >
                {link.label}
                <ChevronRight size={16} />
              </a>
            ))}
            <a href={buildMailto('hire')} className="btn btn--primary mobile-menu__cta">
              <Mail size={16} /> Hire Me
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* ---------------- HERO ---------------- */}
        <section id="home" className="hero">
          <div className="hero__bg" aria-hidden="true">
            <div className="hero__grid" />
            <div className="hero__glow hero__glow--1" />
            <div className="hero__glow hero__glow--2" />
          </div>

          <div className="container hero__inner">
            <div className="hero__copy">
              <div className="hero__badge" data-reveal>
                <span className="dot" />
                Open to Remote Opportunities
              </div>

              <h1 className="hero__title" data-reveal>
                I build web experiences that make{' '}
                <span className="gradient-text">complex work feel simpler.</span>
              </h1>

              <p className="hero__desc" data-reveal>
                I'm <strong>Michael Adedeji Fayoyiwa</strong>, a Frontend Software Engineer
                focused on building responsive web applications, practical business solutions,
                and AI-integrated digital experiences. I combine modern JavaScript development
                with thoughtful UX, security awareness, and backend service integration to turn
                ideas into useful products.
              </p>

              <div className="hero__cta" data-reveal>
                <a href="#projects" onClick={scrollTo('projects')} className="btn btn--primary">
                  Explore My Projects <ArrowRight size={16} />
                </a>
                <a href="#contact" onClick={scrollTo('contact')} className="btn btn--ghost">
                  Let's Work Together <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="hero__links" data-reveal>
                <a href={CONTACT.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
                  <Github size={18} /> <span>GitHub</span>
                </a>
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
                  <Linkedin size={18} /> <span>LinkedIn</span>
                </a>
                <a href={buildMailto('general')} aria-label="Email">
                  <Mail size={18} /> <span>Email</span>
                </a>
              </div>
            </div>

            <div className="hero__portrait" data-reveal>
              <div className="portrait-frame">
                <div className="portrait-frame__ring" aria-hidden="true" />
                <div className="portrait-frame__img">
                  <img
                    src="/images/michael-fayoyiwa.jpg"
                    alt="Michael Adedeji Fayoyiwa — Frontend Software Engineer"
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement.classList.add('is-placeholder');
                    }}
                  />
                  <div className="portrait-frame__placeholder" aria-hidden="true">
                    <span>MF</span>
                    <small>Add portrait to<br />/public/images/michael-fayoyiwa.jpg</small>
                  </div>
                </div>
                <div className="portrait-frame__tag portrait-frame__tag--1">
                  <MapPin size={14} /> Lagos, Nigeria
                </div>
                <div className="portrait-frame__tag portrait-frame__tag--2">
                  <Sparkles size={14} /> React · Firebase · AI
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- ABOUT ---------------- */}
        <section id="about" className="section section--about">
          <div className="container">
            <div className="section__head" data-reveal>
              <span className="kicker">01 — About</span>
              <h2 className="section__title">
                Engineering with purpose, <span className="gradient-text">not just pixels.</span>
              </h2>
            </div>

            <div className="about__grid">
              <div className="about__copy" data-reveal>
                <p>
                  I'm a <strong>Computer Science graduate</strong> and Frontend Software
                  Engineer with a background in IT support, technical administration, and
                  practical software development.
                </p>
                <p>
                  My interests include developing responsive web applications, solving business
                  workflow challenges, integrating APIs, and creating useful digital products.
                </p>
                <p>
                  My development approach combines frontend engineering, modern JavaScript
                  technologies, backend-as-a-service platforms, and AI-assisted development
                  workflows. I'm particularly interested in applications that simplify
                  processes, improve accessibility, support business operations, and provide
                  meaningful user experiences.
                </p>
              </div>

              <aside className="about__card" data-reveal>
                <div className="about__card-item">
                  <Award size={20} />
                  <div>
                    <strong>B.Sc. Computer Science</strong>
                    <span>Federal University Wukari — 2018</span>
                  </div>
                </div>
                <div className="about__card-item">
                  <Briefcase size={20} />
                  <div>
                    <strong>Frontend Software Engineer</strong>
                    <span>React · JavaScript · AI-integrated apps</span>
                  </div>
                </div>
                <div className="about__card-item">
                  <Shield size={20} />
                  <div>
                    <strong>Security-conscious</strong>
                    <span>Auth flows · RBAC · API integration</span>
                  </div>
                </div>
                <div className="about__card-item">
                  <Clock size={20} />
                  <div>
                    <strong>Flexible engagement</strong>
                    <span>Remote · Contract · Part-time</span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ---------------- EXPERTISE ---------------- */}
        <section id="expertise" className="section section--expertise">
          <div className="container">
            <div className="section__head" data-reveal>
              <span className="kicker">02 — Expertise</span>
              <h2 className="section__title">
                The tools I use to <span className="gradient-text">ship real products.</span>
              </h2>
            </div>

            <div className="expertise__grid">
              {EXPERTISE.map((group, i) => (
                <article
                  key={group.title}
                  className="expertise__card"
                  data-reveal
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <div className="expertise__icon">
                    <group.icon size={20} />
                  </div>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- PROJECTS ---------------- */}
        <section id="projects" className="section section--projects">
          <div className="container">
            <div className="section__head" data-reveal>
              <span className="kicker">03 — Selected Work</span>
              <h2 className="section__title">
                Projects that <span className="gradient-text">demonstrate the work.</span>
              </h2>
              <p className="section__lead">
                A selection of applications I've built — covering business workflows, security
                tooling, education systems, and identity verification prototypes.
              </p>
            </div>

            <div className="projects__filters" data-reveal>
              {PROJECT_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`filter-chip ${filter === f ? 'is-active' : ''}`}
                  aria-pressed={filter === f}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="projects__grid">
              {filteredProjects.map((project, i) => (
                <article
                  key={project.id}
                  className="project-card"
                  data-reveal
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <button
                    type="button"
                    className="project-card__media"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View details for ${project.name}`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.name} screenshot`}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement.classList.add('is-placeholder');
                      }}
                    />
                    <div className="project-card__placeholder" aria-hidden="true">
                      <span>{project.name}</span>
                      <small>{project.subtitle}</small>
                    </div>
                    <div className="project-card__overlay">
                      <span>View Details <ArrowUpRight size={14} /></span>
                    </div>
                  </button>

                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span className="project-card__cat">{project.category}</span>
                    </div>
                    <h3 className="project-card__title">{project.name}</h3>
                    <p className="project-card__subtitle">{project.subtitle}</p>
                    <p className="project-card__desc">{project.description}</p>

                    <div className="project-card__tags">
                      {project.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="project-card__actions">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="btn btn--primary btn--sm"
                      >
                        Live Demo <ExternalLink size={14} />
                      </a>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="btn btn--ghost btn--sm"
                      >
                        Source <Github size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- PROCESS ---------------- */}
        <section id="process" className="section section--process">
          <div className="container">
            <div className="section__head" data-reveal>
              <span className="kicker">04 — How I Work</span>
              <h2 className="section__title">
                A clear process for <span className="gradient-text">shipping real outcomes.</span>
              </h2>
            </div>

            <div className="process__grid">
              {PROCESS_STEPS.map((step, i) => (
                <div
                  key={step.num}
                  className="process__step"
                  data-reveal
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div className="process__num">{step.num}</div>
                  <div className="process__icon">
                    <step.icon size={18} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- AVAILABILITY / CTA ---------------- */}
        <section className="section section--availability">
          <div className="container">
            <div className="availability" data-reveal>
              <div className="availability__glow" aria-hidden="true" />
              <div className="availability__copy">
                <span className="kicker">05 — Availability</span>
                <h2>
                  Let's build something <span className="gradient-text">useful together.</span>
                </h2>
                <p>
                  I'm open to working with startups, businesses, development teams, and
                  individuals who need thoughtful frontend engineering and practical web
                  application solutions. Whether it's a remote contract, part-time engagement,
                  or a project-based collaboration, I'm interested in building products that
                  solve real problems.
                </p>
                <div className="availability__actions">
                  <a href={buildMailto('project')} className="btn btn--primary">
                    Start a Conversation <Mail size={16} />
                  </a>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn--ghost"
                  >
                    Connect on LinkedIn <Linkedin size={16} />
                  </a>
                </div>
              </div>

              <ul className="availability__list">
                <li><CheckCircle2 size={16} /> International remote opportunities</li>
                <li><CheckCircle2 size={16} /> Part-time software development roles</li>
                <li><CheckCircle2 size={16} /> Remote contract engagements</li>
                <li><CheckCircle2 size={16} /> Freelance & project-based work</li>
                <li><CheckCircle2 size={16} /> Frontend development collaborations</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section id="contact" className="section section--contact">
          <div className="container">
            <div className="section__head" data-reveal>
              <span className="kicker">06 — Contact</span>
              <h2 className="section__title">
                The best way to reach me is <span className="gradient-text">directly.</span>
              </h2>
            </div>

            <div className="contact__grid">
              <div className="contact__card" data-reveal>
                <h3>{CONTACT.name}</h3>
                <p>Frontend Software Engineer · Lagos, Nigeria</p>

                <a href={buildMailto('general')} className="contact__row">
                  <span className="contact__row-icon"><Mail size={18} /></span>
                  <div>
                    <strong>Email</strong>
                    <span>{CONTACT.email}</span>
                  </div>
                  <ArrowUpRight size={16} className="contact__row-arrow" />
                </a>

                <a href={CONTACT.github} target="_blank" rel="noreferrer noopener" className="contact__row">
                  <span className="contact__row-icon"><Github size={18} /></span>
                  <div>
                    <strong>GitHub</strong>
                    <span>github.com/FaymusMike</span>
                  </div>
                  <ArrowUpRight size={16} className="contact__row-arrow" />
                </a>

                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer noopener" className="contact__row">
                  <span className="contact__row-icon"><Linkedin size={18} /></span>
                  <div>
                    <strong>LinkedIn</strong>
                    <span>Michael Adedeji Fayoyiwa</span>
                  </div>
                  <ArrowUpRight size={16} className="contact__row-arrow" />
                </a>

                <button
                  type="button"
                  className="contact__copy"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                >
                  <Copy size={14} />
                  {copiedEmail ? 'Email copied to clipboard' : 'Copy email address'}
                </button>
              </div>

              <div className="contact__cta" data-reveal>
                <h3>Have a role or project in mind?</h3>
                <p>
                  Send me a message with a short description of what you're building or the
                  role you're hiring for. I'll respond with a clear answer on fit and next
                  steps.
                </p>
                <a href={buildMailto('general')} className="btn btn--primary">
                  Send an Email <Mail size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="footer">
        <div className="container footer__inner">
          <span>© {new Date().getFullYear()} {CONTACT.name}. All rights reserved.</span>
          <span className="footer__meta">Frontend Software Engineer · Lagos, Nigeria</span>
        </div>
      </footer>

      {/* ---------------- BACK TO TOP ---------------- */}
      <button
        type="button"
        className={`back-to-top ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>

      {/* ---------------- PROJECT MODAL ---------------- */}
      {selectedProject && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal__card"
            ref={modalRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal__close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>

            <div className="modal__media">
              <img
                src={selectedProject.image}
                alt={`${selectedProject.name} screenshot`}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement.classList.add('is-placeholder');
                }}
              />
              <div className="modal__media-placeholder" aria-hidden="true">
                <span>{selectedProject.name}</span>
                <small>{selectedProject.subtitle}</small>
              </div>
            </div>

            <div className="modal__body">
              <span className="project-card__cat">{selectedProject.category}</span>
              <h2 id="project-modal-title">{selectedProject.name}</h2>
              <p className="modal__subtitle">{selectedProject.subtitle}</p>
              <p className="modal__desc">{selectedProject.description}</p>

              <div className="modal__features">
                <h4>Key Features</h4>
                <ul>
                  {selectedProject.features.map((f) => (
                    <li key={f}><CheckCircle2 size={15} /> {f}</li>
                  ))}
                </ul>
              </div>

              <div className="project-card__tags">
                {selectedProject.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>

              <div className="modal__actions">
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn--primary"
                >
                  View Live Project <ExternalLink size={15} />
                </a>
                <a
                  href={selectedProject.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn--ghost"
                >
                  View Source Code <Github size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);