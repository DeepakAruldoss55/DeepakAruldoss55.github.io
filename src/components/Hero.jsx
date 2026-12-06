import React, { useRef, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { usePerformance } from '../context/PerformanceContext';
import { useEngagement } from '../context/EngagementContext';
import TiltCard3D from './ui/TiltCard3D';

const HeroCore3D = lazy(() => import('./three/HeroCore3D'));

const Hero = () => {
  const cardRef = useRef(null);
  const { is3DEnabled, tier, wireframeMode, playSound } = usePerformance();
  const { markExplored, triggerBurst } = useEngagement();

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleCoreInteract = () => {
    playSound('pulse');
    markExplored('hero-core');
    triggerBurst();
  };

  return (
    <section id="hero" className="hero">
      <div className="container" data-aos="fade-up">
        <div className="row align-items-center g-5">
          <div className="col-lg-7 text-start">
            <h1 className="text-gradient mb-4" style={{ fontSize: 'calc(2.5rem + 4vw)', lineHeight: 1.1 }}>
              Senior Full Stack <br /> Developer
            </h1>
            <p className="hero-subtitle mb-4">
              Engineering high-performance, scalable web systems with React, Node.js, and TypeScript, along with hands-on exposure to integrating AI-driven capabilities into modern web applications.
            </p>
            <div className="hero-cta-wrap d-flex flex-wrap gap-3 align-items-center">
              <Link
                to="/projects"
                className="btn btn-premium hero-btn-primary"
                onClick={() => playSound('click')}
              >
                Explore Projects <i className="bi bi-arrow-right ms-2"></i>
              </Link>
              <div className="social-links d-flex gap-3">
                <a href="https://www.linkedin.com/in/deepak-aruldoss-40426b218" target="_blank" rel="noreferrer" title="LinkedIn">
                  <i className="bi bi-linkedin"></i>
                </a>
                <a href="https://github.com/DeepakAruldoss55" target="_blank" rel="noreferrer" title="GitHub">
                  <i className="bi bi-github"></i>
                </a>
                <a
                  href={`${process.env.PUBLIC_URL}/static/media/resume/Deepak_Aruldoss_2026.pdf`}
                  target="_blank"
                  rel="noreferrer"
                  title="Download 2026 Resume PDF"
                >
                  <i className="bi bi-download"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <TiltCard3D maxTilt={6} scale={1.01} disabled={is3DEnabled} style={{ borderRadius: '32px' }}>
              <div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                className="hero-visual glass-v2 p-3 p-md-4 text-center position-relative"
                style={{ borderRadius: '32px', border: '1px solid rgba(16, 185, 129, 0.28)' }}
              >
                {is3DEnabled ? (
                  <Suspense
                    fallback={
                      <div
                        className="d-flex align-items-center justify-content-center"
                        style={{ height: '360px', color: '#34D399' }}
                      >
                        <div className="spinner-border spinner-border-sm me-2" role="status" />
                        <span className="small fw-semibold">Waking AI Agent...</span>
                      </div>
                    }
                  >
                    <HeroCore3D
                      wireframe={wireframeMode}
                      tier={tier}
                      onInteract={handleCoreInteract}
                    />
                  </Suspense>
                ) : (
                  <div
                    className="profile-blob-hover-wrap mx-auto mb-4"
                    style={{ width: '280px', height: '280px' }}
                    onClick={handleCoreInteract}
                  >
                    <div
                      className="profile-blob mx-auto"
                      style={{
                        width: '280px',
                        height: '280px',
                        background: 'linear-gradient(135deg, #10B981, #F59E0B)',
                        borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                        animation: 'morph 8s infinite ease-in-out',
                        overflow: 'hidden',
                        border: '8px solid rgba(255, 255, 255, 0.08)',
                        position: 'relative'
                      }}
                    >
                      <div className="blob-shimmer"></div>
                      <img
                        src={`${process.env.PUBLIC_URL}/static/media/img/5651978.webp`}
                        alt="Deepak"
                        className="profile-blob-img"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  </div>
                )}

                <div className="d-flex align-items-center justify-content-center gap-3 mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  <img
                    src={`${process.env.PUBLIC_URL}/static/media/img/deepak_aruldoss_about.jpeg`}
                    alt="Deepak Aruldoss"
                    className="flex-shrink-0"
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid rgba(16, 185, 129, 0.65)'
                    }}
                  />
                  <div className="text-start" style={{ minWidth: 0 }}>
                    <h3 className="text-white mb-0 hero-name-title text-truncate" style={{ fontSize: '1.1rem' }}>Deepak Aruldoss</h3>
                    <p className="small mb-0 fw-medium hero-role-subtitle text-truncate" style={{ color: '#CBD5E1', fontSize: '0.8rem' }}>
                      Senior Software Developer
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes morph {
          0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
          50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
          100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
        }

        .hero-visual {
          overflow: hidden;
          transition: border-color 0.7s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .hero-visual::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(
            380px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
            rgba(16, 185, 129, 0.16),
            rgba(245, 158, 11, 0.07) 45%,
            transparent 75%
          );
          opacity: 0;
          transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
          z-index: 0;
        }

        .hero-visual:hover {
          border-color: rgba(16, 185, 129, 0.55) !important;
          box-shadow: 0 20px 55px rgba(0, 0, 0, 0.65), 0 0 35px rgba(16, 185, 129, 0.22);
        }

        .hero-visual:hover::before {
          opacity: 1;
        }

        .profile-blob-hover-wrap {
          position: relative;
          z-index: 2;
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .profile-blob {
          cursor: pointer;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
        }

        .blob-shimmer {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            120deg,
            transparent 25%,
            rgba(255, 255, 255, 0.22) 50%,
            transparent 75%
          );
          transform: translateX(-120%);
          z-index: 3;
          pointer-events: none;
          transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .hero-visual:hover .blob-shimmer {
          transform: translateX(120%);
        }

        .hero-name-title,
        .hero-role-subtitle {
          position: relative;
          z-index: 2;
          transition: color 0.4s ease, text-shadow 0.4s ease;
        }

        .hero-visual:hover .hero-name-title {
          text-shadow: 0 0 16px rgba(16, 185, 129, 0.45);
        }

        .hero-visual:hover .hero-role-subtitle {
          color: #FBBF24 !important;
        }

        .hero-btn-primary {
          padding: 14px 28px;
          border-radius: 999px;
          white-space: nowrap;
        }

        @media (max-width: 575.98px) {
          .hero-cta-wrap {
            flex-direction: column;
            align-items: stretch !important;
            gap: 14px !important;
          }

          .hero-btn-primary {
            padding: 13px 22px !important;
            font-size: 0.95rem !important;
            width: 100%;
            justify-content: center;
            text-align: center;
          }

          .hero-cta-wrap .social-links {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
