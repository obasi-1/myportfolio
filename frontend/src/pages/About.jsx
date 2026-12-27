import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { STACK_CATEGORIES, ToolTile } from '../components/TechStack';
import ScrollReveal from '../components/ScrollReveal';

const NAV_SECTIONS = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
];

const EXPERIENCE = [
  {
    id: 0,
    role: 'Backend Engineering Intern',
    company: 'Enrollaa',
    dateTop: '2026',
    dateBottom: 'to Present',
    isCurrent: true,
    description:
      'Developing robust server-side architecture and optimizing API integrations. Applying first-principles problem solving to ensure data integrity and seamless backend functionality.',
    skills: ['Backend Architecture', 'API Development', 'Python', 'Django'],
  },
  {
    id: 1,
    role: 'Full Stack Development Intern',
    company: 'CodeAlpha',
    dateTop: '2026',
    description:
      'Completed an intensive virtual full-stack development internship. Leveraged analytical skills to rapidly adapt to emerging technologies and build robust web applications.',
    skills: ['Full Stack', 'Web Development', 'Analytical Skills'],
  },
  {
    id: 2,
    role: 'Industrial Process Trainee',
    company: 'Marian Table Water',
    dateTop: '2025',
    description:
      'Analyzed and documented the complete industrial fluid purification and production workflow. Bridged theoretical chemical engineering concepts with real-world physical systems and quality control.',
    skills: ['Process Flow', 'Technical Documentation', 'Industrial Systems'],
  },
];

const EDUCATION = [
  {
    id: 1,
    degree: 'B.Eng in Chemical Engineering',
    school: 'University of Calabar (UNICAL)',
    dateTop: 'In Progress',
    isCurrent: true,
    description:
      'Studying core engineering principles, unit operations, and thermodynamics. Utilizing analytical thinking and simulation tools (UniSim) to model complex physical data flows—a methodology that directly translates to efficient backend software architecture.',
    skills: ['Process Simulation', 'Quantitative Analysis', 'First-Principles Logic'],
  },
  {
    id: 2,
    degree: 'Software Engineering: ProDev Backend',
    school: 'ALX Africa',
    dateTop: 'June 2025',
    dateBottom: 'to Oct 2025',
    description:
      'Completed an intensive 4-month backend engineering program focused on server-side architecture, building on ALX Professional Foundations (completed June 2025). Architected relational database schemas, developed secure RESTful APIs, and containerized applications for deployment—including a social media API, a Django messaging app, and alx_travel_app.',
    skills: ['Python', 'Django', 'PostgreSQL', 'REST APIs', 'Docker'],
  },
];

const CERTS = [
  {
    id: 0,
    title: 'Career Preparation Program',
    issuer: 'OctoPrep',
    dateIssued: 'December 2026',
    year: '2026',
    image: '/octoprep.png',
    skills: ['Technical Interviews', 'Career Readiness', 'System Design Prep', 'Communication'],
    verified: true,
    credentialId: 'e0e62bde-19a0-4b78-80cc-b6d585961443',
    verifyUrl: 'https://octoprep.ai/certificate/e0e62bde-19a0-4b78-80cc-b6d585961443',
  },
  {
    id: 1,
    title: 'Introduction to AI and LLMs',
    issuer: 'Cyberiad Labs',
    dateIssued: 'November 2026',
    year: '2026',
    image: '/cyberiad-ai.png',
    skills: ['AI Fundamentals', 'LLMs', 'Prompt Engineering', 'AI Systems'],
    verified: true,
    credentialId: 'CYB-74DHCPQCMWJA',
    verifyUrl: 'https://cyberiadlabs.com/certificates/CYB-74DHCPQCMWJA',
  },
  {
    id: 2,
    title: 'Full Stack Development Virtual Internship',
    issuer: 'CodeAlpha',
    dateIssued: 'October 2026',
    year: '2026',
    image: '/codealpha.jpg',
    skills: ['Full Stack Development', 'Adaptability', 'Collaboration'],
    verified: true,
  },
  {
    id: 3,
    title: 'Software Engineering: ProDev Backend',
    issuer: 'ALX Africa',
    dateIssued: 'October 2025',
    year: '2025',
    image: '/alx-prodev.png',
    skills: ['Backend Architecture', 'Python', 'Django', 'PostgreSQL'],
    verified: true,
    credentialId: 'XYTyN3827x',
    verifyUrl: 'https://savanna.alxafrica.com/certificates/XYTyN3827x',
  },
  {
    id: 4,
    title: 'Professional Foundations',
    issuer: 'ALX Africa',
    dateIssued: 'June 2025',
    year: '2025',
    image: '/alx-foundations.png',
    skills: ['Communication', 'Problem Solving', 'Professionalism', 'Soft Skills'],
    verified: true,
    credentialId: 'XBL8rGyR5P',
    verifyUrl: 'https://savanna.alxafrica.com/certificates/XBL8rGyR5P',
  },
];

const FALLBACK_CERT_IMAGE =
  'https://images.unsplash.com/photo-1589330694653-061a8f7fba01?auto=format&fit=crop&w=600&q=80';

const About = () => {
  const [activeSection, setActiveSection] = useState('experience');
  const [selectedIndex, setSelectedIndex] = useState(() => {
    const savedId = sessionStorage.getItem('portfolioCertId');
    if (savedId === null) return null;
    const foundIndex = CERTS.findIndex((c) => String(c.id) === savedId);
    return foundIndex !== -1 ? foundIndex : null;
  });

  const selectedCert = selectedIndex !== null ? CERTS[selectedIndex] : null;

  // Persist open certificate across refreshes
  useEffect(() => {
    if (selectedCert) {
      sessionStorage.setItem('portfolioCertId', String(selectedCert.id));
    } else {
      sessionStorage.removeItem('portfolioCertId');
    }
  }, [selectedCert]);

  // Scroll-spy for the sticky left sidebar
  useEffect(() => {
    const elements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    const target = document.getElementById(id);
    if (target) {
      setActiveSection(id);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrevCert = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : prev === 0 ? CERTS.length - 1 : prev - 1));
  }, []);

  const handleNextCert = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : prev === CERTS.length - 1 ? 0 : prev + 1));
  }, []);

  const handleCloseCert = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  // Keyboard shortcuts + scroll lock while gallery modal is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleCloseCert();
      else if (e.key === 'ArrowLeft') handlePrevCert();
      else if (e.key === 'ArrowRight') handleNextCert();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, handleCloseCert, handlePrevCert, handleNextCert]);

  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-6 md:pt-16 pb-12 md:pb-20">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Intro (sits below portrait on mobile, left on desktop) */}
            <div className="lg:col-span-7 order-last lg:order-first">
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-5 md:mb-6">
                About Me
              </h1>

              <div className="text-[15px] md:text-[17px] text-gray-600 dark:text-gray-400 leading-relaxed space-y-4 mb-6 md:mb-7 max-w-2xl">
                <p>
                  I am a Backend Software Engineer focused on designing and building reliable software systems that solve real-world problems. With a background in Chemical Engineering, I bring an analytical, first-principles approach to problem-solving and system development.
                </p>
                <p>
                  Through practical projects like Buildora and my backend engineering internship at Enrollaa, I am continuously developing my ability to build functional, scalable server-side solutions.
                </p>
                <p>
                  My long-term ambition is to become a highly capable backend systems architect working on complex data structures and impactful technology solutions.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600 dark:text-gray-400 mb-7 md:mb-8">
                <span className="inline-flex items-center gap-2">
                  <svg className="w-4 h-4 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Calabar, Nigeria
                </span>
                <span className="inline-flex items-center gap-2">
                  <svg className="w-4 h-4 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  Backend Software Engineer
                </span>
              </div>

              <div className="flex flex-row flex-wrap gap-2.5 sm:gap-3">
                <Link
                  to="/resume"
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-[13px] sm:text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20 whitespace-nowrap"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Read my resume
                </Link>
                <Link
                  to="/contact"
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center justify-center gap-2 bg-white dark:bg-[#14171c] text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-[13px] sm:text-sm hover:bg-gray-100 dark:hover:bg-[#1d222a] transition-colors whitespace-nowrap"
                >
                  Get in touch
                </Link>
              </div>
            </div>

            {/* Portrait (compact & top-left on mobile, right on desktop) */}
            <div className="lg:col-span-5 order-first lg:order-last flex flex-col items-start lg:items-end">
              <div className="w-full max-w-[190px] sm:max-w-[240px] lg:max-w-[340px]">
                <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-[#11151b] aspect-[4/4.6] shadow-xl group">
                  <img
                    src="/profile.jpg"
                    alt="Obasi-sam Otei"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    onError={(e) => {
                      e.target.src =
                        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                </div>
                <p className="mt-2.5 text-left lg:text-center text-xs font-medium tracking-wide text-gray-500 dark:text-gray-400">
                  A Quiet Mind
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Main Two-Column Editorial Body */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 border-t border-gray-200 dark:border-gray-800 pt-14 md:pt-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-10 lg:gap-16 items-start">
          {/* Sticky Jump-Nav Sidebar (Desktop) */}
          <aside className="hidden lg:block sticky top-28 self-start" aria-label="Page sections">
            <nav className="flex flex-col border-l border-gray-200 dark:border-gray-800">
              {NAV_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleNavClick(section.id)}
                    className={`-ml-px text-left pl-4 py-2 text-sm border-l-2 transition-colors ${
                      isActive
                        ? 'border-blue-600 dark:border-blue-500 text-gray-900 dark:text-white font-semibold'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium'
                    }`}
                  >
                    {section.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Content Column */}
          <div className="space-y-20 md:space-y-24 min-w-0">
            {/* Experience */}
            <section id="experience" className="scroll-mt-28">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-8 md:mb-10">
                  Experience
                </h2>
              </ScrollReveal>

              <div>
                {EXPERIENCE.map((exp, index) => (
                  <ScrollReveal
                    key={exp.id}
                    delay={index * 60}
                    className="border-t border-gray-200 dark:border-gray-800 py-8 md:py-10"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-[170px_1fr] gap-3 md:gap-8">
                      <div className="text-sm tabular-nums leading-snug pt-0.5">
                        <p className="text-gray-500 dark:text-gray-400 font-medium">{exp.dateTop}</p>
                        {exp.dateBottom && (
                          <p
                            className={`font-medium mt-0.5 ${
                              exp.isCurrent
                                ? 'text-blue-600 dark:text-blue-500'
                                : 'text-gray-500 dark:text-gray-400'
                            }`}
                          >
                            {exp.dateBottom}
                          </p>
                        )}
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1 mb-4">
                          {exp.company}
                        </p>
                        <p className="text-sm md:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed mb-5 max-w-2xl">
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="text-xs font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-gray-800 px-2.5 py-1 rounded-md"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </section>

            {/* Skills (reuses categories & tiles from TechStack.jsx) */}
            <section id="skills" className="scroll-mt-28">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-8 md:mb-10">
                  Skills
                </h2>
              </ScrollReveal>

              <div className="space-y-10">
                {STACK_CATEGORIES.map((category, index) => (
                  <ScrollReveal
                    key={category.name}
                    delay={index * 50}
                    className="border-t border-gray-200 dark:border-gray-800 pt-7"
                  >
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-6">
                      {category.name}
                    </h3>
                    <div className="flex flex-wrap items-start gap-6 sm:gap-8">
                      {category.tools.map((tool) => (
                        <ToolTile key={tool.name} tool={tool} />
                      ))}
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </section>

            {/* Education */}
            <section id="education" className="scroll-mt-28">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-8 md:mb-10">
                  Education
                </h2>
              </ScrollReveal>

              <div>
                {EDUCATION.map((edu, index) => (
                  <ScrollReveal
                    key={edu.id}
                    delay={index * 60}
                    className="border-t border-gray-200 dark:border-gray-800 py-8 md:py-10"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-[170px_1fr] gap-3 md:gap-8">
                      <div className="text-sm tabular-nums leading-snug pt-0.5">
                        <p
                          className={`font-medium ${
                            edu.isCurrent && !edu.dateBottom
                              ? 'text-blue-600 dark:text-blue-500'
                              : 'text-gray-500 dark:text-gray-400'
                          }`}
                        >
                          {edu.dateTop}
                        </p>
                        {edu.dateBottom && (
                          <p
                            className={`font-medium mt-0.5 ${
                              edu.isCurrent
                                ? 'text-blue-600 dark:text-blue-500'
                                : 'text-gray-500 dark:text-gray-400'
                            }`}
                          >
                            {edu.dateBottom}
                          </p>
                        )}
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1 mb-4">
                          {edu.school}
                        </p>
                        <p className="text-sm md:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed mb-5 max-w-2xl">
                          {edu.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {edu.skills.map((skill) => (
                            <span
                              key={skill}
                              className="text-xs font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-gray-800 px-2.5 py-1 rounded-md"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </section>

            {/* Certifications */}
            <section id="certifications" className="scroll-mt-28">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-8 md:mb-10">
                  Certifications
                </h2>
              </ScrollReveal>

              <div className="border-b border-gray-200 dark:border-gray-800">
                {CERTS.map((cert, index) => (
                  <ScrollReveal
                    key={cert.id}
                    delay={index * 50}
                    className="border-t border-gray-200 dark:border-gray-800"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className="group w-full text-left flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 py-5 px-3 -mx-3 rounded-xl border border-transparent hover:border-blue-500/80 hover:bg-blue-500/[0.03] focus:outline-none focus:border-blue-500 transition-all"
                    >
                      <span className="text-sm text-gray-500 dark:text-gray-400 tabular-nums sm:w-16 shrink-0">
                        {cert.year}
                      </span>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                          {cert.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5">
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {cert.issuer}
                          </span>
                          {cert.verified && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-500">
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              Verified
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="w-32 h-20 shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-[#161b22] border border-gray-200 dark:border-gray-800">
                        <img
                          src={cert.image}
                          alt={cert.title}
                          loading="lazy"
                          onError={(e) => {
                            e.target.src = FALLBACK_CERT_IMAGE;
                          }}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </button>
                  </ScrollReveal>
                ))}
              </div>
            </section>

            {/* Learn More */}
            <ScrollReveal>
              <section className="pt-10 border-t border-gray-200 dark:border-gray-800">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Learn More
                </h2>
                <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold">
                  <Link
                    to="/my-work"
                    onClick={() => window.scrollTo(0, 0)}
                    className="text-blue-600 dark:text-blue-400 hover:underline underline-offset-4"
                  >
                    Featured Work
                  </Link>
                  <a
                    href="https://portfolio-backend-dvyu.onrender.com/api/docs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline underline-offset-4"
                  >
                    Interactive API Docs
                  </a>
                  <a
                    href="https://github.com/obasi-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline underline-offset-4"
                  >
                    GitHub Profile
                  </a>
                </div>
              </section>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox Gallery */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[100] bg-[#07090d]/95 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-gray-800/80 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-sm font-semibold text-white">Certifications</span>
              <span className="text-sm text-gray-400 tabular-nums">
                {selectedIndex + 1} of {CERTS.length}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {selectedCert.verifyUrl && (
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  Verify credential
                  <svg className="w-3.5 h-3.5 hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
              <button
                type="button"
                onClick={handleCloseCert}
                aria-label="Close certificate viewer"
                className="w-9 h-9 rounded-lg border border-gray-800 bg-white/[0.04] hover:bg-white/[0.1] text-gray-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Main Split View */}
          <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-y-auto lg:overflow-hidden">
            {/* Image Preview Stage */}
            <div className="flex-1 relative flex items-center justify-center p-4 sm:p-8 lg:p-10 min-h-[260px]">
              <button
                type="button"
                onClick={handlePrevCert}
                aria-label="Previous certificate"
                className="absolute left-3 sm:left-6 z-10 w-10 h-10 rounded-full border border-gray-700 bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                onError={(e) => {
                  e.target.src = FALLBACK_CERT_IMAGE;
                }}
                className="max-w-full max-h-[55vh] lg:max-h-[68vh] object-contain rounded-xl shadow-2xl border border-white/10"
              />

              <button
                type="button"
                onClick={handleNextCert}
                aria-label="Next certificate"
                className="absolute right-3 sm:right-6 z-10 w-10 h-10 rounded-full border border-gray-700 bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Metadata Panel */}
            <div className="w-full lg:w-[340px] xl:w-[380px] shrink-0 px-6 py-6 lg:p-8 lg:border-l border-t lg:border-t-0 border-gray-800/80 flex flex-col justify-center overflow-y-auto">
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-6">
                {selectedCert.title}
              </h3>

              <dl className="divide-y divide-gray-800/80 border-t border-b border-gray-800/80 mb-6 text-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-gray-400">Issuer</dt>
                  <dd className="text-white font-medium text-right">{selectedCert.issuer}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-gray-400">Issued</dt>
                  <dd className="text-white font-medium text-right">{selectedCert.dateIssued}</dd>
                </div>
                {selectedCert.verified && (
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-gray-400">Status</dt>
                    <dd className="inline-flex items-center gap-1.5 text-green-400 font-semibold">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Verified
                    </dd>
                  </div>
                )}
                {selectedCert.credentialId && (
                  <div className="flex flex-col gap-1 py-3">
                    <dt className="text-gray-400">Credential ID</dt>
                    <dd className="text-gray-200 font-mono text-xs break-all">
                      {selectedCert.credentialId}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-wrap gap-2">
                {selectedCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono text-gray-300 bg-white/[0.06] px-2.5 py-1 rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div className="border-t border-gray-800/80 px-4 sm:px-6 py-4 flex items-center justify-center gap-3 overflow-x-auto no-scrollbar shrink-0">
            {CERTS.map((cert, index) => {
              const isActive = index === selectedIndex;
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View ${cert.title}`}
                  className={`w-20 h-14 sm:w-24 sm:h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    isActive
                      ? 'border-blue-500 opacity-100 scale-105'
                      : 'border-transparent opacity-45 hover:opacity-80'
                  }`}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    onError={(e) => {
                      e.target.src = FALLBACK_CERT_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default About;