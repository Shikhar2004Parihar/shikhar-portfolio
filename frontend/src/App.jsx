import { useEffect, useRef, useState } from 'react';
import Navigation from './components/Navigation.jsx';
import ChatBot from './components/ChatBot.jsx';
import ParticleIntro from './components/ParticleIntro.jsx';
import navbarLeft from './assets/navbarLeft.svg';
import navbarRight from './assets/navbarRight.svg';
import benefitThird from './assets/benefitThird.svg';
import featureShapeOne from './assets/apshofeature-shape-01 (1).svg';
import featureShapeThree from './assets/apshofeature-shape-03 (1).svg';

import About from './sections/about.jsx';
import Skills from './sections/skills.jsx';
import Education from './sections/education.jsx';
import Projects from './sections/projects.jsx';
import Experience from './sections/experience.jsx';
import Contact from './sections/contact.jsx';

function Sidebar({ lightMode, onThemeToggle, isOpen }) {
  return (
    <aside id="portfolio-sidebar" className={`sidebar${isOpen ? ' is-open' : ''}`}>
      <div className="profile">
        <h2>SHIKHAR PARIHAR</h2>
        <p>MERN FULL STACK DEVELOPER</p>
      </div>

      <div className="contact">
        <div className="contact-item">
          <h3 className="label">Email</h3>
          <a href="mailto:pariharshikhar101@gmail.com" className="value">
            pariharshikhar101@gmail.com
          </a>
        </div>
        <div className="contact-item">
          <h3 className="label">Phone</h3>
          <a href="tel:6232553367" className="value">6232553367</a>
        </div>
        <div className="contact-item">
          <h3 className="label">Location</h3>
          <p className="value">Indore, India</p>
        </div>
      </div>

      <div className="social">
        <h2>CONNECT WITH ME</h2>
        <div className="social-links">
          <a href="https://www.instagram.com/parihar_shikhar26/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <img src="https://simpleicons.org/icons/instagram.svg" alt="" />
          </a>
          <a href="https://www.linkedin.com/in/shikhar-parihar-09998928a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCryoEYnLAtMsCjSZpksu0lUTCld65EbuWVm9iSEYBj-eRoR2fpAq0zIrC&s=10"
              alt=""
            />
          </a>
          <a href="https://github.com/Shikhar2004Parihar" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <img src="https://simpleicons.org/icons/github.svg" alt="" />
          </a>
        </div>
      </div>

      <button
        id="themeToggle"
        className="theme-toggle"
        type="button"
        onClick={onThemeToggle}
        aria-pressed={lightMode}
      >
        <span aria-hidden="true">{lightMode ? '☾' : '☀'}</span>
        <span>{lightMode ? 'Dark Mode' : 'Light Mode'}</span>
      </button>
    </aside>
  );
}

export default function App() {
  const [lightMode, setLightMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [sectionToScroll, setSectionToScroll] = useState(null);
  const [introVisible, setIntroVisible] = useState(true);
  const cursorGlowRef = useRef(null);
  const scrollProgressRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle('light-mode', lightMode);
  }, [lightMode]);

  useEffect(() => {
    const scrollProgress = scrollProgressRef.current;
    let animationFrame = null;

    const updateScrollProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0
        ? Math.min(window.scrollY / scrollableHeight, 1)
        : 0;

      scrollProgress.style.transform = `scaleX(${progress})`;
      scrollProgress.setAttribute('aria-valuenow', Math.round(progress * 100));
      animationFrame = null;
    };

    const handleScroll = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(updateScrollProgress);
      }
    };

    updateScrollProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  useEffect(() => {
    const cursorGlow = cursorGlowRef.current;
    const finePointer = window.matchMedia('(pointer: fine)');

    if (!cursorGlow || !finePointer.matches) {
      return undefined;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animationFrame = null;
    let initialized = false;

    const renderCursorGlow = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      cursorGlow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        animationFrame = window.requestAnimationFrame(renderCursorGlow);
      } else {
        animationFrame = null;
      }
    };

    const handlePointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;

      if (!initialized) {
        currentX = targetX;
        currentY = targetY;
        initialized = true;
      }

      cursorGlow.classList.add('is-visible');

      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(renderCursorGlow);
      }
    };

    const hideCursorGlow = () => cursorGlow.classList.remove('is-visible');

    window.addEventListener('pointermove', handlePointerMove);
    document.documentElement.addEventListener('mouseleave', hideCursorGlow);
    window.addEventListener('blur', hideCursorGlow);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', hideCursorGlow);
      window.removeEventListener('blur', hideCursorGlow);

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  useEffect(() => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    if (!('IntersectionObserver' in window)) {
      animatedElements.forEach((element) => element.classList.add('show'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    animatedElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!sectionToScroll) {
      return;
    }

    document.getElementById(sectionToScroll)?.scrollIntoView({ behavior: 'smooth' });
    setSectionToScroll(null);
  }, [sectionToScroll]);

  useEffect(() => {
    const syncViewFromLocation = () => {
      const target = window.location.hash.slice(1);
      setSectionToScroll(target || null);
    };

    window.addEventListener('popstate', syncViewFromLocation);
    return () => window.removeEventListener('popstate', syncViewFromLocation);
  }, []);

  const handleNavigation = (event, target) => {
    if (target === 'askai') {
      event.preventDefault();
      setIsChatOpen(true);
      return;
    }

    event.preventDefault();
    window.history.pushState(null, '', `#${target}`);
    setSectionToScroll(target);
  };

  return (
    <>
      {introVisible && <ParticleIntro onComplete={() => setIntroVisible(false)} />}
      <div className="theme-decorations" aria-hidden="true">
        <img className="theme-decoration theme-decoration--navbar-left" src={navbarLeft} alt="" />
        <img className="theme-decoration theme-decoration--navbar-right" src={navbarRight} alt="" />
        <img className="theme-decoration theme-decoration--benefit" src={benefitThird} alt="" />
        <img className="theme-decoration theme-decoration--feature-one" src={featureShapeOne} alt="" />
        <img className="theme-decoration theme-decoration--feature-three" src={featureShapeThree} alt="" />
      </div>
      <div className={`main-container${introVisible ? ' main-container--intro-visible' : ''}`} aria-hidden={introVisible}>
      <div
        ref={scrollProgressRef}
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
      />
      <div ref={cursorGlowRef} className="cursor-glow" aria-hidden="true" />
      <div className="mobile-header">
        <button
          className="sidebar-toggle"
          type="button"
          onClick={() => setIsSidebarOpen((current) => !current)}
          aria-label={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          aria-expanded={isSidebarOpen}
          aria-controls="portfolio-sidebar"
        >
          <span />
          <span />
          <span />
        </button>
        <span className="mobile-header-name">SHIKHAR PARIHAR</span>
      </div>
      <Sidebar
        lightMode={lightMode}
        onThemeToggle={() => setLightMode((current) => !current)}
        isOpen={isSidebarOpen}
      />

      <main className="main-content">
        <Navigation onNavigate={handleNavigation} />

        <div>
          <About />
          <Skills />
          <Education />
          <Projects />
          <Experience />
          <Contact />

          <footer>
            <p>© 2026 Shikhar Parihar. All Rights Reserved.</p>
          </footer>
        </div>

      </main>

      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} onOpen={() => setIsChatOpen(true)} />
      </div>
    </>
  );
}