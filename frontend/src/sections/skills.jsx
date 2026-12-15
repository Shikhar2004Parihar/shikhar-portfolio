import { useRef, useState } from 'react';
import SectionHeading from '../components/SectionHeading.jsx';

const skillGroups = [
  {
    title: 'FRONTEND',
    skills: [
      ['HTML5', 'html5'],
      ['CSS3', 'css'],
      ['JavaScript', 'javascript'],
      ['React.js', 'react'],
      ['Bootstrap', 'bootstrap'],
      ['AOS library', null],
    ],
  },
  {
    title: 'BACKEND',
    skills: [
      ['Node.js', 'nodedotjs'],
      ['Express.js', 'express'],
    ],
  },
  {
    title: 'DATABASE',
    skills: [
      ['MongoDB', 'mongodb'],
      ['SQL', 'mysql'],
    ],
  },
  {
    title: 'VERSION CONTROL',
    skills: [
      ['Git', 'git'],
      ['GitHub', 'github'],
    ],
  },
];

export default function Skills() {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startRotation: 0,
    lastRotation: 0,
  });

  const activeIndex = ((Math.round(-rotation / 90) % skillGroups.length) + skillGroups.length) % skillGroups.length;

  const snapRotation = (value) => Math.round(value / 90) * 90;

  const focusLaptop = (index) => {
    let step = index - activeIndex;
    if (step > 2) step -= skillGroups.length;
    if (step < -2) step += skillGroups.length;
    setRotation((current) => current - step * 90);
  };

  const handlePointerDown = (event) => {
    if (event.button !== 0) {
      return;
    }

    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startRotation: rotation,
      lastRotation: rotation,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) {
      return;
    }

    const deltaX = event.clientX - dragRef.current.startX;
    if (Math.abs(deltaX) > 4) {
      dragRef.current.moved = true;

      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }

    const nextRotation = dragRef.current.startRotation + deltaX * 0.42;
    dragRef.current.lastRotation = nextRotation;
    setRotation(nextRotation);
  };

  const handlePointerEnd = (event) => {
    if (!dragRef.current.active) {
      return;
    }

    dragRef.current.active = false;
    setIsDragging(false);
    setRotation(snapRotation(dragRef.current.lastRotation));

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleStageClick = (event) => {
    const laptop = event.target.closest('.laptop-node');

    if (laptop) {
      if (!dragRef.current.moved) {
        focusLaptop(Number(laptop.dataset.index));
      }
      dragRef.current.moved = false;
    }
  };

  return (
    <section id="skills" className="section skills animate-on-scroll">
      <SectionHeading eyebrow="MY EXPERTISE">
        My <span>Skills</span>
      </SectionHeading>
      <div className="skills-container" data-aos="zoom-in" data-aos-duration="1100">
        <div
          className={`skills-table-stage${isDragging ? ' is-dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onClick={handleStageClick}
          aria-label="Rotating skills table"
        >
          <div
            className={`skills-table-rotator${isDragging ? ' is-dragging' : ''}`}
            style={{ '--table-rotation': `${rotation}deg` }}
          >
            <div className="skills-table-edge" aria-hidden="true" />
            <div className="skills-table-top" aria-hidden="true" />

            {skillGroups.map((group, index) => {
              const relativeStep = (index - activeIndex + skillGroups.length) % skillGroups.length;
              const sideAngleOffset = relativeStep === 1 ? -20 : relativeStep === 3 ? 20 : 0;

              return (
                <button
                  className={`laptop-node${index === activeIndex ? ' is-active' : ''}`}
                  style={{
                    '--laptop-angle': `${index * 90}deg`,
                    '--laptop-angle-offset': `${sideAngleOffset}deg`,
                  }}
                  data-index={index}
                  type="button"
                  key={group.title}
                  onClick={(event) => {
                    event.stopPropagation();
                    if (!dragRef.current.moved) focusLaptop(index);
                  }}
                  aria-label={`Show ${group.title} skills`}
                  aria-pressed={index === activeIndex}
                >
                <span className="laptop-shell">
                  <span className="laptop-screen">
                    <span className="laptop-camera" aria-hidden="true" />
                    <span className="laptop-screen-title">{group.title}</span>
                    <span className="laptop-skill-grid">
                      {group.skills.map(([name, icon]) => (
                        <span className="laptop-skill" key={name}>
                          {icon ? (
                            <img src={`https://simpleicons.org/icons/${icon}.svg`} alt="" />
                          ) : (
                            <span className="laptop-skill-placeholder" aria-hidden="true">AOS</span>
                          )}
                          <span>{name}</span>
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="laptop-base" aria-hidden="true">
                    <span className="laptop-keyboard" />
                    <span className="laptop-trackpad" />
                  </span>
                </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="skills-dots" aria-label="Choose a skill category">
          {skillGroups.map((group, index) => (
            <button
              className={index === activeIndex ? 'is-active' : ''}
              type="button"
              key={group.title}
              onClick={() => focusLaptop(index)}
              aria-label={`Show ${group.title} laptop`}
              aria-pressed={index === activeIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
