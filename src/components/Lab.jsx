import { useEffect, useMemo, useRef, useState } from 'react';
import { person, projects, resume, services, skillBlocks, timeline } from '../data/profile';

/* ---------------- oscilloscope: PID speed loop ---------------- */

const DT = 0.002;
const T_END = 3;
const T_STEP = 0.15;
const DEFAULTS = { kp: 2.5, ki: 9, kd: 0.04 };

/** DC motor speed loop: two first-order lags, PID with derivative on measurement and anti-windup. */
function simulate(kp, ki, kd) {
  const n = Math.round(T_END / DT);
  const y = new Float32Array(n);
  const r = new Float32Array(n);
  const u = new Float32Array(n);
  let x = 0;
  let out = 0;
  let integ = 0;
  let prev = 0;
  let dFilt = 0;
  for (let i = 0; i < n; i++) {
    const ref = i * DT >= T_STEP ? 1 : 0;
    const e = ref - out;
    const dRaw = -(out - prev) / DT;
    dFilt += (dRaw - dFilt) * (DT / (DT + 0.01));
    const cmd = kp * e + integ + kd * dFilt;
    const sat = Math.max(-0.5, Math.min(2.5, cmd));
    if (cmd === sat || e > 0 !== cmd - sat > 0) integ += ki * e * DT;
    prev = out;
    x += (DT / 0.32) * (sat - x);
    out += (DT / 0.06) * (x - out);
    y[i] = out;
    r[i] = ref;
    u[i] = sat;
  }
  const s = Math.round(T_STEP / DT);
  let peak = 0;
  let last = s;
  for (let i = s; i < n; i++) {
    if (y[i] > peak) peak = y[i];
    if (Math.abs(y[i] - 1) > 0.02) last = i;
  }
  let tail = 0;
  for (let i = n - 100; i < n; i++) tail += y[i];
  return { y, r, u, overshoot: Math.max(0, (peak - 1) * 100), settling: last >= n - 50 ? null : (last - s) * DT, sse: Math.abs(1 - tail / 100) * 100 };
}

export function Scope() {
  const [g, setG] = useState(DEFAULTS);
  const sim = useMemo(() => simulate(g.kp, g.ki, g.kd), [g]);
  const canvas = useRef(null);
  const progress = useRef(1);

  useEffect(() => {
    const c = canvas.current;
    const ctx = c && c.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== Math.round(w * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#061316';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(110, 231, 249, 0.10)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 10; i++) {
        ctx.beginPath();
        ctx.moveTo((w * i) / 10 + 0.5, 0);
        ctx.lineTo((w * i) / 10 + 0.5, h);
        ctx.stroke();
      }
      for (let j = 1; j < 8; j++) {
        ctx.beginPath();
        ctx.moveTo(0, (h * j) / 8 + 0.5);
        ctx.lineTo(w, (h * j) / 8 + 0.5);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(110, 231, 249, 0.22)';
      ctx.beginPath();
      ctx.moveTo(w / 2 + 0.5, 0);
      ctx.lineTo(w / 2 + 0.5, h);
      ctx.moveTo(0, h / 2 + 0.5);
      ctx.lineTo(w, h / 2 + 0.5);
      ctx.stroke();
      const Y = (v) => h - h / 8 - v * ((h * 4) / 8);
      const n = sim.y.length;
      const upto = Math.max(2, Math.floor(n * progress.current));
      const trace = (arr, color, scale = 1, dash = []) => {
        ctx.beginPath();
        ctx.setLineDash(dash);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        for (let i = 0; i < upto; i += 2) {
          const x = (i / (n - 1)) * w;
          const yy = Y(arr[i] * scale);
          if (i === 0) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      };
      trace(sim.u, 'rgba(56, 189, 248, 0.85)', 0.5);
      trace(sim.r, '#f5b544', 1, [6, 5]);
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 8;
      trace(sim.y, '#34d399');
      ctx.shadowBlur = 0;
      const tx = (Math.round(T_STEP / DT) / (n - 1)) * w;
      ctx.fillStyle = '#f5b544';
      ctx.beginPath();
      ctx.moveTo(tx - 5, 0);
      ctx.lineTo(tx + 5, 0);
      ctx.lineTo(tx, 7);
      ctx.fill();
    };
    progress.current = reduced ? 1 : 0;
    const t0 = performance.now();
    const loop = (t) => {
      progress.current = Math.min(1, (t - t0) / 900);
      draw();
      if (progress.current < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(() => draw());
    ro.observe(c);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [sim]);

  const sliders = [
    { k: 'kp', label: 'Kp', max: 10, step: 0.1 },
    { k: 'ki', label: 'Ki', max: 30, step: 0.5 },
    { k: 'kd', label: 'Kd', max: 0.5, step: 0.01 },
  ];
  return (
    <div className="scope card">
      <div className="scope__head">
        <b>Oscilloscope · DC motor speed loop</b>
        <small>CH1 250 rpm/div · 0.3 s/div</small>
      </div>
      <canvas ref={canvas} className="scope__screen" role="img" aria-label={`Step response, overshoot ${sim.overshoot.toFixed(1)}%`} />
      <div className="scope__legend">
        <span className="l1">Speed</span>
        <span className="l2">Setpoint</span>
        <span className="l3">Controller output</span>
      </div>
      <div className="scope__metrics">
        <div>
          <small>Overshoot</small>
          <b>{sim.overshoot.toFixed(1)}%</b>
        </div>
        <div>
          <small>Settling time (2%)</small>
          <b>{sim.settling === null ? 'never' : `${sim.settling.toFixed(2)} s`}</b>
        </div>
        <div>
          <small>Steady-state error</small>
          <b>{sim.sse.toFixed(1)}%</b>
        </div>
      </div>
      <div className="scope__sliders">
        {sliders.map((s) => (
          <label key={s.k}>
            <span>
              <b>{s.label}</b>
              <em>{g[s.k].toFixed(2)}</em>
            </span>
            <input type="range" min={0} max={s.max} step={s.step} value={g[s.k]} onChange={(e) => setG((o) => ({ ...o, [s.k]: Number(e.target.value) }))} />
          </label>
        ))}
      </div>
      <p className="scope__hint">
        Move the gains and watch the response change. Simulated live in your browser.{' '}
        <button type="button" className="linklike" onClick={() => setG(DEFAULTS)}>
          Reset
        </button>
      </p>
    </div>
  );
}

/* ---------------- serial console ---------------- */

const BOOT = [
  '** bench console v1.0 · mohamed@cairo **',
  '[00:00:00.006] <inf> mcu: ATmega328P @ 16 MHz',
  '[00:00:00.014] <inf> axes: X, Y and Z homed',
  '[00:00:00.022] <inf> iron: heater ready',
  '[00:00:00.035] <inf> api: 3 services healthy',
  '[00:00:00.048] <inf> agent: assistant loaded',
  "Type 'help' to see the commands.",
];
const HELP = [
  'Commands:',
  '  whoami        who built this',
  '  about         a short introduction',
  '  experience    where I work and have worked',
  '  projects      my recent projects',
  '  open <n>      open project n from that list',
  '  skills        skills by area',
  '  services      what I can build for you',
  '  contact       how to reach me',
  '  cv            open my CV',
  '  date          the time in Cairo',
  '  clear         clear the screen',
];

const bestLink = (p) => p.live || p.code || p.drive;

export function Terminal() {
  const [lines, setLines] = useState([]);
  const [value, setValue] = useState('');
  const [booted, setBooted] = useState(false);
  const box = useRef(null);
  const screen = useRef(null);
  const list = useMemo(() => projects.filter((p) => !p.rtl).slice(0, 9), []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduced) {
        setLines(BOOT.map((t) => ({ t, k: 'sys' })));
        setBooted(true);
        return;
      }
      let i = 0;
      const next = () => {
        const t = BOOT[i];
        setLines((l) => [...l, { t, k: 'sys' }]);
        i++;
        if (i < BOOT.length) timer = window.setTimeout(next, 170);
        else setBooted(true);
      };
      next();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const s = screen.current;
    if (s) s.scrollTop = s.scrollHeight;
  }, [lines]);

  const run = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const [name, ...args] = cmd.split(/\s+/);
    const out = [{ t: `$ ${cmd}`, k: 'in' }];
    const say = (t, k = 'out') => out.push({ t, k });
    switch (name.toLowerCase()) {
      case 'help':
        HELP.forEach((t) => say(t));
        break;
      case 'whoami':
        say(`${person.name} — ${person.title}, ${person.location}.`);
        break;
      case 'about':
        say('Mechatronics engineer and full-stack developer.');
        say('I connect hardware, firmware, software and AI into working systems:');
        say('robots, machines and controllers, and the web apps and agents around them.');
        break;
      case 'experience':
        say('Experience (latest first):');
        timeline.slice(0, 7).forEach((x) => say(`  ${x.date.padEnd(22)} ${x.title} · ${x.company}`));
        break;
      case 'projects':
        say(`Recent projects (${projects.length} in total):`);
        list.forEach((p, i) => say(`  ${i + 1}. ${p.title}`));
        say("Type 'open 1' to open the first one.");
        break;
      case 'open': {
        const n = parseInt(args[0] ?? '', 10);
        const p = list[n - 1];
        if (!p) say('No project with that number. Try projects first.', 'err');
        else {
          say(`Opening ${p.title}…`);
          window.open(bestLink(p), '_blank', 'noopener');
        }
        break;
      }
      case 'skills':
        skillBlocks.forEach((b) => say(`  ${b.name.padEnd(22)} ${b.skills.map((s) => s.name).join(', ')}`));
        break;
      case 'services':
        services.forEach((s, i) => say(`  ${String(i + 1).padStart(2)}. ${s.title}`));
        break;
      case 'contact':
        say(`  email     ${person.email}`);
        say(`  phone     ${person.phone}`);
        say(`  whatsapp  ${person.whatsapp}`);
        break;
      case 'cv':
        say('Opening the CV…');
        window.open(resume, '_blank', 'noopener');
        break;
      case 'date':
        say(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', dateStyle: 'full', timeStyle: 'medium' }).format(new Date()));
        break;
      case 'clear':
        setLines([]);
        return;
      default:
        say(`command not found: ${name}. Try 'help'.`, 'err');
    }
    setLines((l) => [...l, ...out].slice(-90));
  };

  return (
    <div className="term card" ref={box}>
      <div className="term__head">
        <span className="term__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <b>guest@mohamed-bench: ~</b>
        <small>Simulated console · UART 115200</small>
      </div>
      <div className="term__screen" ref={screen} aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className={`term__line term__line--${l.k}`}>
            {l.t}
          </div>
        ))}
        {booted && (
          <form
            className="term__prompt"
            onSubmit={(e) => {
              e.preventDefault();
              run(value);
              setValue('');
            }}
          >
            <span aria-hidden="true">$</span>
            <input value={value} onChange={(e) => setValue(e.target.value)} aria-label="Type a command" placeholder="type a command, e.g. help" autoComplete="off" autoCapitalize="off" spellCheck={false} />
          </form>
        )}
      </div>
      <div className="term__chips">
        {['help', 'whoami', 'projects', 'skills', 'contact'].map((c) => (
          <button key={c} type="button" onClick={() => run(c)} disabled={!booted}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
