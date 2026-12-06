import React, { useEffect, useState } from "react";
import AOS from "aos";
import TiltCard3D from "./ui/TiltCard3D";
import { useEngagement } from "../context/EngagementContext";
import { usePerformance } from "../context/PerformanceContext";

const About = () => {
  const [experience] = useState({ years: 8, months: 3 });
  const [activeStat, setActiveStat] = useState(null);
  const { copyEmail } = useEngagement();
  const { playSound } = usePerformance();

  useEffect(() => {
    AOS.init({ duration: 1200, easing: "ease-out-back", once: true });
  }, []);

  const stats = [
    {
      icon: "briefcase",
      count: `${experience.years}y ${experience.months}m`,
      label: "Pure Experience",
      detail: "July 2018 – Oct 2026 across Enterprise CRM, FinTech Payments & E-commerce."
    },
    {
      icon: "journal-richtext",
      count: "30+",
      label: "Success Projects",
      detail: "Shipped scalable Node.js, React, Shopware 6 plugins, ERP & AI RAG solutions."
    },
    {
      icon: "emoji-smile",
      count: "10+",
      label: "Global Clients",
      detail: "Delivered production systems for European & international enterprise brands."
    },
    {
      icon: "award",
      count: "Spot Award",
      label: "Winner (2025)",
      detail: "Recognized at BrandCrock (Jan 2025) for Node.js/TypeScript backend excellence."
    }
  ];

  return (
    <section id="about" className="about section">
      <div className="container section-title" data-aos="fade-up">
        <h2 className="text-gradient fw-900" style={{ fontSize: '3.5rem' }}>Personal Profile</h2>
        <p className="section-subtitle">Strategic Full Stack Developer with a focus on engineering excellence and scalable enterprise architecture.</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="200">
        <div className="glass-v2 card-v2" style={{ border: '1px solid rgba(16, 185, 129, 0.2)' }}>
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-5 text-center">
              <TiltCard3D
                maxTilt={11}
                scale={1.03}
                glareColor="rgba(16, 185, 129, 0.28)"
                style={{ borderRadius: '40px', maxWidth: '392px', margin: '0 auto' }}
              >
                <div
                  className="profile-img-container p-3 glass-v2 mx-auto"
                  style={{
                    border: '1px solid rgba(16, 185, 129, 0.28)',
                    background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(245, 158, 11, 0.08))',
                    width: '100%',
                    borderRadius: '40px'
                  }}
                >
                  <img
                    src={`${process.env.PUBLIC_URL}/static/media/img/deepak_aruldoss_about.jpeg`}
                    className="img-fluid"
                    alt="Deepak Aruldoss"
                    style={{ borderRadius: '32px', width: '100%', border: '4px solid rgba(255,255,255,0.08)' }}
                  />
                </div>
              </TiltCard3D>
            </div>
            <div className="col-lg-7">
              <h3 className="glow-text text-gradient mb-3" style={{ fontSize: 'clamp(1.85rem, 4vw, 2.5rem)' }}>Expertise &amp; Strategy</h3>
              <p className="description mb-4 lead" style={{ color: '#F8FAFC', opacity: 1, fontWeight: 500 }}>
                Architecting enterprise-scale applications with {experience.years}+ years of expertise in Node.js, React, and TypeScript. Focused on high-performance backend ecosystems, modern UI development, and practical AI integration.
              </p>

              <div className="info-grid row g-3 mt-1">
                {[
                  { icon: "person", label: "Name", val: "Deepak Aruldoss" },
                  { icon: "envelope", label: "Email (Click to Copy)", val: "adeepakplm55@gmail.com", copyable: true },
                  { icon: "award", label: "Degree", val: "B.E. Computer Science" },
                  { icon: "geo-alt", label: "Location", val: "Chennai, India" }
                ].map((item, i) => (
                  <div key={i} className="col-md-6" data-aos="fade-up" data-aos-delay={300 + (i * 100)}>
                    <div
                      onClick={item.copyable ? copyEmail : undefined}
                      role={item.copyable ? "button" : undefined}
                      tabIndex={item.copyable ? 0 : undefined}
                      className="d-flex align-items-center p-3 glass-v2 hover-glow"
                      style={{
                        background: 'rgba(9, 13, 22, 0.55)',
                        border: '1px solid rgba(16, 185, 129, 0.15)',
                        borderRadius: '16px',
                        cursor: item.copyable ? 'pointer' : 'default'
                      }}
                    >
                      <i className={`bi bi-${item.icon} text-primary fs-4 me-3 flex-shrink-0`}></i>
                      <div className="text-start" style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
                        <span className="text-white-50 small d-block mb-1">{item.label}</span>
                        <span className="text-white fw-bold d-block text-break" style={{ letterSpacing: '0.5px' }}>{item.val}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="mt-4 p-4 glass-v2"
                style={{
                  background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(245, 158, 11, 0.06))',
                  border: '1px solid rgba(245, 158, 11, 0.2)',
                  borderRadius: '20px'
                }}
              >
                <p className="mb-0" style={{ fontStyle: 'italic', color: '#F8FAFC' }}>
                  &quot;I thrive in environments that challenge technical boundaries, continuously improving processes and leveraging the latest technologies to deliver high-quality backend ecosystems.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-5">
        <div className="row g-4 text-center">
          {stats.map((stat, i) => {
            const isFlipped = activeStat === i;

            return (
              <div key={i} className="col-lg-3 col-6" data-aos="zoom-in-up" data-aos-delay={500 + (i * 150)}>
                <TiltCard3D
                  maxTilt={12}
                  scale={1.04}
                  glareColor="rgba(16, 185, 129, 0.25)"
                  style={{ borderRadius: '28px', height: '100%' }}
                  onClick={() => {
                    playSound("click");
                    setActiveStat(isFlipped ? null : i);
                  }}
                >
                  <div
                    className="stat-card glass-v2 p-4 h-100 d-flex flex-column justify-content-center align-items-center"
                    style={{
                      borderRadius: '28px',
                      cursor: 'pointer',
                      border: '1px solid rgba(16, 185, 129, 0.2)',
                      minHeight: '190px'
                    }}
                  >
                    {!isFlipped ? (
                      <>
                        <i className={`bi bi-${stat.icon} text-gradient fs-1 mb-3 d-block`}></i>
                        <h3 className="fw-bold text-white mb-2" style={{ fontSize: '2.1rem' }}>{stat.count}</h3>
                        <p className="text-white-50 small mb-1 text-uppercase fw-bold" style={{ letterSpacing: '1px' }}>{stat.label}</p>
                        <span style={{ fontSize: '0.68rem', color: '#34D399', opacity: 0.85 }}>Tap for details</span>
                      </>
                    ) : (
                      <>
                        <span className="badge rounded-pill mb-2" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34D399' }}>
                          {stat.label}
                        </span>
                        <p className="small text-white mb-0" style={{ lineHeight: 1.45 }}>
                          {stat.detail}
                        </p>
                      </>
                    )}
                  </div>
                </TiltCard3D>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
