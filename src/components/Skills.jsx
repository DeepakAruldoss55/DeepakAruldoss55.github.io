import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";

const skillData = [
  {
    category: "Modern Stack & Frameworks",
    skills: [
      { name: "Node.js with TypeScript", level: 90 },
      { name: "React (Vite) with TypeScript", level: 80 },
      { name: "Express.js", level: 90 },
      { name: "Embedded JavaScript (EJS)", level: 75 },
    ]
  },
  {
    category: "Data & Infrastructure",
    skills: [
      { name: "MySQL & Relational Databases", level: 90 },
      { name: "MongoDB (NoSQL)", level: 70 },
      { name: "Docker & Containerization", level: 75 },
      { name: "Linux (Ubuntu) & Git", level: 70 },
    ]
  },
  {
    category: "Backend & Ecosystems",
    skills: [
      { name: "PHP (Symfony/Laravel)", level: 90 },
      { name: "Python & FastAPI", level: 70 },
      { name: "API & System Integration", level: 95 },
      { name: "E-commerce Architecture", level: 92 },
    ]
  },
  {
    category: "Shopware 6 Development",
    badge: "Certified",
    skills: [
      { name: "Custom Plugin & Theme Dev", level: 100 },
      { name: "Migration (SW5 / Woo to SW6)", level: 100 },
      { name: "Version Updates & Testing", level: 100 },
      { name: "Maintenance & Support", level: 100 },
    ]
  },
  {
    category: "AI & Generative Tech",
    skills: [
      { name: "Generative AI", level: 50 },
      { name: "RAG Pipelines", level: 55 },
      { name: "LLM Integration", level: 35 },
      { name: "Prompt Engineering", level: 50 },
    ]
  }
];

const Skills = () => {
  const skillsRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1200, easing: "ease-out-back", once: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (skillsRef.current) observer.observe(skillsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={skillsRef} id="skills" className="skills section">
      <div className="container section-title" data-aos="fade-up">
        <h2 className="text-gradient fw-900" style={{ fontSize: '2.5rem' }}>Technical Arsenal</h2>
        <p className="section-subtitle">A high-performance stack optimized for scalability, security, and enterprise efficiency.</p>
      </div>

      <div className="container-fluid px-3 px-xl-4" style={{ maxWidth: '1560px', width: '96%' }}>
        <div className="skills-single-row-grid">
          {skillData.map((group, idx) => (
            <div key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
              <div
                className="skill-group glass-v2 h-100 d-flex flex-column justify-content-between"
                style={{
                  padding: '24px 20px',
                  borderRadius: '28px',
                  border: group.badge
                    ? '1px solid rgba(245, 158, 11, 0.42)'
                    : '1px solid rgba(16, 185, 129, 0.18)'
                }}
              >
                <div className="d-flex align-items-start justify-content-between gap-2 mb-3" style={{ minHeight: '3.1rem' }}>
                  <h4 className="mb-0 text-gradient" style={{ fontSize: '1.15rem', lineHeight: 1.25 }}>{group.category}</h4>
                  {group.badge && (
                    <span
                      className="badge rounded-pill px-2 py-1 flex-shrink-0 mt-1"
                      style={{
                        background: 'rgba(245, 158, 11, 0.16)',
                        color: '#FBBF24',
                        border: '1px solid rgba(245, 158, 11, 0.45)',
                        fontSize: '0.6rem',
                        letterSpacing: '0.6px'
                      }}
                    >
                      <i className="bi bi-patch-check-fill me-1"></i>{group.badge}
                    </span>
                  )}
                </div>

                <div className="d-flex flex-column gap-3">
                  {group.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="skill-item" data-aos="fade-left" data-aos-delay={idx * 120 + sIdx * 70}>
                      <div className="skill-header d-flex justify-content-between align-items-end mb-2 gap-2" style={{ minHeight: '2rem' }}>
                        <span className="fw-bold text-white text-uppercase" style={{ fontSize: '0.72rem', letterSpacing: '0.5px', lineHeight: 1.3 }}>
                          {skill.name}
                        </span>
                        <span
                          className="fw-bold flex-shrink-0"
                          style={{
                            fontSize: '0.8rem',
                            color: skill.level === 100 ? '#34D399' : '#FBBF24',
                            textShadow: skill.level === 100
                              ? '0 0 10px rgba(16, 185, 129, 0.4)'
                              : '0 0 10px rgba(245, 158, 11, 0.3)'
                          }}
                        >
                          {skill.level}%
                        </span>
                      </div>
                      <div className="progress-container" style={{ height: '10px' }}>
                        <div
                          className="progress-bar"
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%',
                            transition: 'width 2s cubic-bezier(0.25, 1, 0.5, 1)'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-single-row-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 18px;
          align-items: stretch;
        }
        @media (max-width: 1199px) {
          .skills-single-row-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (max-width: 767px) {
          .skills-single-row-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
