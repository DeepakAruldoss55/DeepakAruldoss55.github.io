import React from 'react';
import { Link } from 'react-router-dom';
import TiltCard3D from './ui/TiltCard3D';

const platformsData = [
  {
    title: "E-commerce",
    icon: "bi bi-cart-check",
    description: "Architecting high-performance, scalable e-commerce solutions with complex payment integrations and secure checkout optimizations."
  },
  {
    title: "ERP Systems",
    icon: "bi bi-database-check",
    description: "Developing robust custom ERP ecosystems to automate manufacturing workflows, inventory management, and supply chain logistics."
  },
  {
    title: "CRM Portals",
    icon: "bi bi-shield-lock",
    description: "Building secure, data-driven customer relationship portals with real-time monitoring and advanced reporting modules."
  },
  {
    title: "CMS",
    icon: "bi bi-file-earmark-code",
    description: "Designing scalable content management systems for education and enterprise, featuring granular user role privileges."
  },
  {
    title: "Payment Gateway",
    icon: "bi bi-credit-card-2-front",
    description: "Customizing Adyen, Stripe, and Novalnet payment modules for seamless global transactions and financial compliance."
  },
  {
    title: "API Ecosystems",
    icon: "bi bi-cpu",
    description: "Engineering RESTful and SOAP API architectures for seamless data synchronization across third-party services."
  }
];

const Platforms = () => {
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section id="platforms" className="platforms section">
      <div className="container section-title" data-aos="fade-up">
        <h2 className="text-gradient fw-900" style={{ fontSize: '2.5rem' }}>Ecosystem Expertise</h2>
        <p className="section-subtitle">Specialized technical solutions across diverse enterprise platforms and automation layers.</p>
      </div>
      <div className="container">
        <div className="row g-4">
          {platformsData.map((platform, idx) => (
            <div key={idx} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={idx * 150}>
              <TiltCard3D maxTilt={10} scale={1.03} style={{ borderRadius: '28px', height: '100%' }}>
                <div 
                  className="platform-card-v2 h-100 p-4 text-center d-flex flex-column justify-content-between" 
                  onMouseMove={handleMouseMove}
                >
                  <div>
                    <div className="shine-effect"></div>
                    <div 
                      className="icon-box mx-auto mb-3" 
                      style={{ 
                        width: '64px', 
                        height: '64px', 
                        background: 'rgba(16, 185, 129, 0.1)',
                        borderRadius: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(16, 185, 129, 0.25)'
                      }}
                    >
                      <i className={`${platform.icon} text-gradient fs-2`}></i>
                    </div>
                    <h3 className="text-white mb-2 fw-bold" style={{ fontSize: '1.35rem' }}>{platform.title}</h3>
                    <p className="text-white small mb-3" style={{ lineHeight: '1.6', opacity: 0.88 }}>{platform.description}</p>
                  </div>
                  <Link
                    to="/projects"
                    className="small fw-semibold text-decoration-none d-inline-flex align-items-center justify-content-center gap-1"
                    style={{ color: '#34D399' }}
                  >
                    Explore Work <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </TiltCard3D>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platforms;
