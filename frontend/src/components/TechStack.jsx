import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const STACK_CATEGORIES = [
  {
    name: 'Backend',
    tools: [
      {
        name: 'Python',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
        abbr: 'Py'
      },
      {
        name: 'Django',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg',
        abbr: 'dj'
      },
      {
        name: 'Django REST Framework',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/djangorest/djangorest-original.svg',
        abbr: 'DRF'
      },
      {
        name: 'GraphQL',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg',
        abbr: 'GQL'
      },
      {
        name: 'JWT Auth',
        icon: 'https://cdn.simpleicons.org/jsonwebtokens/000000',
        abbr: 'JWT'
      },
      {
        name: 'WebSockets',
        abbr: 'WS',
        accent: 'text-blue-600'
      }
    ]
  },
  {
    name: 'Data & Systems',
    tools: [
      {
        name: 'PostgreSQL',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
        abbr: 'PG'
      },
      {
        name: 'MySQL',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
        abbr: 'SQL'
      },
      {
        name: 'SQLite',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg',
        abbr: 'SQ3'
      },
      {
        name: 'Neon',
        abbr: 'Neon',
        accent: 'text-emerald-600'
      },
      {
        name: 'UniSim',
        abbr: 'USim',
        accent: 'text-indigo-600'
      }
    ]
  },
  {
    name: 'Async & APIs',
    tools: [
      {
        name: 'Celery',
        icon: 'https://cdn.simpleicons.org/celery/37814A',
        abbr: 'Cel'
      },
      {
        name: 'RabbitMQ',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rabbitmq/rabbitmq-original.svg',
        abbr: 'RMQ'
      },
      {
        name: 'REST APIs',
        abbr: 'REST',
        accent: 'text-gray-900'
      },
      {
        name: 'Postman',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
        abbr: 'PM'
      },
      {
        name: 'Swagger / OpenAPI',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg',
        abbr: 'API'
      }
    ]
  },
  {
    name: 'Frontend',
    tools: [
      {
        name: 'React',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
        abbr: 'Re'
      },
      {
        name: 'Vite',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg',
        abbr: 'Vite'
      },
      {
        name: 'Tailwind CSS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
        abbr: 'TW'
      },
      {
        name: 'JavaScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
        abbr: 'JS'
      },
      {
        name: 'HTML5',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
        abbr: 'HTML'
      },
      {
        name: 'CSS3',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
        abbr: 'CSS'
      }
    ]
  },
  {
    name: 'Ops & Cloud',
    tools: [
      {
        name: 'Docker',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
        abbr: 'Doc'
      },
      {
        name: 'Kubernetes',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-original.svg',
        abbr: 'K8s'
      },
      {
        name: 'Git',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
        abbr: 'Git'
      },
      {
        name: 'Render',
        icon: 'https://cdn.simpleicons.org/render/000000',
        abbr: 'Rnd'
      },
      {
        name: 'Vercel',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg',
        abbr: 'Vcl'
      },
      {
        name: 'Linux / Bash',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg',
        abbr: 'Sh'
      }
    ]
  },
  {
    name: 'AI & Automation',
    tools: [
      {
        name: 'Gemini API',
        icon: 'https://cdn.simpleicons.org/googlegemini/4285F4',
        abbr: 'Gem'
      },
      {
        name: 'LLM Systems',
        abbr: 'LLM',
        accent: 'text-blue-600'
      },
      {
        name: 'Prompt Engineering',
        abbr: 'PE',
        accent: 'text-violet-600'
      },
      {
        name: 'Workflow Automation',
        abbr: 'Auto',
        accent: 'text-gray-900'
      }
    ]
  }
];

export const ToolTile = ({ tool }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3 w-20 sm:w-24 group">
      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-gray-200 dark:border-transparent shadow-sm flex items-center justify-center p-3 transition-transform duration-200 group-hover:-translate-y-1">
        {tool.icon && !imgFailed ? (
          <img
            src={tool.icon}
            alt={tool.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain"
          />
        ) : (
          <span className={`text-sm font-black tracking-tight ${tool.accent || 'text-gray-900'}`}>
            {tool.abbr}
          </span>
        )}
      </div>
      <span className="text-xs sm:text-[13px] font-medium text-gray-700 dark:text-gray-300 text-center leading-snug">
        {tool.name}
      </span>
    </div>
  );
};

const TechStack = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalTools = STACK_CATEGORIES.reduce((sum, cat) => sum + cat.tools.length, 0);

  useEffect(() => {
    if (isPaused) return;

    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev === STACK_CATEGORIES.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearTimeout(timer);
  }, [activeIndex, isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? STACK_CATEGORIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === STACK_CATEGORIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8 mt-20 md:mt-24 pt-16 md:pt-20 border-t border-gray-200 dark:border-gray-800">
      {/* Header */}
      <div className="mb-10">
        <span className="block text-blue-600 dark:text-blue-500 font-bold tracking-widest uppercase text-xs mb-3">
          TECH STACK
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-3">
          The tools I ship with
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base max-w-2xl">
          {totalTools} tools across {STACK_CATEGORIES.length} areas, all used across my shipped work. The full list is on my{' '}
          <Link
            to="/resume"
            onClick={() => window.scrollTo(0, 0)}
            className="text-gray-900 dark:text-white underline underline-offset-4 decoration-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            resume
          </Link>
          .
        </p>
      </div>

      {/* Interactive Carousel Wrapper (pauses auto-switch while hovering) */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Category Tabs + Arrows */}
        <div className="flex items-end justify-between gap-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-6 overflow-x-auto overflow-y-hidden no-scrollbar -mb-px">
            {STACK_CATEGORIES.map((category, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={category.name}
                  onClick={() => setActiveIndex(index)}
                  className={`whitespace-nowrap shrink-0 text-sm font-semibold pb-3.5 border-b-2 transition-all duration-300 ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400'
                      : 'text-gray-500 dark:text-gray-400 border-transparent hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 shrink-0 pb-2">
            <button
              onClick={handlePrev}
              aria-label="Previous stack category"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#161b22] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              aria-label="Next stack category"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#161b22] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Smooth Sliding Track */}
        <div className="overflow-hidden py-10">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {STACK_CATEGORIES.map((category, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={category.name}
                  aria-hidden={!isActive}
                  className={`w-full shrink-0 flex flex-wrap items-start content-start gap-7 sm:gap-10 px-0.5 transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  {category.tools.map((tool) => (
                    <ToolTile key={tool.name} tool={tool} />
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {STACK_CATEGORIES.map((category, index) => (
            <button
              key={category.name}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${category.name}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === activeIndex
                  ? 'w-6 bg-blue-600 dark:bg-blue-500'
                  : 'w-1.5 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;