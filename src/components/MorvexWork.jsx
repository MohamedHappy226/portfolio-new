import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiBatteryCharging, FiCpu, FiEye, FiHeart, FiMonitor, FiTool } from 'react-icons/fi';
import { FaRobot } from 'react-icons/fa';
import { morvexGroups, morvexProjects } from '../data/morvex';

// Cards without a picture get a tile with their area's icon.
const ICONS = { 'embedded-iot': FiCpu, 'robotics-automation': FaRobot, 'medical-rehab': FiHeart, 'energy-power': FiBatteryCharging, 'ai-vision': FiEye, 'software-platforms': FiMonitor, 'product-mechanical': FiTool };
const FIRST = 9;
const groupOf = Object.fromEntries(morvexGroups.map((g) => [g.id, g]));
const tabs = [{ id: 'all', label: 'All' }, ...morvexGroups].map((g) => ({ ...g, n: g.id === 'all' ? morvexProjects.length : morvexProjects.filter((p) => p.group === g.id).length }));

function Card({ p, flash }) {
  const g = groupOf[p.group];
  const credit = p.credit || g.credit;
  const Icon = ICONS[p.cat] || FiCpu;
  const caseStudy = p.href.includes('morvex-engineering');
  return (
    <article id={`m-${p.id}`} className={`pcard card${flash ? ' is-flash' : ''}`}>
      <div className={`pcard__media${p.image ? '' : ' pcard__media--icon'}`}>
        {p.image ? <img src={p.image} alt={p.note ? `${p.title} (${p.note})` : p.title} loading="lazy" decoding="async" /> : <Icon aria-hidden="true" />}
        <span className="pcard__tag">{p.status}</span>
        {p.note && <span className="pcard__note">{p.note}</span>}
      </div>
      <div className="pcard__body">
        <h3>{p.title}</h3>
        <div className="pcard__by">
          {g.href ? (
            <a href={g.href} target="_blank" rel="noopener noreferrer">
              {credit} <FiArrowUpRight />
            </a>
          ) : (
            <b>{credit}</b>
          )}
          {p.client && <small>{p.client}</small>}
        </div>
        <p>{p.desc}</p>
        {p.tech.length > 0 && (
          <div className="chips">
            {p.tech.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
        )}
        <div className="pcard__links">
          <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.title}: ${caseStudy ? 'case study on the MORVEX site' : 'see it on Mohamed Saeed’s portfolio'}`}>
            <FiArrowUpRight /> {caseStudy ? 'Case study on MORVEX' : 'See it on Mohamed’s portfolio'}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function MorvexWork() {
  const [group, setGroup] = useState('all');
  const [all, setAll] = useState(false);
  const [flash, setFlash] = useState(null);
  const list = group === 'all' ? morvexProjects : morvexProjects.filter((p) => p.group === group);
  const shown = group === 'all' && !all ? list.slice(0, FIRST) : list;

  // Site search opens a card by id.
  useEffect(() => {
    const onFocus = (e) => {
      setGroup('all');
      setAll(true);
      setFlash(e.detail);
      window.setTimeout(() => document.getElementById(`m-${e.detail}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
      window.setTimeout(() => setFlash(null), 2200);
    };
    window.addEventListener('focus-morvex', onFocus);
    return () => window.removeEventListener('focus-morvex', onFocus);
  }, []);

  return (
    <>
      <div className="tabs" role="toolbar" aria-label="Filter MORVEX projects by who built them">
        {tabs.map((t) => (
          <button key={t.id} type="button" className="tab" aria-pressed={group === t.id} onClick={() => setGroup(t.id)}>
            {t.label} <span className="tab__n">{t.n}</span>
          </button>
        ))}
      </div>
      <div className="pgrid pgrid--morvex">
        {shown.map((p) => (
          <Card key={p.id} p={p} flash={flash === p.id} />
        ))}
      </div>
      {group === 'all' && (
        <div className="pgrid__more">
          <button
            type="button"
            className="btn btn--ghost"
            aria-expanded={all}
            onClick={() => {
              setAll(!all);
              if (all) document.getElementById('morvex')?.scrollIntoView({ block: 'start', behavior: 'instant' });
            }}
          >
            {all ? 'Show fewer' : `Show all ${morvexProjects.length} projects`}
          </button>
        </div>
      )}
    </>
  );
}
