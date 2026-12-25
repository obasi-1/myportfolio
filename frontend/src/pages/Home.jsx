import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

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
    <div className="animate-[fadeIn_0.5s_ease-in-out]">
      <main className="max-w-7xl mx-auto px-6 md:px-8 pt-6 md:pt-12 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-center">
          
          <div className="lg:col-span-7 text-left">
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-gray-900 dark:text-white mb-5 leading-[1.08] min-h-[115px] md:min-h-[145px]">
              <TypewriterText text="Backend Software Engineer." delay={100} speed={50} /> <br/>
              <span className="text-blue-600 dark:text-blue-500 border-b-4 border-blue-600 dark:border-blue-500">
                <TypewriterText text="I engineer reliable systems." delay={1400} speed={50} />
              </span>
            </h1>

            <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-4 max-w-xl">
              I build backend systems that <strong className="text-gray-900 dark:text-white font-semibold">hold up under pressure</strong>. Applying first-principles thinking from Chemical Engineering, I own architecture from schema to deployment—shipping reliable APIs and infrastructure built to last.
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-6">
              Python, Django, PostgreSQL, Docker, AI, and Automation
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm mb-7">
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

            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <Link 
                to="/my-work" 
                onClick={() => window.scrollTo(0, 0)}
                className="flex items-center justify-center gap-2 bg-blue-600 text-white px-7 py-3 rounded-xl font-bold shadow-lg shadow-blue-900/20 hover:bg-blue-700 transition-all w-full sm:w-auto text-sm"
              >
                View my work
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>

              <Link to="/resume" onClick={() => window.scrollTo(0, 0)} className="flex items-center justify-center gap-2 bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 px-7 py-3 rounded-xl font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all w-full sm:w-auto text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Read my resume
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center lg:items-end mt-6 lg:mt-0">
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
                    className="w-full h-full drop-shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                    role="img"
                    aria-label="Obasi-sam Otei portrait"
                  >
                    <defs>
                      <clipPath id="portrait-scallop">
                        <path d="M 68.2 23.3 A 40 40 0 0 1 131.8 23.3 A 40 40 0 0 1 176.7 68.2 A 40 40 0 0 1 176.7 131.8 A 40 40 0 0 1 131.8 176.7 A 40 40 0 0 1 68.2 176.7 A 40 40 0 0 1 23.3 131.8 A 40 40 0 0 1 23.3 68.2 A 40 40 0 0 1 68.2 23.3 Z" />
                      </clipPath>
                      <linearGradient id="scallop-border" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#9ca3af" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#4b5563" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.5" />
                      </linearGradient>
                      <linearGradient id="photo-vignette" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="60%" stopColor="#000000" stopOpacity="0" />
                        <stop offset="100%" stopColor="#000000" stopOpacity="0.35" />
                      </linearGradient>
                    </defs>

                    <path
                      d="M 68.2 23.3 A 40 40 0 0 1 131.8 23.3 A 40 40 0 0 1 176.7 68.2 A 40 40 0 0 1 176.7 131.8 A 40 40 0 0 1 131.8 176.7 A 40 40 0 0 1 68.2 176.7 A 40 40 0 0 1 23.3 131.8 A 40 40 0 0 1 23.3 68.2 A 40 40 0 0 1 68.2 23.3 Z"
                      className="fill-gray-200 dark:fill-[#111827]"
                    />

                    <image
                      href="/profile.jpg"
                      width="200"
                      height="200"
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

                    {/* Thin gradient outline */}
                    <path
                      d="M 68.2 23.3 A 40 40 0 0 1 131.8 23.3 A 40 40 0 0 1 176.7 68.2 A 40 40 0 0 1 176.7 131.8 A 40 40 0 0 1 131.8 176.7 A 40 40 0 0 1 68.2 176.7 A 40 40 0 0 1 23.3 131.8 A 40 40 0 0 1 23.3 68.2 A 40 40 0 0 1 68.2 23.3 Z"
                      fill="none"
                      stroke="url(#scallop-border)"
                      strokeWidth="2"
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
      </main>

      {/* Stats Strip */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 mt-4 md:mt-8">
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
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-8 mt-20 md:mt-24 pt-16 md:pt-20 border-t border-gray-200 dark:border-gray-800">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-blue-600 dark:text-blue-500 font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-2 mb-4">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            EXPERTISE
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-4">What I Do</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
            I engineer the server-side logic that powers modern applications. From complex relational databases to seamless API integrations, I build the invisible infrastructure that makes software reliable.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl">
            <div className="w-10 h-10 border border-gray-300 dark:border-gray-700 rounded-lg flex items-center justify-center mb-6">
              <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Backend Architecture</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Designing scalable backend systems using Python and Django. Handling complex data relationships, user authentication, and core application logic.</p>
          </div>
          
          <div className="bg-gray-50 dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl">
            <div className="w-10 h-10 border border-gray-300 dark:border-gray-700 rounded-lg flex items-center justify-center mb-6">
              <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">API Engineering</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Building robust RESTful APIs using Django REST Framework. Ensuring secure, seamless data flow between databases, frontends, and third-party services.</p>
          </div>

          <div className="bg-gray-50 dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl">
            <div className="w-10 h-10 border border-gray-300 dark:border-gray-700 rounded-lg flex items-center justify-center mb-6">
              <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" /></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Database Design</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Structuring normalized relational schemas in PostgreSQL and SQLite. Optimizing queries and ensuring long-term data integrity for production applications.</p>
          </div>

          <div className="bg-gray-50 dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl">
            <div className="w-10 h-10 border border-gray-300 dark:border-gray-700 rounded-lg flex items-center justify-center mb-6">
              <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Process Modeling</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Applying chemical engineering principles to digital systems. Utilizing UniSim for process modeling, bridging quantitative analysis with software architecture.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-8 mt-20 pt-16 border-t border-gray-800">
        <div className="text-center mb-12">
          <span className="text-blue-600 dark:text-blue-500 font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-2 mb-4">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
            TOOLKIT
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-12">Technologies I Work With</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl">
            <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-6 flex items-center gap-3">
              <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4" /></svg>
              Backend Core
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Python</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Django</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Django REST Framework</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">REST APIs</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">LLM Integration</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">WebSockets</span>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl">
            <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-6 flex items-center gap-3">
              <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>
              Data & Systems
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">PostgreSQL</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">SQLite</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Relational Schemas</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">UniSim</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Process Simulation</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Quantitative Analysis</span>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl">
            <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-6 flex items-center gap-3">
              <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
              DevOps & Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Docker</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Git & GitHub</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Render</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Vercel</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Postman</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">Linux / Bash</span>
              <span className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm dark:shadow-none">React (Frontend)</span>
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 3: Featured Projects Section (Uniform Grid Layout) */}
      <section id="projects-grid" className="max-w-7xl mx-auto px-6 md:px-8 mt-20 md:mt-24 border-t border-gray-200 dark:border-gray-800 pt-16 md:pt-20 pb-20">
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
        
        {/* Reverted to the standard 3-column grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link 
              key={project.id} 
              to={`/my-work/${project.slug}`}
              onClick={() => window.scrollTo(0, 0)}
              className="group bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 flex flex-col shadow-sm dark:shadow-none"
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
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;