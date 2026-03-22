import React, { useState, useMemo } from 'react';
import { Menu, X, Moon, Sun, Mail, Phone, Github, Linkedin, ExternalLink, ChevronRight } from 'lucide-react';

export default function Portfolio() {
  const [isDark, setIsDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const theme = useMemo(() => ({
    dark: {
      bg: {
        primary: '#0a0e1a',
        secondary: '#12162b',
        tertiary: '#1a1f38',
        hover: '#242d47',
      },
      text: {
        primary: '#ffffff',
        secondary: '#a8b5cc',
        tertiary: '#6b7494',
      },
      border: '#2a3350',
      accent: '#2563eb',
      accentAlt: '#0f766e',
    },
    light: {
      bg: {
        primary: '#ffffff',
        secondary: '#f8fafc',
        tertiary: '#f1f5f9',
        hover: '#e2e8f0',
      },
      text: {
        primary: '#0f172a',
        secondary: '#475569',
        tertiary: '#64748b',
      },
      border: '#cbd5e1',
      accent: '#2563eb',
      accentAlt: '#0f766e',
    },
  }), []);

  const colors = isDark ? theme.dark : theme.light;

  const projects = [
    {
      title: 'Distributed Task Queue',
      description: 'High-performance task queue handling millions of jobs per day with sub-second latency.',
      tech: ['Go', 'Redis', 'Docker', 'gRPC'],
      links: [
        { label: 'View Project', href: '#' },
        { label: 'GitHub', href: '#' },
      ],
    },
    {
      title: 'Microservices Platform',
      description: 'Complete microservices architecture with service mesh and observability. Reduced latency by 40%.',
      tech: ['Node.js', 'Kubernetes', 'Prometheus', 'PostgreSQL'],
      links: [
        { label: 'View Project', href: '#' },
        { label: 'GitHub', href: '#' },
      ],
    },
    {
      title: 'Real-time Data Pipeline',
      description: 'Streaming pipeline processing 100K+ events per second with sub-millisecond latency.',
      tech: ['Kafka', 'Python', 'Spark', 'AWS'],
      links: [
        { label: 'View Project', href: '#' },
        { label: 'GitHub', href: '#' },
      ],
    },
    {
      title: 'API Gateway & Auth System',
      description: 'Enterprise API gateway with OAuth2, JWT, RBAC handling auth for 50+ services.',
      tech: ['Go', 'PostgreSQL', 'Redis', 'gRPC'],
      links: [
        { label: 'View Project', href: '#' },
        { label: 'GitHub', href: '#' },
      ],
    },
    {
      title: 'Database Optimization Suite',
      description: 'Automated query optimization and index management improving performance by 60%.',
      tech: ['Python', 'SQL', 'GraphQL', 'React'],
      links: [
        { label: 'View Project', href: '#' },
        { label: 'GitHub', href: '#' },
      ],
    },
    {
      title: 'Container Orchestration CLI',
      description: 'Open-source CLI for managing containerized applications across cloud providers.',
      tech: ['Rust', 'Docker', 'Kubernetes', 'CLI'],
      links: [
        { label: 'View Project', href: '#' },
        { label: 'GitHub', href: '#' },
      ],
    },
  ];

  const blogs = [
    {
      date: 'March 20, 2026',
      title: 'Building Scalable APIs with Go',
      excerpt: 'Deep dive into designing high-performance REST APIs with best practices for concurrent requests.',
    },
    {
      date: 'March 15, 2026',
      title: 'Microservices Pitfalls & Solutions',
      excerpt: 'Common mistakes migrating to microservices and how to avoid them with distributed tracing.',
    },
    {
      date: 'March 10, 2026',
      title: 'Database Indexing Strategies',
      excerpt: 'Comprehensive guide to indexing, query optimization, and avoiding performance bottlenecks.',
    },
    {
      date: 'March 5, 2026',
      title: 'Kafka in Production: Lessons Learned',
      excerpt: 'Best practices for running Kafka at scale with retention policies and disaster recovery.',
    },
    {
      date: 'February 28, 2026',
      title: 'Zero-Downtime Deployments',
      excerpt: 'Implementing blue-green and canary deployments for production systems safely.',
    },
    {
      date: 'February 20, 2026',
      title: 'Observability Beyond Logging',
      excerpt: 'Building effective observability with metrics, traces, and logs using modern tools.',
    },
  ];

  const contacts = [
    {
      icon: Mail,
      label: 'Email',
      value: 'peprahee.417@gmail.com',
      href: 'mailto:peprahee.417@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+233 59 722 3625',
      href: 'tel:+233597223625',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/yourprofile',
      href: 'https://linkedin.com',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'https://github.com/emmanuel-mensah',
      href: 'https://github.com/emmanuel-mensah',
    },
  ];

  return (
    <div style={{ backgroundColor: colors.bg.primary, color: colors.text.primary }}>
      {/* Navigation */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          width: '100%',
          zIndex: 1000,
          backgroundColor: isDark ? 'rgba(10, 14, 26, 0.8)' : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(10px)',
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <nav
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '1.5rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              fontFamily: "'JetBrains Mono', monospace",
              color: colors.accent,
              letterSpacing: '-0.5px',
            }}
          >
            &lt;Backend /&gt;
          </div>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }}>
              {['Projects', 'Blog', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  style={{
                    color: colors.text.secondary,
                    textDecoration: 'none',
                    fontWeight: 600,
                    transition: 'color 0.3s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = colors.accent)}
                  onMouseLeave={(e) => (e.target.style.color = colors.text.secondary)}
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              style={{
                background: 'none',
                border: 'none',
                color: colors.text.secondary,
                cursor: 'pointer',
                padding: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = colors.accent)}
              onMouseLeave={(e) => (e.currentTarget.style.color = colors.text.secondary)}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: colors.text.primary,
              cursor: 'pointer',
              display: 'none',
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        style={{
          marginTop: '80px',
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
        }}
      >
        <div style={{ maxWidth: '900px', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-block',
              padding: '0.5rem 1rem',
              backgroundColor: colors.bg.tertiary,
              border: `1px solid ${colors.accent}`,
              borderRadius: '50px',
              fontSize: '0.85rem',
              marginBottom: '2rem',
              color: colors.accent,
              fontWeight: 600,
              animation: 'fadeIn 0.6s ease-out',
            }}
          >
            🚀 Backend Engineer
          </div>

          <div
            style={{
              fontSize: '1.2rem',
              fontWeight: 600,
              color: colors.accent,
              marginBottom: '1.5rem',
              animation: 'fadeIn 0.8s ease-out 0.1s both',
              letterSpacing: '0.5px',
            }}
          >
            Emmanuel Peprah Mensah
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
              fontWeight: 700,
              marginBottom: '1rem',
              lineHeight: 1.2,
              fontFamily: "'Sora', sans-serif",
              letterSpacing: '-0.02em',
              animation: 'fadeIn 0.8s ease-out 0.2s both',
            }}
          >
            Building{' '}
            <span style={{ color: colors.accent, fontWeight: 700 }}>
              scalable systems
            </span>
            <br />
            that power the web
          </h1>

          <p
            style={{
              fontSize: '1.2rem',
              color: colors.text.secondary,
              marginBottom: '2rem',
              maxWidth: '600px',
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: 1.6,
              animation: 'fadeIn 0.8s ease-out 0.4s both',
            }}
          >
            Specializing in API design, microservices, and cloud infrastructure. Let's create something
            exceptional.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '2rem',
              animation: 'fadeIn 0.8s ease-out 0.5s both',
            }}
          >
            {['Java', 'Spring Boot', 'Dart', 'Flutter'].map((skill, idx) => (
              <span
                key={idx}
                style={{
                  backgroundColor: colors.bg.tertiary,
                  color: colors.accent,
                  padding: '0.6rem 1.2rem',
                  borderRadius: '6px',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  border: `1px solid ${colors.accent}`,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {skill}
              </span>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              animation: 'fadeIn 0.8s ease-out 0.6s both',
            }}
          >
            <a
              href="#projects"
              style={{
                padding: '1rem 2rem',
                backgroundColor: colors.accent,
                color: colors.bg.primary,
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                transition: 'all 0.3s ease',
                border: 'none',
                cursor: 'pointer',
                boxShadow: `0 4px 12px rgba(37, 99, 235, 0.25)`,
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = `0 8px 20px rgba(37, 99, 235, 0.35)`;
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = `0 4px 12px rgba(37, 99, 235, 0.25)`;
              }}
            >
              View My Work
            </a>

            <a
              href="#contact"
              style={{
                padding: '1rem 2rem',
                backgroundColor: 'transparent',
                color: colors.accent,
                border: `2px solid ${colors.accent}`,
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = colors.accent;
                e.target.style.color = colors.bg.primary;
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = colors.accent;
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Get in Touch
            </a>
          </div>
        </div>

        <style>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        style={{
          maxWidth: '1200px',
          margin: '6rem auto',
          padding: '0 2rem',
        }}
      >
        <h2
          style={{
            fontSize: '2.5rem',
            fontWeight: 700,
            marginBottom: '3rem',
            position: 'relative',
            display: 'inline-block',
          }}
        >
          Featured Projects
          <div
            style={{
              position: 'absolute',
              bottom: '-10px',
              left: 0,
              width: '100px',
              height: '3px',
              backgroundColor: colors.accent,
              borderRadius: '2px',
            }}
          />
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem',
            marginTop: '3rem',
          }}
        >
          {projects.map((project, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: colors.bg.secondary,
                border: `1px solid ${colors.border}`,
                borderRadius: '12px',
                padding: '2rem',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.accent;
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = isDark
                  ? '0 20px 40px rgba(37, 99, 235, 0.1)'
                  : '0 20px 40px rgba(37, 99, 235, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = colors.border;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <h3
                style={{
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  marginBottom: '1rem',
                }}
              >
                {project.title}
              </h3>

              <p
                style={{
                  color: colors.text.secondary,
                  marginBottom: '1.5rem',
                  lineHeight: 1.6,
                }}
              >
                {project.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '1.5rem',
                }}
              >
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    style={{
                      backgroundColor: colors.bg.tertiary,
                      color: colors.accent,
                      padding: '0.4rem 0.8rem',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      fontFamily: "'JetBrains Mono', monospace",
                      border: `1px solid ${colors.accent}`,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '1.5rem',
                }}
              >
                {project.links.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    style={{
                      color: colors.accent,
                      textDecoration: 'none',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'gap 0.3s ease',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.gap = '1rem';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.gap = '0.5rem';
                    }}
                  >
                    {link.label} <ChevronRight size={16} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section
        id="blog"
        style={{
          maxWidth: '1200px',
          margin: '6rem auto',
          padding: '0 2rem',
        }}
      >
        <h2
          style={{
            fontSize: '2.5rem',
            fontWeight: 700,
            marginBottom: '3rem',
            position: 'relative',
            display: 'inline-block',
          }}
        >
          Latest Articles
          <div
            style={{
              position: 'absolute',
              bottom: '-10px',
              left: 0,
              width: '100px',
              height: '3px',
              backgroundColor: colors.accent,
              borderRadius: '2px',
            }}
          />
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            marginTop: '3rem',
          }}
        >
          {blogs.map((blog, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: colors.bg.secondary,
                border: `1px solid ${colors.border}`,
                borderRadius: '12px',
                padding: '2rem',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.accentAlt;
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = isDark
                  ? '0 20px 40px rgba(15, 118, 110, 0.1)'
                  : '0 20px 40px rgba(15, 118, 110, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = colors.border;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div
                style={{
                  color: colors.accent,
                  fontSize: '0.9rem',
                  marginBottom: '0.8rem',
                  fontWeight: 600,
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '0.5px',
                }}
              >
                {blog.date}
              </div>

              <h3
                style={{
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  marginBottom: '0.8rem',
                }}
              >
                {blog.title}
              </h3>

              <p
                style={{
                  color: colors.text.secondary,
                  flexGrow: 1,
                  marginBottom: '1rem',
                  lineHeight: 1.6,
                }}
              >
                {blog.excerpt}
              </p>

              <a
                href="#"
                style={{
                  color: colors.accentAlt,
                  textDecoration: 'none',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'gap 0.3s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.gap = '1rem';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.gap = '0.5rem';
                }}
              >
                Read Article <ChevronRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        style={{
          maxWidth: '1200px',
          margin: '6rem auto',
          padding: '0 2rem',
        }}
      >
        <h2
          style={{
            fontSize: '2.5rem',
            fontWeight: 700,
            marginBottom: '3rem',
            textAlign: 'center',
            position: 'relative',
            display: 'block',
          }}
        >
          Get in Touch
          <div
            style={{
              position: 'absolute',
              bottom: '-10px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '100px',
              height: '3px',
              backgroundColor: colors.accent,
              borderRadius: '2px',
            }}
          />
        </h2>

        <div
          style={{
            backgroundColor: colors.bg.secondary,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '4rem',
            maxWidth: '700px',
            margin: '4rem auto 0',
          }}
        >
          <div
            style={{
              display: 'grid',
              gap: '2rem',
            }}
          >
            {contacts.map((contact, idx) => {
              const Icon = contact.icon;
              return (
                <a
                  key={idx}
                  href={contact.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    padding: '1.5rem',
                    backgroundColor: colors.bg.tertiary,
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    border: `1px solid ${colors.border}`,
                    textDecoration: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = colors.accent;
                    e.currentTarget.style.transform = 'translateX(5px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = colors.border;
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <Icon size={28} color={colors.accent} />
                  <div style={{ flexGrow: 1 }}>
                    <div
                      style={{
                        color: colors.text.secondary,
                        fontSize: '0.9rem',
                        marginBottom: '0.3rem',
                        fontWeight: 600,
                        letterSpacing: '0.5px',
                      }}
                    >
                      {contact.label}
                    </div>
                    <div
                      style={{
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        color: colors.text.primary,
                      }}
                    >
                      {contact.value}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: colors.bg.secondary,
          borderTop: `1px solid ${colors.border}`,
          padding: '3rem 2rem',
          textAlign: 'center',
          color: colors.text.secondary,
          marginTop: '6rem',
        }}
      >
        <p>&copy; 2026 Emmanuel Peprah Mensah. All rights reserved.</p>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
          Crafted with precision and performance in mind.
        </p>
      </footer>
    </div>
  );
}