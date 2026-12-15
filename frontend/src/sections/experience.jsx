import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Keyboard } from 'swiper/modules';
import 'swiper/css';
import SectionHeading from '../components/SectionHeading.jsx';
import sportsBanner from '../assets/mycanvadesigns/sportsBanner.jpeg';
import universityGameBanner from '../assets/mycanvadesigns/univesitylevelGameBanner.jpeg';
import universityGameBannerAlt from '../assets/mycanvadesigns/UnivesityLevelgameBanner (2).jpeg';
import artEvent from '../assets/mycanvadesigns/artEvent.jpeg';
import hindiEvent from '../assets/mycanvadesigns/hindiEvent.jpeg';
import invitationCard from '../assets/mycanvadesigns/invitationCard.jpeg';
import restaurantMenu from '../assets/mycanvadesigns/restaurantMenu.jpeg';
import scienceEvent from '../assets/mycanvadesigns/scienceEvent.jpeg';


const designTools = ['Canva', 'Adobe Photoshop', 'Figma'];
const internshipSkills = ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'AOS library'];

const designSamples = [
  { title: 'Sports banner', src: sportsBanner, landscape: true },
  { title: 'University-level game banner', src: universityGameBanner, landscape: true },
  { title: 'University-level game banner, alternate', src: universityGameBannerAlt, landscape: true },
  { title: 'Art event', src: artEvent, landscape: true },
  { title: 'Hindi event', src: hindiEvent, landscape: true },
  { title: 'Invitation card', src: invitationCard, landscape: false },
  { title: 'Restaurant menu', src: restaurantMenu, landscape: false },
  { title: 'Science event', src: scienceEvent, landscape: true },
];

const landscapeDesigns = designSamples.filter((design) => design.landscape);

export default function Experience() {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [activeDesign, setActiveDesign] = useState(0);
  const watchButtonRef = useRef(null);

  useEffect(() => {
    if (!viewerOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        setActiveDesign((current) => (current + 1) % designSamples.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveDesign((current) => (current - 1 + designSamples.length) % designSamples.length);
      } else if (event.key === 'Escape') {
        setViewerOpen(false);
        watchButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [viewerOpen]);

  function changeDesign(direction) {
    setActiveDesign((current) => (current + direction + designSamples.length) % designSamples.length);
  }

  function closeViewer() {
    setViewerOpen(false);
    watchButtonRef.current?.focus();
  }

  const currentDesign = designSamples[activeDesign];

  return (
    <>
      <section id="experience" className="section experience-section animate-on-scroll">
        <SectionHeading eyebrow="PROFESSIONAL EXPERIENCE">
          My <span>Experience</span>
        </SectionHeading>

        <div className="experience-layout">
          <div className="experience-copy">
            <div className="experience-title-row">
              <h2>Frontend Development Intern</h2>
              <span className="experience-type">Internship</span>
            </div>
            <p className="experience-description">
              Contributing to real-world projects by building and improving web features with
              JavaScript and React. Growing through hands-on debugging, problem-solving, team
              collaboration, and industry-standard development practices.
            </p>
            <div className="experience-tools">
              <span className="experience-tools-label">SKILLS I USE</span>
              <ul aria-label="Frontend development internship skills">
                {internshipSkills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </div>

          <aside className="experience-stats" aria-label="Internship details">
            <span className="experience-stats-label">INTERNSHIP DETAILS</span>
            <div className="experience-stat">
              <strong>45</strong>
              <p>days</p>
            </div>
            <p className="experience-process">NOVEMBER - DECEMBER 2026 <span aria-hidden="true">/</span> INDORE</p>
          </aside>
        </div>

        <div className="experience-layout">
          <div className="experience-copy">
            <div className="experience-title-row">
              <h2>Graphic Designer</h2>
              <span className="experience-type">Freelance</span>
            </div>
            <p className="experience-description">
              I work as a freelance graphic designer, helping clients bring their ideas to life
              primarily using Canva. Over the years, I&apos;ve created more than 300 custom designs
              and edited over 50 videos for a huge mix of everyday needs—everything from
              eye-catching school advertisement banners and promotional videos to clean resumes,
              elegant invitation cards, and official certificates.
            </p>

            <div className="experience-tools">
              <span className="experience-tools-label">TOOLS I USE</span>
              <ul aria-label="Graphic design tools">
                {designTools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </div>

            <Swiper
              className="design-inline-carousel"
              modules={[A11y, Autoplay, Keyboard]}
              autoplay={{ delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true }}
              centeredSlides={false}
              grabCursor
              keyboard={{ enabled: true }}
              loop
              slidesPerView={2}
              spaceBetween={12}
              speed={900}
              aria-label="Landscape design carousel"
            >
              {landscapeDesigns.map((design) => (
                <SwiperSlide className="design-inline-slide" key={design.src}>
                  <img src={design.src} alt={design.title} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <aside className="experience-stats design-stats" aria-label="Design work highlights">
            <span className="experience-stats-label">A FEW NUMBERS</span>
            <div className="experience-stat">
              <strong>300<span>+</span></strong>
              <p>custom designs</p>
            </div>
            <div className="experience-stat">
              <strong>50<span>+</span></strong>
              <p>videos edited</p>
            </div>
            <p className="experience-process">IDEA <span aria-hidden="true">/</span> DESIGN <span aria-hidden="true">/</span> DELIVERY</p>
            <button
              ref={watchButtonRef}
              className="experience-gallery-trigger"
              type="button"
              onClick={() => setViewerOpen(true)}
              aria-haspopup="dialog"
              aria-controls="design-viewer"
            >
              Watch designs
              <span aria-hidden="true">&#8599;</span>
            </button>
          </aside>
        </div>
      </section>

      {viewerOpen && createPortal(
        <div
          className="design-viewer-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeViewer();
          }}
        >
          <div
            className="design-viewer"
            id="design-viewer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="design-viewer-title"
          >
            <div className="design-viewer-header">
              <div>
                <span className="design-viewer-eyebrow">SELECTED WORK</span>
                <h2 id="design-viewer-title">Design showcase</h2>
              </div>
              <button className="design-viewer-close" type="button" onClick={closeViewer} aria-label="Close designs">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>

            <div className="design-carousel">
              <button
                className="design-carousel-arrow"
                type="button"
                onClick={() => changeDesign(-1)}
                aria-label="Previous design"
              >
                <span aria-hidden="true">&#8592;</span>
              </button>
              <figure className="design-slide" aria-live="polite">
                <img key={currentDesign.src} src={currentDesign.src} alt={currentDesign.title} />
                <figcaption>{currentDesign.title}</figcaption>
              </figure>
              <button
                className="design-carousel-arrow"
                type="button"
                onClick={() => changeDesign(1)}
                aria-label="Next design"
              >
                <span aria-hidden="true">&#8594;</span>
              </button>
            </div>

            <div className="design-viewer-footer">
              <div className="design-slide-picker" aria-label="Choose a design">
                {designSamples.map((design, index) => (
                  <button
                    className={index === activeDesign ? 'active' : ''}
                    key={design.src}
                    type="button"
                    onClick={() => setActiveDesign(index)}
                    aria-label={`Show design ${index + 1}: ${design.title}`}
                    aria-pressed={index === activeDesign}
                  />
                ))}
              </div>
              <p className="design-slide-count">{activeDesign + 1} <span>/</span> {designSamples.length}</p>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}