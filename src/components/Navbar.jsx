import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useEngagement } from "../context/EngagementContext";

const Navbar = () => {
  const location = useLocation();
  const [isMobileNavVisible, setIsMobileNavVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const headerRef = useRef(null);
  const { setActiveSection: setGlobalSection } = useEngagement();

  const navItems = [
    { id: "hero", label: "Home", href: "#hero" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "resume", label: "Journey", href: "#resume" },
    { id: "platforms", label: "Expertise", href: "#platforms" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      if (location.pathname !== "/") return;

      // Bottom of page check -> activate Expertise
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection("platforms");
        return;
      }

      const sectionIds = ["hero", "about", "skills", "resume", "platforms"];
      const scrollPos = window.scrollY + 220; // Header & view offset

      let current = "hero";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            current = id;
          }
        }
      }
      setActiveSection(current);
      setGlobalSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [location.pathname, setGlobalSection]);

  useEffect(() => {
    setIsMobileNavVisible(false);
  }, [location.pathname]);

  const toggleMobileMenu = () => {
    setIsMobileNavVisible(!isMobileNavVisible);
  };

  const handleNavClick = (e, id) => {
    setIsMobileNavVisible(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      const headerOffset = 35;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <header 
      ref={headerRef} 
      id="header" 
      className={`header ${isScrolled ? 'scrolled' : ''} ${isMobileNavVisible ? "mobile-active" : ""}`}
      style={{
        background: isScrolled ? 'rgba(9, 13, 22, 0.88)' : 'rgba(9, 13, 22, 0.55)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(16, 185, 129, 0.22)',
      }}
    >
      <div className="logo d-flex align-items-center">
        <Link to="/" className="text-gradient fw-900" style={{ fontSize: '1.8rem', textDecoration: 'none', letterSpacing: '-1px' }}>
          DA.
        </Link>
      </div>

      <div className={`header-toggle d-lg-none`} onClick={toggleMobileMenu}>
        <i className={`bi ${isMobileNavVisible ? "bi-x-lg" : "bi-list"}`}></i>
      </div>
      
      <nav id="navmenu" className={`navmenu ${isMobileNavVisible ? 'mobile-show' : ''}`}>
        <ul className="d-flex align-items-center gap-2 mb-0">
          {location.pathname === "/" ? (
            <>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/blog"
                  className="nav-link"
                  onClick={() => setIsMobileNavVisible(false)}
                >
                  Blog
                </Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/" className="nav-link btn glass-v2 px-4 py-2" style={{ borderRadius: '12px' }}>
                  <i className="bi bi-arrow-left me-2"></i>Back Home
                </Link>
              </li>
              {location.pathname !== "/blog" && (
                <li>
                  <Link
                    to="/blog"
                    className="nav-link"
                    onClick={() => setIsMobileNavVisible(false)}
                  >
                    Blog
                  </Link>
                </li>
              )}
              {location.pathname !== "/projects" && (
                <li>
                  <Link
                    to="/projects"
                    className="nav-link"
                    onClick={() => setIsMobileNavVisible(false)}
                  >
                    Projects
                  </Link>
                </li>
              )}
            </>
          )}
        </ul>
      </nav>

      <style>{`
        .nav-link {
          color: var(--text-dim) !important;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 10px 20px !important;
          border-radius: 20px;
          transition: var(--transition-smooth);
        }
        .nav-link:hover, .nav-link.active {
          color: #F8FAFC !important;
          background: rgba(16, 185, 129, 0.16);
          text-shadow: 0 0 15px rgba(16, 185, 129, 0.45);
        }
        @media (max-width: 991px) {
          .navmenu {
            position: fixed;
            top: 100px;
            right: 5%;
            left: 5%;
            background: rgba(9, 13, 22, 0.96);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(16, 185, 129, 0.25);
            border-radius: 24px;
            padding: 20px;
            display: none;
            z-index: 1000;
          }
          .navmenu.mobile-show {
            display: block;
            animation: slideDown 0.4s ease-out;
          }
          .navmenu ul {
            flex-direction: column;
            align-items: center !important;
            gap: 10px !important;
          }
          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
