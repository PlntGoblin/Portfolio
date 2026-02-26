'use client';

import { useState, useEffect, useRef, RefObject } from 'react';

interface ProjectTab {
  [key: string]: string;
}

interface Project {
  id: number;
  title: string;
  subtitle: string;
  youtubeId: string;
  github: string;
  tabs: ProjectTab;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Arcane Ledger',
    subtitle: 'D&D 5e Digital Character Sheet',
    youtubeId: 'dQw4w9WgXcQ',
    github: 'https://github.com/PlntGoblin/DnDcharacter-forge',
    tabs: {
      Overview:
        'A fully-featured, browser-based character sheet for Dungeons & Dragons 5th Edition. Supports 12 classes and 10 races with automatic ability score bonuses, skill proficiencies, feat progression, real-time modifier calculations, spell slot tracking, survival conditions, and an immersive atmosphere system with animated particle effects.',
      'Tech Stack':
        'Next.js 16 (Turbopack) \u00b7 React 19 \u00b7 TypeScript 5 \u00b7 Tailwind CSS 4 \u00b7 Vitest (43 unit tests) \u00b7 ESLint + Prettier \u00b7 localStorage persistence',
      Challenges:
        'The 3,000+ line main component required extracting 11 pure calculation functions into a tested utility layer without breaking any existing behavior. Implemented D&D 5e armor class rules with light/medium/heavy armor dexterity caps, spell DC calculations across all casting classes, and a slot-based encumbrance system scaled by creature size.',
    },
  },
  {
    id: 2,
    title: 'Project Two',
    subtitle: 'Coming Soon',
    youtubeId: 'dQw4w9WgXcQ',
    github: 'https://github.com/PlntGoblin',
    tabs: {
      Overview: 'Details coming soon.',
      'Tech Stack': 'TBD',
      Challenges: 'TBD',
    },
  },
  {
    id: 3,
    title: 'Project Three',
    subtitle: 'Coming Soon',
    youtubeId: 'dQw4w9WgXcQ',
    github: 'https://github.com/PlntGoblin',
    tabs: {
      Overview: 'Details coming soon.',
      'Tech Stack': 'TBD',
      Challenges: 'TBD',
    },
  },
];

const NAV_LINKS = ['Projects', 'About', 'Contact'];

// --- Animated Background ---
function GridBackground() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-30%',
          left: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'floatOrb1 20s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-20%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'floatOrb2 25s ease-in-out infinite',
        }}
      />
    </div>
  );
}

// --- Scroll-triggered animation hook ---
function useInView(threshold = 0.15): [RefObject<HTMLElement | null>, boolean] {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// --- Project Card ---
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [ref, visible] = useInView(0.1);
  const tabKeys = Object.keys(project.tabs);

  return (
    <div
      ref={ref as RefObject<HTMLDivElement>}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(60px)',
        transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s`,
        marginBottom: '80px',
      }}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '20px',
          overflow: 'hidden',
          backdropFilter: 'blur(20px)',
          transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)';
          e.currentTarget.style.boxShadow = '0 0 60px rgba(99,102,241,0.08), 0 20px 60px rgba(0,0,0,0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {/* Project number + title bar */}
        <div
          style={{
            padding: '28px 36px 20px',
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px' }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '13px',
                color: 'rgba(99,102,241,0.7)',
                letterSpacing: '0.05em',
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#f0f0f5',
                  margin: 0,
                  letterSpacing: '-0.02em',
                }}
              >
                {project.title}
              </h3>
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.35)',
                  margin: '4px 0 0',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {project.subtitle}
              </p>
            </div>
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 18px',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)',
              color: 'rgba(255,255,255,0.6)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '12px',
              textDecoration: 'none',
              letterSpacing: '0.03em',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)';
              e.currentTarget.style.color = '#c4b5fd';
              e.currentTarget.style.background = 'rgba(99,102,241,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            View Source
          </a>
        </div>

        {/* YouTube Video Embed */}
        <div style={{ padding: '0 36px' }}>
          <div
            style={{
              position: 'relative',
              paddingBottom: '56.25%',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.06)',
              background: '#0a0a0f',
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0&modestbranding=1&color=white`}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 'none',
              }}
            />
          </div>
        </div>

        {/* Tabbed Bio Section */}
        <div style={{ padding: '24px 36px 32px' }}>
          <div
            style={{
              display: 'flex',
              gap: '4px',
              marginBottom: '20px',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '12px',
              padding: '4px',
              width: 'fit-content',
            }}
          >
            {tabKeys.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '8px 20px',
                  borderRadius: '9px',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '12px',
                  letterSpacing: '0.04em',
                  transition: 'all 0.3s ease',
                  background:
                    activeTab === tab
                      ? 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(139,92,246,0.2))'
                      : 'transparent',
                  color: activeTab === tab ? '#e0e0ff' : 'rgba(255,255,255,0.35)',
                  boxShadow: activeTab === tab ? '0 2px 12px rgba(99,102,241,0.15)' : 'none',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div
            key={activeTab}
            style={{
              animation: 'fadeIn 0.4s ease',
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '14.5px',
              lineHeight: '1.75',
              color: 'rgba(255,255,255,0.55)',
              maxWidth: '680px',
            }}
          >
            {project.tabs[activeTab]}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Main Portfolio ---
export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [heroRef, heroVisible] = useInView(0.1);
  const [aboutRef, aboutVisible] = useInView(0.15);
  const [contactRef, contactVisible] = useInView(0.15);

  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#08080d',
        color: '#f0f0f5',
        overflowX: 'hidden',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@300;400;500&display=swap');

        @keyframes floatOrb1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(100px, 80px) scale(1.1); }
          66% { transform: translate(-50px, 120px) scale(0.95); }
        }
        @keyframes floatOrb2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-80px, -60px) scale(1.05); }
          66% { transform: translate(60px, -100px) scale(0.9); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes revealLine {
          from { width: 0; }
          to { width: 80px; }
        }
        @keyframes typeIn {
          from { opacity: 0; letter-spacing: 0.3em; }
          to { opacity: 1; letter-spacing: 0.12em; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(99,102,241,0.2); }
          50% { box-shadow: 0 0 40px rgba(99,102,241,0.35); }
        }

        ::selection {
          background: rgba(99,102,241,0.35);
          color: #fff;
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.3); border-radius: 3px; }
      `}</style>

      <GridBackground />

      {/* Navbar */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '20px 48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          animation: 'slideDown 0.8s ease',
          background: scrollY > 80 ? 'rgba(8,8,13,0.85)' : 'transparent',
          backdropFilter: scrollY > 80 ? 'blur(20px)' : 'none',
          borderBottom: scrollY > 80 ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
          transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-bottom 0.4s ease',
        }}
      >
        <a
          href="#"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: '20px',
            fontWeight: 800,
            color: '#f0f0f5',
            textDecoration: 'none',
            letterSpacing: '-0.03em',
          }}
        >
          PG<span style={{ color: 'rgba(99,102,241,0.8)' }}>.</span>
        </a>
        <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                color: 'rgba(255,255,255,0.45)',
                textDecoration: 'none',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#c4b5fd')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}
            >
              {link}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        ref={heroRef as RefObject<HTMLElement>}
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '120px 24px 80px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13px',
              color: 'rgba(99,102,241,0.7)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '24px',
              animation: heroVisible ? 'typeIn 1s ease forwards' : 'none',
            }}
          >
            Software Developer
          </p>
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(48px, 8vw, 96px)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              margin: '0 0 20px',
              background: 'linear-gradient(135deg, #f0f0f5 0%, rgba(255,255,255,0.65) 50%, #c4b5fd 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Plant
            <br />
            Goblin
          </h1>

          <div
            style={{
              width: '80px',
              height: '2px',
              background: 'linear-gradient(90deg, rgba(99,102,241,0.8), rgba(236,72,153,0.6))',
              margin: '28px auto',
              animation: heroVisible ? 'revealLine 1s ease 0.5s both' : 'none',
              borderRadius: '2px',
            }}
          />

          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '17px',
              color: 'rgba(255,255,255,0.4)',
              maxWidth: '480px',
              margin: '0 auto 40px',
              lineHeight: 1.7,
              fontWeight: 300,
            }}
          >
            Building performant, elegant applications
            <br />
            with modern technologies.
          </p>

          <a
            href="#projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 32px',
              borderRadius: '14px',
              border: '1px solid rgba(99,102,241,0.35)',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08))',
              color: '#c4b5fd',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13px',
              textDecoration: 'none',
              letterSpacing: '0.05em',
              transition: 'all 0.4s ease',
              cursor: 'pointer',
              animation: 'pulseGlow 3s ease-in-out infinite',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background =
                'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(139,92,246,0.18))';
              e.currentTarget.style.borderColor = 'rgba(99,102,241,0.6)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background =
                'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08))';
              e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            View My Work
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </a>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            opacity: scrollY > 100 ? 0 : 0.3,
            transition: 'opacity 0.5s ease',
          }}
        >
          <div
            style={{
              width: '1px',
              height: '48px',
              background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)',
            }}
          />
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        style={{
          maxWidth: '860px',
          margin: '0 auto',
          padding: '40px 24px 80px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ marginBottom: '64px' }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '12px',
              color: 'rgba(99,102,241,0.6)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            Selected Work
          </p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 700,
              color: '#f0f0f5',
              letterSpacing: '-0.03em',
            }}
          >
            Projects
          </h2>
        </div>

        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </section>

      {/* About Section */}
      <section
        id="about"
        ref={aboutRef as RefObject<HTMLElement>}
        style={{
          maxWidth: '860px',
          margin: '0 auto',
          padding: '80px 24px',
          position: 'relative',
          zIndex: 1,
          opacity: aboutVisible ? 1 : 0,
          transform: aboutVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '60px',
            alignItems: 'start',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                color: 'rgba(99,102,241,0.6)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}
            >
              About
            </p>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: '36px',
                fontWeight: 700,
                color: '#f0f0f5',
                letterSpacing: '-0.03em',
                marginBottom: '24px',
              }}
            >
              A bit about me
            </h2>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '15px',
                lineHeight: 1.8,
                color: 'rgba(255,255,255,0.45)',
                fontWeight: 300,
              }}
            >
              I&apos;m a software developer passionate about building products that are both technically sound and
              beautifully designed. I focus on creating full-stack applications with clean architecture and exceptional
              user experiences. Currently open to new opportunities.
            </p>
          </div>
          <div
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '16px',
              padding: '32px',
            }}
          >
            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                color: 'rgba(99,102,241,0.5)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}
            >
              Core Technologies
            </p>
            {[
              'JavaScript / TypeScript',
              'React / Next.js',
              'Node.js / Express',
              'Python / FastAPI',
              'PostgreSQL / MongoDB',
              'Docker / AWS',
            ].map((tech) => (
              <div
                key={tech}
                style={{
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.5)',
                  fontWeight: 400,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        ref={contactRef as RefObject<HTMLElement>}
        style={{
          maxWidth: '860px',
          margin: '0 auto',
          padding: '80px 24px 120px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
          opacity: contactVisible ? 1 : 0,
          transform: contactVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: 'rgba(99,102,241,0.6)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}
        >
          Get In Touch
        </p>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 700,
            color: '#f0f0f5',
            letterSpacing: '-0.03em',
            marginBottom: '20px',
          }}
        >
          Let&apos;s build something
        </h2>
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '16px',
            color: 'rgba(255,255,255,0.4)',
            maxWidth: '400px',
            margin: '0 auto 36px',
            lineHeight: 1.7,
            fontWeight: 300,
          }}
        >
          Open to opportunities and collaborations.
          <br />
          Feel free to reach out.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="mailto:your@email.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              borderRadius: '14px',
              border: '1px solid rgba(99,102,241,0.35)',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))',
              color: '#c4b5fd',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13px',
              textDecoration: 'none',
              letterSpacing: '0.03em',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.borderColor = 'rgba(99,102,241,0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)';
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            Email Me
          </a>
          <a
            href="https://github.com/PlntGoblin"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              borderRadius: '14px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)',
              color: 'rgba(255,255,255,0.6)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13px',
              textDecoration: 'none',
              letterSpacing: '0.03em',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              borderRadius: '14px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)',
              color: 'rgba(255,255,255,0.6)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13px',
              textDecoration: 'none',
              letterSpacing: '0.03em',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid rgba(255,255,255,0.04)',
          padding: '32px 48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            color: 'rgba(255,255,255,0.2)',
            letterSpacing: '0.05em',
          }}
        >
          &copy; 2026 PlntGoblin
        </span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            color: 'rgba(255,255,255,0.15)',
            letterSpacing: '0.05em',
          }}
        >
          Built with Next.js
        </span>
      </footer>
    </div>
  );
}
