import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TechStack from '../components/TechStack';
import GitHubActivity from '../components/GitHubActivity';
import ScrollReveal from '../components/ScrollReveal';

const TypewriterText = ({ text, delay = 0, speed = 50 }) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayText(text.slice(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay, speed]);

  return <>{displayText}</>;
};

const Home = () => {
  const stats = [
    {
      value: "5+",
      label: "Shipped Systems & APIs",
      detail: "Buildora, Trimly, and production backends"
    },
    {
      value: "5",
      label: "Verified Certifications",
      detail: "ALX, CodeAlpha, Cyberiad Labs & OctoPrep"
    },
    {
      value: "2",
      label: "Engineering Internships",
      detail: "Backend & full-stack engineering roles"
    },
    {
      value: "25+",
      label: "Live API Endpoints",
      detail: "Documented & deployed across projects"
    }
  ];

  const projects = [
    {
      id: 1,
      title: "Buildora",
      slug: "buildora",
      tagline: "React, Django REST Framework, PostgreSQL",
      description: "A full-stack learning platform built with React, Django REST Framework, and PostgreSQL. Features JWT authentication, structured modules, and guided coding lessons.",
      image: "/Buildora.png",
      live_demo_url: "https://build-or-a.tech",
    },
    {
      id: 2,
      title: "Trimly",
      slug: "trimly",
      tagline: "React, Django, REST APIs",
      description: "A custom URL shortener and analytics application built with Django REST Framework and React, featuring fast redirection and QR code generation.",
      image: "/Trimly.jpg",
      live_demo_url: "https://trimly-ui.vercel.app",
    }
  ];

  const principles = [
    {
      title: "Auth is enforced at the API boundary.",
      description:
        "In Buildora and my Project Management Tool, protected routes, user sessions, and task actions run behind Django REST Framework and Simple JWT. Every request is verified on the server before queries ever reach PostgreSQL.",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Schemas designed for integrity first.",
      description:
        "I structure normalized relational models before writing view logic, using PostgreSQL (on Neon) and SQLite depending on scale. In Trimly, link records, click analytics, and redirection rules are modeled cleanly so queries stay fast and predictable.",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      title: "Systems modeled from first principles.",
      description:
        "Drawing from Chemical Engineering and process modeling in UniSim, I map inputs, constraints, and bottlenecks before writing code. Whether designing a REST contract or debugging a deployment pipeline, I trace how data moves through every step.",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: "Backend first, delivered end to end.",
      description:
        "Django and DRF APIs backed by PostgreSQL and documented with live Swagger/OpenAPI specs, paired with React and Vite frontends. Deployed across Render, Vercel, and Neon so builds hold up for real users—not just in local demos.",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3" />
        </svg>
      )
    }
  ];

  const renderTechStack = (techStack) => {
    if (!techStack) return null;
    let stackArray = typeof techStack === 'string' ? techStack.split(',') : techStack;
    return stackArray.map((tech, i) => (
      <span key={i} className="text-[10px] font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-[#1a1a1a] px-2 py-1 rounded-md whitespace-nowrap border border-gray-200 dark:border-gray-800">
        {tech.trim()}
      </span>
    ));
  };

  return (
    <div>
      <main className="max-w-7xl mx-auto px-6 md:px-8 pt-4 md:pt-12 pb-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            
            <div className="lg:col-span-7 text-left">
              <h1 className="text-[2.05rem] sm:text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-gray-900 dark:text-white mb-4 md:mb-5 leading-[1.08] min-h-[108px] md:min-h-[145px]">
                <TypewriterText text="Backend Software Engineer." delay={100} speed={50} /> <br/>
                <span className="text-blue-600 dark:text-blue-500 border-b-4 border-blue-600 dark:border-blue-500">
                  <TypewriterText text="I engineer reliable systems." delay={1400} speed={50} />
                </span>
              </h1>

              <p className="text-[15px] md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-3.5 md:mb-4 max-w-xl">
                I build backend systems that <strong className="text-gray-900 dark:text-white font-semibold">hold up under pressure</strong>. Applying first-principles thinking from Chemical Engineering, I own architecture from schema to deployment—shipping reliable APIs and infrastructure built to last.
              </p>

              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-4 md:mb-6">
                Python, Django, PostgreSQL, Docker, AI, and Automation
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm mb-5 md:mb-7">
                <span className="inline-flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Open to remote roles
                </span>
                <span className="text-gray-500 dark:text-gray-400">
                  UTC+1: full overlap with European hours
                </span>
              </div>

              <div className="flex flex-row flex-wrap gap-2.5 sm:gap-3">
                <Link 
                  to="/my-work" 
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 sm:px-7 py-2.5 sm:py-3 rounded-xl font-bold shadow-lg shadow-blue-900/20 hover:bg-blue-700 transition-all text-[13px] sm:text-sm whitespace-nowrap"
                >
                  View my work
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </Link>

                <Link
                  to="/resume"
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center justify-center gap-2 bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 px-4 sm:px-7 py-2.5 sm:py-3 rounded-xl font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all text-[13px] sm:text-sm whitespace-nowrap"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  Read my resume
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center lg:items-end mt-2 lg:mt-0">
              <style>{`
                @keyframes floating {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-12px); }
                }
              `}</style>

              {/* Portrait + Vertical Social Rail floating together */}
              <div className="flex flex-col sm:flex-row items-center gap-5 animate-[floating_4.5s_ease-in-out_infinite]">
                {/* Scalloped Portrait + Caption */}
                <div className="flex flex-col items-center">
                  <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-[320px] lg:h-[320px] group">
                    <svg
                      viewBox="0 0 200 200"
                      className="w-full h-full drop-shadow-xl dark:drop-shadow-[0_0_28px_rgba(59,130,246,0.22)] transition-transform duration-500 group-hover:scale-[1.02]"
                      role="img"
                      aria-label="Obasi-sam Otei portrait"
                    >
                      <defs>
                        <clipPath id="portrait-scallop">
                          <path d="M 68.2 23.3 A 40 40 0 0 1 131.8 23.3 A 40 40 0 0 1 176.7 68.2 A 40 40 0 0 1 176.7 131.8 A 40 40 0 0 1 131.8 176.7 A 40 40 0 0 1 68.2 176.7 A 40 40 0 0 1 23.3 131.8 A 40 40 0 0 1 23.3 68.2 A 40 40 0 0 1 68.2 23.3 Z" />
                        </clipPath>
                        <radialGradient id="scallop-glow" cx="50%" cy="38%" r="60%">
                          <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.85" />
                          <stop offset="100%" stopColor="#090d16" stopOpacity="1" />
                        </radialGradient>
                        <linearGradient id="scallop-border" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#60a5fa" />
                          <stop offset="50%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#2563eb" />
                        </linearGradient>
                        <linearGradient id="photo-vignette" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="62%" stopColor="#050a14" stopOpacity="0" />
                          <stop offset="100%" stopColor="#050a14" stopOpacity="0.45" />
                        </linearGradient>
                      </defs>

                      {/* Base backdrop (visible behind a transparent PNG cutout) */}
                      <path
                        d="M 68.2 23.3 A 40 40 0 0 1 131.8 23.3 A 40 40 0 0 1 176.7 68.2 A 40 40 0 0 1 176.7 131.8 A 40 40 0 0 1 131.8 176.7 A 40 40 0 0 1 68.2 176.7 A 40 40 0 0 1 23.3 131.8 A 40 40 0 0 1 23.3 68.2 A 40 40 0 0 1 68.2 23.3 Z"
                        className="fill-slate-100 dark:fill-[#090d16]"
                      />
                      <rect
                        width="200"
                        height="200"
                        fill="url(#scallop-glow)"
                        clipPath="url(#portrait-scallop)"
                        className="opacity-0 dark:opacity-100"
                      />

                      {/* Swap href to "/profile-cutout.png" once you add a transparent cutout */}
                      <image
                        href="/profile.jpg"
                        x="-15"
                        y="-10"
                        width="230"
                        height="230"
                        preserveAspectRatio="xMidYMid slice"
                        clipPath="url(#portrait-scallop)"
                      />

                      {/* Subtle bottom vignette inside the scallop */}
                      <rect
                        width="200"
                        height="200"
                        fill="url(#photo-vignette)"
                        clipPath="url(#portrait-scallop)"
                      />

                      {/* Crisp blue outline */}
                      <path
                        d="M 68.2 23.3 A 40 40 0 0 1 131.8 23.3 A 40 40 0 0 1 176.7 68.2 A 40 40 0 0 1 176.7 131.8 A 40 40 0 0 1 131.8 176.7 A 40 40 0 0 1 68.2 176.7 A 40 40 0 0 1 23.3 131.8 A 40 40 0 0 1 23.3 68.2 A 40 40 0 0 1 68.2 23.3 Z"
                        fill="none"
                        stroke="url(#scallop-border)"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm font-medium tracking-wide text-gray-500 dark:text-gray-400">
                    A Quiet Mind
                  </p>
                </div>

                {/* Vertical Social Rail */}
                <div className="flex flex-row sm:flex-col items-center gap-3 sm:mb-8">
                  <a
                    href="https://github.com/obasi-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </a>

                  <a
                    href="https://linkedin.com/in/obasisamotei"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>

                  <a
                    href="https://x.com/De_obason"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </main>

      {/* Stats Strip */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 mt-4 md:mt-8">
        <ScrollReveal delay={100}>
          <div className="border-t border-gray-200 dark:border-gray-800 pt-8 md:pt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 lg:gap-x-0 lg:divide-x lg:divide-gray-200 dark:lg:divide-gray-800">
            {stats.map((stat, index) => (
              <div key={index} className="lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <p className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-300 mt-1.5">
                  {stat.label}
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* How I Build */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 mt-14 md:mt-16 pt-16 md:pt-20 border-t border-gray-200 dark:border-gray-800">
        <ScrollReveal>
          <div className="mb-12 md:mb-14 max-w-xl">
            <span className="block text-blue-600 dark:text-blue-500 font-bold tracking-widest uppercase text-xs mb-3">
              HOW I BUILD
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-[2.6rem] font-black text-gray-900 dark:text-white tracking-tight leading-[1.12]">
              Four principles behind everything I ship.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-12">
          {principles.map((item, index) => (
            <ScrollReveal
              key={item.title}
              delay={index * 80}
              className="border-t border-gray-200 dark:border-gray-800 pt-7"
            >
              <div className="flex items-start gap-3.5">
                <div className="shrink-0 mt-1 text-blue-600 dark:text-blue-500">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white tracking-tight mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Interactive Tabbed Tech Stack */}
      <ScrollReveal>
        <TechStack />
      </ScrollReveal>

      {/* Live GitHub Contribution Heatmap */}
      <ScrollReveal>
        <GitHubActivity />
      </ScrollReveal>

      {/* Featured Projects Section */}
      <section id="projects-grid" className="max-w-7xl mx-auto px-6 md:px-8 mt-20 md:mt-24 border-t border-gray-200 dark:border-gray-800 pt-16 md:pt-20 pb-20">
        <ScrollReveal>
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight">Featured Work</h2>
              <p className="text-gray-500 mt-2 text-sm md:text-base">Architecture built to stay up, not just to demo.</p>
            </div>
            <Link to="/my-work" onClick={() => window.scrollTo(0, 0)} className="text-blue-600 hover:text-blue-700 font-bold flex items-center gap-2 group transition-colors">
              View all projects
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 100} className="h-full">
              <Link 
                to={`/my-work/${project.slug}`}
                onClick={() => window.scrollTo(0, 0)}
                className="h-full group bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 flex flex-col shadow-sm dark:shadow-none"
              >
                <div className="h-48 bg-gray-100 dark:bg-[#1a1a1a] p-6 relative flex flex-col justify-between overflow-hidden border-b border-gray-200 dark:border-gray-800">
                  <div className="flex justify-between items-start z-10 relative">
                    <span className="bg-gray-900 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                      {project.live_demo_url ? 'Live' : 'Backend Repo'}
                    </span>
                  </div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" 
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=Preview+Coming+Soon' }}
                  />
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors">
                      {project.title}
                    </h3>
                    <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  
                  <p className="text-[11px] text-gray-500 font-medium mb-4">
                    Backend Software Engineer • {new Date().getFullYear()}
                  </p>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6 line-clamp-3 flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {renderTechStack(project.tagline)}
                  </div>

                  <span className="mt-auto text-xs font-medium text-blue-600 dark:text-blue-500 flex items-center gap-1">
                    Read Case Study &rarr;
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;