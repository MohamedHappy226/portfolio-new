import { useEffect, useRef, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Types and deletes each word in turn. */
export function Typed({ words, label }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (reduced()) return;
    let i = 0;
    let n = words[0].length;
    let del = true;
    let timer = 0;
    const tick = () => {
      if (del) {
        n--;
        if (n <= 0) {
          del = false;
          i = (i + 1) % words.length;
        }
      } else n++;
      setText(words[i].slice(0, Math.max(0, n)));
      let wait = del ? 34 : 62;
      if (!del && n >= words[i].length) {
        del = true;
        wait = 1700;
      }
      timer = window.setTimeout(tick, wait);
    };
    timer = window.setTimeout(tick, 2200);
    return () => window.clearTimeout(timer);
  }, [words]);
  return (
    <span className="typed">
      <span className="sr-only">
        {label}: {words.join(', ')}
      </span>
      <span aria-hidden="true">
        {text}
        <i className="typed__caret" />
      </span>
    </span>
  );
}

/** Live clock in Cairo time. */
export function Clock({ label }) {
  const [now, setNow] = useState('--:--:--');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="clock">
      <span className="clock__dot" />
      <span>
        <small>{label}</small>
        <b>{now}</b>
      </span>
    </div>
  );
}

/** Counts up the first time the number scrolls into view; keeps decimals and a suffix such as "+". */
export function CountUp({ value }) {
  const m = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
  const ref = useRef(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !m || reduced()) return;
    const target = parseFloat(m[1]);
    const dec = (m[1].split('.')[1] || '').length;
    const suffix = m[2];
    setShown(`${(0).toFixed(dec)}${suffix}`);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 1400);
        const eased = 1 - Math.pow(1 - k, 3);
        setShown(`${(target * eased).toFixed(dec)}${suffix}`);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

/** Circuit traces behind the hero, with pulses running along them. */
export function CircuitBg() {
  const paths = [
    'M-20 140 H200 L250 90 H500 L540 50 H780',
    'M-20 660 H140 L190 610 V440 L230 400 H320',
    'M1460 180 H1250 L1200 230 H980',
    'M1460 540 H1310 L1260 590 V720 L1220 760 H1040',
    'M660 880 V800 L710 750 H920 L960 710 H1120',
    'M60 320 V220 L100 180',
  ];
  const nodes = [
    [250, 90],
    [540, 50],
    [190, 610],
    [1200, 230],
    [1260, 590],
    [710, 750],
    [100, 180],
    [230, 400],
  ];
  return (
    <svg className="circuit" viewBox="0 0 1440 880" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} className="circuit__trace" />
          <path d={d} className="circuit__pulse" style={{ animationDelay: `${i * -1.6}s` }} />
        </g>
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" className="circuit__node" />
      ))}
    </svg>
  );
}

/** Progress line at the top of the page and a back-to-top button. */
export function ScrollChrome() {
  const bar = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      setShow(window.scrollY > 900);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <>
      <div className="scroll-bar" ref={bar} aria-hidden="true" />
      <button type="button" className={`to-top${show ? ' is-on' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <FiArrowUp />
      </button>
    </>
  );
}

/** Vertical rail with one dot per section; the line fills as you scroll. */
export function SectionRail({ items }) {
  const [active, setActive] = useState(-1);
  const fill = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.4;
      let a = -1;
      items.forEach((it, i) => {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= mid) a = i;
      });
      setActive(a);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (fill.current) fill.current.style.transform = `scaleY(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);
  return (
    <nav className="rail" aria-label="Sections">
      <span className="rail__line">
        <span className="rail__fill" ref={fill} />
      </span>
      {items.map((it, i) => (
        <a key={it.id} href={`#${it.id}`} className={`rail__dot${i <= active ? ' is-past' : ''}${i === active ? ' is-active' : ''}`} style={{ top: `${(i / (items.length - 1)) * 100}%` }}>
          <span>{it.label}</span>
        </a>
      ))}
    </nav>
  );
}

/** Numbered section heading: "01 / ABOUT" over a big title. */
export function NumHead({ n, label, title, lead, center, children }) {
  return (
    <div className={`numhead reveal${center ? ' numhead--center' : ''}${children ? ' numhead--row' : ''}`}>
      <div>
        <span className="numlabel">
          {String(n).padStart(2, '0')} / {label}
        </span>
        <h2>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {children}
    </div>
  );
}
