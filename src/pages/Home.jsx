import { useEffect } from 'react';
import { FiArrowDown, FiArrowUpRight, FiDownload, FiMapPin } from 'react-icons/fi';
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { CircuitBg, Clock, CountUp, NumHead, SectionRail, Typed } from '../components/fx';
import Cnc3D from '../components/Cnc3D';
import { Scope, Terminal } from '../components/Lab';
import { ArchStrip, Certificates, CncJob, Contact, Experience, Pinout, ProjectGrid, Services } from '../components/Sections';
import MorvexWork from '../components/MorvexWork';
import { goTo, useReveal } from '../lib/dom';
import { education, highlights, links, person, profileImg, projects, resume, roles, sections, socials, stats } from '../data/profile';

const SOCIAL_ICON = { linkedin: FaLinkedinIn, github: FaGithub, facebook: FaFacebookF, instagram: FaInstagram };

export default function Home({ section }) {
  useReveal();

  // Old page URLs (/about, /projects …) open the one-page site at that section.
  useEffect(() => {
    const id = section || window.location.hash.slice(1);
    if (!id) return;
    let live = true;
    const jump = () => live && document.getElementById(id)?.scrollIntoView({ block: 'start' });
    const t = window.setTimeout(jump, 80);
    // web fonts can change text heights after the first jump, so line up again once they load
    document.fonts?.ready.then(() => window.setTimeout(jump, 30));
    return () => {
      live = false;
      window.clearTimeout(t);
    };
  }, [section]);

  useEffect(() => {
    // timeline dots light up as each entry is revealed
    const items = document.querySelectorAll('.timeline__item');
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('is-lit')), { rootMargin: '0px 0px -35% 0px' });
    items.forEach((x) => io.observe(x));
    return () => io.disconnect();
  });

  const example = projects.find((p) => p.id === 'market-vision');

  return (
    <main id="top">
      <SectionRail items={sections} />

      {/* ---------- hero ---------- */}
      <section className="hero">
        <CircuitBg />
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="pill">
              <i /> Open to engineering &amp; software work
            </span>
            <div>
              <p className="hero__hello">Hi, I’m</p>
              <h1 className="hero__name">
                {person.first} <span className="grad-text">{person.last}</span>
              </h1>
            </div>
            <p className="hero__role">
              <Typed words={roles} label="Roles" />
            </p>
            <p className="hero__statement">I build machines, controllers and the software around them.</p>
            <p className="hero__lead">Mechatronics engineer and full-stack developer: embedded systems, robotics, PLC automation and SolidWorks, plus React and Next.js apps, Node.js APIs and AI agents.</p>
            <div className="btn-row">
              <a
                className="btn btn--primary"
                href="/#projects"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('projects');
                }}
              >
                View projects <FiArrowDown />
              </a>
              <a className="btn btn--ghost" href={resume} download="Mohamed Saeed - CV.pdf">
                <FiDownload /> Download CV
              </a>
            </div>
            <div className="hero__meta">
              <Clock label="Cairo time" />
              <div className="socials">
                {socials.map((s) => {
                  const Icon = SOCIAL_ICON[s.id];
                  return (
                    <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
          <Cnc3D />
        </div>
        <a
          className="scroll-cue"
          href="/#about"
          aria-label="Scroll to About"
          onClick={(e) => {
            e.preventDefault();
            goTo('about');
          }}
        >
          <span />
        </a>
      </section>

      <div className="container stats-wrap">
        <div className="stats card">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <b className="stat__value">
                <CountUp value={s.value} />
              </b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- 01 about ---------- */}
      <section className="section" id="about">
        <div className="container about">
          <div className="about__media reveal">
            <img src={profileImg} alt={person.name} />
            <span className="about__loc">
              <FiMapPin /> {person.location}
            </span>
          </div>
          <div className="about__copy">
            <NumHead n={1} label="ABOUT" title="Hardware, software and the space between them" />
            <div className="prose reveal">
              <p>
                I am a Mechatronics Engineering graduate with strong hands-on experience in <b>embedded systems</b>, <b>automation</b> and <b>robotics</b>. I have worked with microcontrollers such as Arduino and ESP32, developed control systems using PLC, and designed mechanical systems using SolidWorks.
              </p>
              <p>
                I spent <b>3 years freelancing</b> on embedded systems and robotics projects, and <b>1.5 years as a full-stack developer</b> building complete web applications with React, Next.js, Node.js and online payments. Today I am a <b>web developer at Abyar</b> (Kuwait) and the <b>backend team leader at CodeExa</b>, where I own the API architecture.
              </p>
              <p>
                I founded{' '}
                <a href={links.morvex} target="_blank" rel="noopener noreferrer">
                  MORVEX
                </a>
                , a multidisciplinary engineering and technology company, and{' '}
                <a href={links.robovance} target="_blank" rel="noopener noreferrer">
                  ROBOVANCE Academy
                </a>
                , which trains future robotics engineers. I build AI agents end to end and use Claude Code and Codex every day. I have also lectured at GUC, CUE and AASTMT and worked in B2B sales with Gulf clients.
              </p>
            </div>
            <div className="chips reveal">
              {highlights.map((h) => (
                <span className="chip chip--accent" key={h}>
                  {h}
                </span>
              ))}
            </div>
            <div className="about__card card reveal">
              <span className="kicker">Education</span>
              <b>{education.school}</b>
              <span>{education.degree}</span>
              <small className="muted">{education.detail}</small>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 02 how I build ---------- */}
      <section className="section band" id="how">
        <div className="container">
          <NumHead n={2} label="HOW I BUILD" title="From the sensor to the screen" lead="Most of my work follows the same chain. I can build every link in it, so the parts are designed to fit from day one." />
          <ArchStrip />
          <div className="how__grid">
            <a className="example card reveal" href={example.live} target="_blank" rel="noopener noreferrer">
              <img src={example.image} alt={example.title} loading="lazy" />
              <span className="example__cap">
                <small>Live demo · AI on the edge</small>
                <b>{example.title}</b>
                <FiArrowUpRight />
              </span>
            </a>
            <CncJob />
          </div>
        </div>
      </section>

      {/* ---------- 03 experience ---------- */}
      <section className="section" id="experience">
        <div className="container">
          <NumHead n={3} label="EXPERIENCE" title="Where I’ve worked and what I’ve led" lead="Engineering, software, teaching and sales — latest first." />
          <Experience />
        </div>
      </section>

      {/* ---------- 04 projects ---------- */}
      <section className="section band" id="projects">
        <div className="container">
          <NumHead n={4} label="PROJECTS" title="Things I’ve built" lead="Machines, robots and circuits, alongside full-stack web apps, Arabic e-commerce stores, payment systems and AI models." />
          <ProjectGrid />
        </div>
      </section>

      {/* ---------- 05 MORVEX ---------- */}
      <section className="section" id="morvex">
        <div className="container">
          <NumHead n={5} label="MORVEX" title="Work from MORVEX, the company I founded" lead="Engineering and software projects from the company. Each card names who built it: MORVEX, Rana Alaa or an engineer on the team. The MORVEX projects I built myself are in the section above." />
          <MorvexWork />
        </div>
      </section>

      {/* ---------- 06 services ---------- */}
      <section className="section band" id="services">
        <div className="container">
          <NumHead n={6} label="SERVICES" title="What I can build for you" lead="From a single controller board to a complete web platform. Open any card to see what’s included." />
          <Services />
        </div>
      </section>

      {/* ---------- 07 skills ---------- */}
      <section className="section" id="skills">
        <div className="container">
          <NumHead n={7} label="SKILLS" title="Skills, laid out like a pinout" lead="Pick an area on the left, then point at a pin to read what I do with it." />
          <Pinout />
        </div>
      </section>

      {/* ---------- 08 lab ---------- */}
      <section className="section band" id="lab">
        <div className="container">
          <NumHead n={8} label="LAB" title="The lab bench" lead="Two small tools running in your browser: tune a motor’s PID loop on the oscilloscope, or type commands into a serial console." />
          <div className="lab">
            <div className="reveal">
              <Scope />
            </div>
            <div className="reveal">
              <Terminal />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 09 certificates ---------- */}
      <section className="section" id="certificates">
        <div className="container">
          <NumHead n={9} label="CERTIFICATES" title="Courses and certificates" lead="Each card opens the certificate itself." />
          <Certificates />
        </div>
      </section>

      {/* ---------- 10 contact ---------- */}
      <section className="section band" id="contact">
        <div className="container">
          <Contact />
        </div>
      </section>
    </main>
  );
}
