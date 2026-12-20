import { useEffect, useRef, useState } from 'react';
import { cncSoldering } from '../data/profile';

const PARTS = {
  frame: ['Aluminium frame', 'Extrusion base and steel rods that keep every axis square and rigid.'],
  bed: ['Moving bed (Y axis)', 'Carries the board front to back under the tool head.'],
  pcb: ['Board under assembly', 'Each through-hole joint is soldered in turn from a list of coordinates.'],
  gantry: ['Gantry & X rails', 'Two steel rods and a lead screw move the head left and right.'],
  carriage: ['Z carriage', 'A lead screw lowers the tool onto each joint and lifts it away.'],
  iron: ['Soldering iron', 'Heats the pad and the lead before solder is fed in.'],
  feeder: ['Solder feeder', 'A geared drive pushes a measured length of wire to the tip.'],
  spool: ['Solder spool', 'Wire unwinds from here into the feeder.'],
  stepperX: ['Stepper motor · X', 'Turns the X lead screw in precise steps.'],
  stepperY: ['Stepper motor · Y', 'Drives the bed along its lead screw.'],
  stepperZ: ['Stepper motor · Z', 'Raises and lowers the soldering head.'],
  nano: ['Arduino Nano + CNC shield', 'Runs the motion and soldering sequence and drives the three stepper drivers.'],
  psu: ['Power supply', 'Feeds the motors, the heater and the electronics.'],
  limit: ['Limit switches', 'Give each axis a known home position at start-up.'],
};

/** Hero 3D: lazy-loads three.js, so the rest of the page never waits for it. */
export default function Cnc3D() {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const [state, setState] = useState('loading');
  const [tip, setTip] = useState(null);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    let handle = null;
    let alive = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Take the machine apart as it scrolls up past the middle of the screen.
    const onScroll = () => {
      const el = wrap.current;
      if (!el || !handle) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = r.top + r.height / 2;
      const start = Math.min(vh * 0.5, center + window.scrollY);
      handle.setExplode((start - center) / (vh * 0.27));
    };
    import('./cnc-scene')
      .then(({ createCnc }) => {
        if (!alive) return;
        handle = createCnc({ canvas: c, reducedMotion, onHover: (id, x, y) => setTip(id ? { id, x, y } : null) });
        setState('ready');
        onScroll();
      })
      .catch(() => alive && setState('failed'));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      alive = false;
      window.removeEventListener('scroll', onScroll);
      handle?.dispose();
    };
  }, []);

  const part = tip && PARTS[tip.id];
  return (
    <div className={`cnc3d cnc3d--${state}`} ref={wrap}>
      <div className="cnc3d__stage">
        {state !== 'failed' ? (
          <canvas ref={canvas} aria-label="Interactive 3D model of a CNC soldering machine" role="img" />
        ) : (
          <img src={cncSoldering} alt="CNC soldering machine graduation project" className="cnc3d__fallback" />
        )}
        {state === 'loading' && <span className="cnc3d__loading">Loading the 3D model…</span>}
        {part && (
          <div className="cnc3d__tip" style={{ left: tip.x, top: tip.y }} role="status">
            <b>{part[0]}</b>
            <span>{part[1]}</span>
          </div>
        )}
      </div>
      <p className="cnc3d__hint">
        <span className="for-mouse">Drag to rotate · hover a part to see its job · scroll to take it apart</span>
        <span className="for-touch">Swipe sideways to rotate · tap a part to see its job · scroll to take it apart</span>
      </p>
      <p className="cnc3d__note">An illustrative model inspired by my graduation project, rendered live in your browser.</p>
    </div>
  );
}
