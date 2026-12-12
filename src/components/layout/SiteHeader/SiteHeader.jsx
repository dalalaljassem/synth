import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useAsyncData } from '@/hooks/useAsyncData';
import { getSiteContent } from '@/services/contentService';
import { formedClients, projectHref } from '@/data/campaigns';
import './SiteHeader.css';

/**
 * Top bar: the synth. logo (home), then the types: Formed · Objects · Build.
 * Hovering a type (tapping it on phones) drops down that type's projects.
 * synth.systems stays out until it launches.
 * variant "page"    → sticky, keeps its place in the flow
 * variant "overlay" → floats over the page (project pages)
 */
export function SiteHeader({ logo, tags = [], variant = 'page' }) {
  const { data: content } = useAsyncData(getSiteContent);
  const location = useLocation();
  const [open, setOpen] = useState(null);
  const closeTimer = useRef(0);
  const barRef = useRef(null);
  const types = buildTypes(content);

  // close on route change, Escape, or a tap outside the bar
  useEffect(() => setOpen(null), [location.pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    const onDown = (e) => !barRef.current?.contains(e.target) && setOpen(null);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const hoverOpen = (id) => {
    clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const hoverClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };
  const canHover = () => window.matchMedia('(hover: hover)').matches;

  const current = types.find((t) => t.id === open);

  return (
    <header ref={barRef} className={`site-header site-header--${variant}`} onMouseLeave={() => canHover() && hoverClose()}>
      <div className="site-header__inner">
        <Link className="site-header__home" to="/" aria-label="synth. home">
          <BrandLogo logo={logo} className="site-header__logo" decorative />
        </Link>

        <nav className="site-header__types" aria-label="Work">
          <ul>
            {types.map((type) => {
              const here = location.pathname.startsWith(type.to);
              return (
                <li key={type.id}>
                  {/* the word opens the type's page (all its projects); hovering
                      shows the list. Phones (no hover): first tap opens the list. */}
                  <Link
                    to={type.to}
                    className={`site-header__type ${open === type.id ? 'is-open' : ''} ${here ? 'is-here' : ''}`.trim()}
                    style={{ '--type-color': type.color }}
                    aria-expanded={open === type.id}
                    aria-controls="site-header-panel"
                    onMouseEnter={() => canHover() && hoverOpen(type.id)}
                    onClick={(event) => {
                      if (canHover()) {
                        setOpen(null);
                        return;
                      }
                      event.preventDefault();
                      setOpen(open === type.id ? null : type.id);
                    }}
                  >
                    {type.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {tags.length > 0 && (
          <ul className="site-header__tags" aria-label="Practice">
            {tags.map((tag) => (
              <li key={tag} className="site-header__tag">[ {tag} ]</li>
            ))}
          </ul>
        )}
      </div>

      {/* the open type's projects */}
      <div
        id="site-header-panel"
        className={`site-header__panel ${current ? 'is-open' : ''}`.trim()}
        onMouseEnter={() => canHover() && clearTimeout(closeTimer.current)}
        hidden={!current}
      >
        {current && (
          <div className="site-header__panel-inner" key={current.id}>
            <div className="site-header__panel-head">
              <Link to={current.to} className="site-header__panel-title">
                <span className="site-header__dot" style={{ background: current.color }} aria-hidden="true" />
                synth.{current.id}
                <span className="site-header__count">({String(current.items.length).padStart(2, '0')})</span>
              </Link>
              <Link to={current.to} className="site-header__all">{current.all} →</Link>
            </div>
            <ul className={`site-header__list site-header__list--${current.id}`}>
              {current.items.map((item) => (
                <li key={item.key}>
                  <Link to={item.to} className="site-header__item">
                    <img src={item.image} alt="" decoding="async" className={current.fit === 'contain' ? 'is-contain' : ''} />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}

/** Formed (clients), Objects, Build: each with its list of projects. */
function buildTypes(content) {
  const color = (id, fallback) => content?.categories?.items?.find((c) => c.id === id)?.color ?? fallback;
  const objects = content?.subBrands?.objects?.field?.items ?? [];
  const builds = content?.subBrands?.build?.projects ?? [];
  const clients = formedClients();

  return [
    {
      id: 'formed', label: 'Formed', to: '/formed', color: color('formed', '#cdf408'), all: 'All clients', fit: 'cover',
      items: clients.map((c) => ({ key: c.slug, name: c.name, image: c.cardImage, to: projectHref(c.slug) })),
    },
    {
      id: 'objects', label: 'Objects', to: '/objects', color: color('objects', '#e8502a'), all: 'All objects', fit: 'contain',
      items: objects.map((o) => ({ key: o.id, name: o.name, image: o.thumb ?? o.image, to: '/objects' })),
    },
    {
      id: 'build', label: 'Build', to: '/build', color: color('build', '#028985'), all: 'Open synth.build', fit: 'cover',
      items: builds.map((b) => ({ key: b.slug, name: b.name, image: b.views?.[0]?.thumb ?? b.poster, to: `/build/${b.slug}` })),
    },
  ];
}
