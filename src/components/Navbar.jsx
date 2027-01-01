import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiArrowUpRight, FiCornerDownLeft, FiDownload, FiFolder, FiHash, FiMail, FiMenu, FiMoon, FiSearch, FiSun, FiTool, FiX } from 'react-icons/fi';
import { person, profileImg, projectCats, projects, resume, sections, services } from '../data/profile';
import { morvexGroups, morvexProjects } from '../data/morvex';
import { goTo } from '../lib/dom';

const NAV = ['about', 'experience', 'projects', 'skills', 'lab', 'contact'];

function ThemeToggle() {
  const [light, setLight] = useState(() => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light');
  const flip = () => {
    const next = !light;
    const root = document.documentElement;
    root.classList.add('theme-anim');
    if (next) root.dataset.theme = 'light';
    else delete root.dataset.theme;
    try {
      localStorage.setItem('theme', next ? 'light' : 'dark');
    } catch {
      /* private mode */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#f3f7f8' : '#06090d');
    window.setTimeout(() => root.classList.remove('theme-anim'), 400);
    setLight(next);
  };
  return (
    <button type="button" className="icon-btn" onClick={flip} aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}>
      {light ? <FiMoon /> : <FiSun />}
    </button>
  );
}

function Search({ onClose }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const list = useRef(null);

  const items = useMemo(() => {
    const low = (...s) => s.filter(Boolean).join(' ').toLowerCase();
    return [
      ...sections.map((s) => ({ group: 'Sections', icon: FiHash, title: s.label, run: () => goTo(s.id), hay: low(s.label, s.id) })),
      ...projects.map((p) => ({ group: 'Projects', icon: FiFolder, title: p.title, sub: p.tech.slice(0, 4).join(', '), run: () => window.dispatchEvent(new CustomEvent('focus-project', { detail: p.id })), hay: low(p.title, p.tag, p.tech.join(' '), p.desc, p.id.replace(/-/g, ' '), projectCats[p.cat], p.market) })),
      ...morvexProjects.map((p) => ({ group: 'MORVEX projects', icon: FiFolder, title: p.title, sub: p.credit || morvexGroups.find((g) => g.id === p.group).credit, run: () => window.dispatchEvent(new CustomEvent('focus-morvex', { detail: p.id })), hay: low('morvex', p.title, p.tech.join(' '), p.desc, p.status, p.id.replace(/-/g, ' ')) })),
      ...services.map((s) => ({ group: 'Services', icon: FiTool, title: s.title, sub: s.tech.join(', '), run: () => goTo('services'), hay: low(s.title, s.tech.join(' '), s.features.join(' ')) })),
      { group: 'Actions', icon: FiDownload, title: 'Download my CV', run: () => window.open(resume, '_blank', 'noopener'), hay: 'cv resume download' },
      { group: 'Actions', icon: FiMail, title: 'Email me', sub: person.email, run: () => (window.location.href = `mailto:${person.email}`), hay: 'email contact mail' },
    ];
  }, []);
  const results = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return items.filter((x) => !x.group.endsWith('rojects')).slice(0, 11).concat(items.filter((x) => x.group === 'Projects').slice(0, 5));
    return items.filter((x) => words.every((w) => x.hay.includes(w))).slice(0, 30);
  }, [q, items]);

  useEffect(() => {
    const id = window.setTimeout(() => input.current?.focus(), 20);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = '';
    };
  }, []);
  useEffect(() => {
    list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [sel]);
  const go = (it) => {
    if (!it) return;
    onClose();
    window.setTimeout(it.run, 30);
  };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSel((s) => Math.min(results.length - 1, s + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSel((s) => Math.max(0, s - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(results[sel]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };
  let last = '';
  return createPortal(
    <div className="cmdk" role="dialog" aria-modal="true" aria-label="Search the site" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="cmdk__panel" onKeyDown={onKey}>
        <div className="cmdk__input">
          <FiSearch />
          <input ref={input} value={q} onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }} placeholder="Search projects, skills, services…" aria-label="Search the site" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-activedescendant={results[sel] ? `cmdk-${sel}` : undefined} />
          <kbd>Esc</kbd>
        </div>
        <div className="cmdk__list" id="cmdk-list" role="listbox" ref={list}>
          {results.length === 0 && <p className="cmdk__empty">Nothing found. Try another word.</p>}
          {results.map((it, i) => {
            const head = it.group !== last ? it.group : null;
            last = it.group;
            const Icon = it.icon;
            return (
              <div key={it.group + it.title}>
                {head && <div className="cmdk__group">{head}</div>}
                <button type="button" id={`cmdk-${i}`} data-i={i} role="option" aria-selected={i === sel} className="cmdk__item" onMouseMove={() => setSel(i)} onClick={() => go(it)}>
                  <Icon />
                  <span>
                    <b dir="auto">{it.title}</b>
                    {it.sub && <small>{it.sub}</small>}
                  </span>
                  {i === sel && <FiCornerDownLeft className="cmdk__enter" />}
                </button>
              </div>
            );
          })}
        </div>
        <div className="cmdk__foot">
          <span>
            <kbd>↵</kbd> open
          </span>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> move
          </span>
          <span>
            <kbd>Esc</kbd> close
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onKey = (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '');
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearch(true);
      } else if (e.key === '/' && !typing) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const link = (id) => {
    const s = sections.find((x) => x.id === id);
    return (
      <a
        key={id}
        href={`/#${id}`}
        onClick={(e) => {
          e.preventDefault();
          setOpen(false);
          goTo(id);
        }}
      >
        {s.label}
      </a>
    );
  };

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container nav__inner">
        <a
          href="/"
          className="brand"
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <img src={profileImg} alt="" width="40" height="40" />
          <span className="brand__text">
            <b>{person.name}</b>
            <small>Mechatronics · Full-stack</small>
          </span>
        </a>
        <nav className="nav__links" aria-label="Main">
          {NAV.map(link)}
        </nav>
        <div className="nav__actions">
          <button type="button" className="search-btn" onClick={() => setSearch(true)} aria-label="Search the site (Ctrl K)">
            <FiSearch />
            <kbd>Ctrl K</kbd>
          </button>
          <ThemeToggle />
          <a
            href="/#contact"
            className="btn btn--primary btn--sm nav__cta"
            onClick={(e) => {
              e.preventDefault();
              goTo('contact');
            }}
          >
            Let’s talk <FiArrowUpRight />
          </a>
          <button type="button" className="icon-btn menu-btn" onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
      {open && <nav className="nav__mobile container">{sections.map((s) => link(s.id))}</nav>}
      {search && <Search onClose={() => setSearch(false)} />}
    </header>
  );
}
