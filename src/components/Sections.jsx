import { useEffect, useMemo, useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import { FiActivity, FiArrowUpRight, FiCheck, FiCompass, FiCopy, FiCpu, FiDownload, FiExternalLink, FiFileText, FiFolder, FiGithub, FiMail, FiMapPin, FiMessageCircle, FiMonitor, FiPhone, FiServer, FiSettings, FiShoppingBag, FiZap } from 'react-icons/fi';
import { FaBrain, FaLinkedinIn, FaRobot, FaWhatsapp } from 'react-icons/fa';
import { certificates, nowCards, education, person, projectCats, projects, resume, services, skillBlocks, socials, timeline } from '../data/profile';

/* ---------------- 02 how I build ---------------- */
const NODES = [
  ['Sensors & actuators', 'Motors, relays, encoders, IR, ultrasonic and analog sensors'],
  ['Firmware & control', 'Arduino, ESP32 and PLC logic, PID loops and safety'],
  ['Backend & data', 'Node.js REST APIs, Prisma, PostgreSQL, payments'],
  ['Apps & AI', 'React and Next.js dashboards, AI agents, computer vision'],
];
const LINKS = ['GPIO · PWM · I²C', 'UART · MQTT · REST', 'JSON · Webhooks'];

export function ArchStrip() {
  return (
    <div className="arch reveal">
      {NODES.map(([b, s], i) => (
        <div className="arch__cell" key={b}>
          <div className={`arch__node${i === 1 || i === 2 ? ' is-core' : ''}`}>
            <b>{b}</b>
            <span>{s}</span>
          </div>
          {i < NODES.length - 1 && (
            <div className="arch__link" aria-hidden="true">
              <i />
              <small>{LINKS[i]}</small>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const JOINTS = [
  [-19, -4.5], [-16, -4.5], [-13, -4.5], [-10, -4.5], [-7, -4.5], [-4, -4.5], [-1, -4.5],
  [-1, 4.5], [-4, 4.5], [-7, 4.5], [-10, 4.5], [-13, 4.5], [-16, 4.5], [-19, 4.5],
  [12.5, -7.5], [12.5, -4.5], [12.5, -1.5], [12.5, 1.5], [12.5, 4.5], [12.5, 7.5], [18.5, 6], [18.5, -6],
];

/** A simulated soldering job: the numbers move, nothing is connected to a real machine. */
export function CncJob() {
  const ref = useRef(null);
  const [s, setS] = useState({ i: 0, temp: 348, log: [] });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let id = 0;
    let visible = false;
    const tick = () =>
      setS((o) => {
        const i = (o.i + 1) % (JOINTS.length + 3);
        const j = JOINTS[Math.min(i, JOINTS.length - 1)];
        const t = new Date().toTimeString().slice(0, 8);
        const line = i >= JOINTS.length ? `${t} job complete · ${JOINTS.length} joints` : `${t} G1 X${j[0].toFixed(2)} Y${j[1].toFixed(2)} F1200 · feed 3.0 mm`;
        return { i, temp: 344 + Math.round(Math.random() * 9), log: [line, ...o.log].slice(0, 3) };
      });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      window.clearInterval(id);
      if (visible) id = window.setInterval(tick, 900);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, []);
  const done = Math.min(s.i, JOINTS.length);
  const j = JOINTS[Math.min(s.i, JOINTS.length - 1)];
  return (
    <div className="dash card reveal" ref={ref}>
      <div className="dash__head">
        <div>
          <b>CNC soldering job</b>
          <small>Simulated data, generated in your browser</small>
        </div>
        <span className="dash__run">
          <i /> {done >= JOINTS.length ? 'DONE' : 'RUN'}
        </span>
      </div>
      <div className="dash__tiles">
        <div className="dash__tile">
          <small>Joints soldered</small>
          <b>
            {done}
            <em>/ {JOINTS.length}</em>
          </b>
          <span className="bar">
            <span style={{ width: `${(done / JOINTS.length) * 100}%` }} />
          </span>
        </div>
        <div className="dash__tile">
          <small>Iron temperature</small>
          <b>
            {s.temp}
            <em>°C</em>
          </b>
        </div>
        <div className="dash__tile">
          <small>Head position</small>
          <b className="dash__pos">
            X {j[0].toFixed(1)} · Y {j[1].toFixed(1)}
            <em>mm</em>
          </b>
        </div>
        <div className="dash__tile">
          <small>Controller</small>
          <b className="dash__pos">
            Arduino Nano<em>· 3 axes</em>
          </b>
        </div>
      </div>
      <ul className="dash__log">
        {s.log.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- 03 experience ---------------- */
export function Experience() {
  const [all, setAll] = useState(false);
  const shown = all ? timeline : timeline.slice(0, 6);
  return (
    <div className="exp">
      <ol className="timeline">
        {shown.map((x) => (
          <li className="timeline__item reveal" key={x.title + x.company}>
            <span className="timeline__dot" aria-hidden="true" />
            <div className="timeline__meta">
              <span className="chip chip--accent">{x.type}</span>
              <span className="timeline__date">{x.date}</span>
            </div>
            <div className="timeline__card card">
              <h3>{x.title}</h3>
              <p className="timeline__org">
                {x.company} <span>· {x.location}</span>
              </p>
              <p>{x.desc}</p>
              <div className="chips">
                {x.skills.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <details className="more">
                <summary>Key achievements</summary>
                <ul className="check-list">
                  {x.achievements.map((a) => (
                    <li key={a}>
                      <FiCheck /> {a}
                    </li>
                  ))}
                </ul>
              </details>
              {x.link && (
                <a className="textlink" href={x.link} target="_blank" rel="noopener noreferrer">
                  {x.linkLabel} <FiArrowUpRight />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
      <aside className="exp__side">
        <div className="side-card card reveal">
          <span className="kicker">Right now</span>
          <ul className="now-list">
            {nowCards.map((n) => (
              <li key={n.org}>
                <b>{n.role}</b>
                <span>{n.href ? <a href={n.href} target="_blank" rel="noopener noreferrer">{n.org}</a> : n.org}</span>
                <small>{n.note}</small>
              </li>
            ))}
          </ul>
        </div>
        <div className="side-card card reveal">
          <span className="kicker">Education</span>
          <h3>{education.school}</h3>
          <p>{education.degree}</p>
          <p className="muted">{education.detail}</p>
          <a className="btn btn--ghost btn--sm" href={resume} download="Mohamed Saeed - CV.pdf">
            <FiDownload /> Download CV
          </a>
        </div>
        <button type="button" className="btn btn--ghost exp__toggle" onClick={() => setAll((v) => !v)}>
          {all ? 'Show fewer' : `Show all ${timeline.length} entries`}
        </button>
      </aside>
    </div>
  );
}

/* ---------------- 04 projects ---------------- */
function ProjectLinks({ p }) {
  return (
    <div className="pcard__links">
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer">
          <FiExternalLink /> Live demo
        </a>
      )}
      {p.code && (
        <a href={p.code} target="_blank" rel="noopener noreferrer">
          <FiGithub /> Code
        </a>
      )}
      {p.drive && (
        <a href={p.drive} target="_blank" rel="noopener noreferrer">
          <FiFolder /> Files
        </a>
      )}
    </div>
  );
}

export function ProjectGrid() {
  const [cat, setCat] = useState('all');
  const [flash, setFlash] = useState(null);
  const tabs = useMemo(() => [['all', 'All', projects.length], ...Object.entries(projectCats).map(([k, v]) => [k, v, projects.filter((p) => p.cat === k).length])], []);
  const list = cat === 'all' ? projects : projects.filter((p) => p.cat === cat);

  useEffect(() => {
    const onFocus = (e) => {
      setCat('all');
      setFlash(e.detail);
      window.setTimeout(() => document.getElementById(`p-${e.detail}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
      window.setTimeout(() => setFlash(null), 2200);
    };
    window.addEventListener('focus-project', onFocus);
    return () => window.removeEventListener('focus-project', onFocus);
  }, []);

  return (
    <>
      <div className="tabs" role="toolbar" aria-label="Filter projects">
        {tabs.map(([k, label, n]) => (
          <button key={k} type="button" className="tab" aria-pressed={cat === k} onClick={() => setCat(k)}>
            {label} <span className="tab__n">{n}</span>
          </button>
        ))}
      </div>
      <div className="pgrid">
        {list.map((p, i) => (
          <article id={`p-${p.id}`} key={p.id} className={`pcard card${i === 0 ? ' is-wide' : ''}${flash === p.id ? ' is-flash' : ''}`} dir={p.rtl ? 'rtl' : undefined} lang={p.rtl ? 'ar' : undefined}>
            <div className="pcard__media">
              <img src={p.image} alt={p.title} loading="lazy" decoding="async" />
              <span className="pcard__tag">{p.tag}</span>
            </div>
            <div className="pcard__body">
              {p.market && <span className="chip chip--accent">{p.market}</span>}
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="chips">
                {p.tech.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <ProjectLinks p={p} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

/* ---------------- 05 services ---------------- */
const ICONS = { chip: FiCpu, cogs: FiSettings, robot: FaRobot, compass: FiCompass, bolt: FiZap, laptop: FiMonitor, server: FiServer, brain: FaBrain, agent: FiMessageCircle, bag: FiShoppingBag, doc: FiFileText };

export function Services() {
  return (
    <div className="sgrid">
      {services.map((s) => {
        const Icon = ICONS[s.icon] || FiActivity;
        return (
          <div className="scard card reveal" key={s.title}>
            <span className="icon-box">
              <Icon />
            </span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <div className="chips">
              {s.tech.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <details className="more">
              <summary>What’s included</summary>
              <ul className="check-list">
                {s.features.map((f) => (
                  <li key={f}>
                    <FiCheck /> {f}
                  </li>
                ))}
              </ul>
            </details>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- 06 skills pinout ---------------- */
export function Pinout() {
  const [b, setB] = useState(0);
  const [pin, setPin] = useState(0);
  const block = skillBlocks[b];
  const sk = block.skills[Math.min(pin, block.skills.length - 1)];
  let code = 0;
  skillBlocks.slice(0, b).forEach((x) => (code += x.skills.length));
  return (
    <div className="pinout reveal">
      <div className="pinout__blocks" role="tablist" aria-label="Skill areas">
        {skillBlocks.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={i === b}
            className="pinout__block"
            onClick={() => {
              setB(i);
              setPin(0);
            }}
          >
            <span className="pinout__num">{String(i + 1).padStart(2, '0')}</span> {x.name}
          </button>
        ))}
      </div>
      <div className="pinout__chip" role="tabpanel">
        <div className="pinout__head">
          <h3>{block.name}</h3>
          <small>{block.skills.length} pins</small>
        </div>
        <div className="pinout__pins">
          {block.skills.map((s, i) => (
            <button key={s.name} type="button" className={`pin${i === pin ? ' is-on' : ''}`} onMouseEnter={() => setPin(i)} onFocus={() => setPin(i)} onClick={() => setPin(i)} style={{ animationDelay: `${i * 40}ms` }}>
              <span className="pin__code">P{String(code + i + 1).padStart(2, '0')}</span>
              <span className="pin__name">{s.name}</span>
            </button>
          ))}
        </div>
        <div className="pinout__detail" aria-live="polite">
          <b>
            {sk.name} <span className={`level level--${sk.level.toLowerCase()}`}>{sk.level}</span>
          </b>
          <p>{sk.desc}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 08 certificates ---------------- */
export function Certificates() {
  return (
    <div className="cgrid">
      {certificates.map((c) => (
        <a className="ccard card reveal" key={c.title} href={c.file} target="_blank" rel="noopener noreferrer">
          <span className="ccard__top">
            <span className="kicker">{c.date}</span>
            <FiArrowUpRight />
          </span>
          <b>{c.title}</b>
          <small>{c.issuer}</small>
          <span className="chips">
            {c.tags.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </span>
        </a>
      ))}
    </div>
  );
}

/* ---------------- 09 contact ---------------- */
function CopyEmail() {
  const [ok, setOk] = useState(false);
  return (
    <div className="copy-email">
      <code>{person.email}</code>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(person.email);
            setOk(true);
            window.setTimeout(() => setOk(false), 1800);
          } catch {
            window.location.href = `mailto:${person.email}`;
          }
        }}
      >
        {ok ? <FiCheck /> : <FiCopy />} {ok ? 'Copied' : 'Copy email'}
      </button>
    </div>
  );
}

function ContactForm() {
  const [data, setData] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const set = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    setState('sending');
    emailjs
      .send('service_y0q4u3a', 'template_meelbcq', data, 'uDAamNZ5h-PQkADHM')
      .then(() => {
        setState('sent');
        setData({ name: '', email: '', message: '' });
      })
      .catch(() => setState('error'));
  };
  return (
    <form className="cform card" onSubmit={submit}>
      <label>
        <span>Your name</span>
        <input name="name" value={data.name} onChange={set} required autoComplete="name" />
      </label>
      <label>
        <span>Your email</span>
        <input name="email" type="email" value={data.email} onChange={set} required autoComplete="email" />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" rows={5} value={data.message} onChange={set} required />
      </label>
      <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
        <FiMail /> {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      {state === 'sent' && <p className="cform__ok">Thanks — your message was sent. I’ll reply soon.</p>}
      {state === 'error' && (
        <p className="cform__err">
          The message could not be sent. Please email me at <a href={`mailto:${person.email}`}>{person.email}</a>.
        </p>
      )}
    </form>
  );
}

export function Contact() {
  const li = socials.find((s) => s.id === 'linkedin');
  const gh = socials.find((s) => s.id === 'github');
  return (
    <div className="contact2 reveal">
      <div className="contact2__copy">
        <span className="numlabel">09 / CONTACT</span>
        <h2>Have a project, a role or an idea?</h2>
        <p>Tell me what you want to build — a machine, a controller, a web app or an AI agent. I usually reply within a day.</p>
        <CopyEmail />
        <div className="btn-row">
          <a className="btn btn--primary" href={`mailto:${person.email}`}>
            <FiMail /> Email me
          </a>
          <a className="btn btn--ghost" href={person.whatsapp} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp /> WhatsApp
          </a>
          <a className="btn btn--ghost" href={person.phoneHref}>
            <FiPhone /> {person.phone}
          </a>
          <a className="btn btn--ghost" href={li.href} target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn /> LinkedIn
          </a>
          <a className="btn btn--ghost" href={gh.href} target="_blank" rel="noopener noreferrer">
            <FiGithub /> GitHub
          </a>
        </div>
        <p className="muted contact2__loc">
          <FiMapPin /> {person.location}
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
