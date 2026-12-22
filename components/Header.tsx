'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CONTACT, CTA, NAV_EXPERTISE, REGIONS } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<'expertise' | 'regions' | null>(null);
  const path = usePathname();
  const expertiseActive = NAV_EXPERTISE.some((n) => path === n.href);
  const regionActive =
    REGIONS.some((r) => path === `/${r.slug}/`) || !!path?.startsWith('/estimation-antiquites/');

  useEffect(() => {
    setOpen(false);
    setSub(null);
  }, [path]);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSub(null);
        setOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest('.has-sub')) setSub(null);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <header className="header">
      <div className="wrap header__bar">
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <Link href="/" className="logo" aria-label="Maison Antiquaire — accueil">
          <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" className="logo__mark">
            <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M8 24 16 7l8 17M11 18h10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span className="logo__text">
            <span className="logo__name">Maison Antiquaire</span>
            <span className="logo__sub">Estimation à domicile</span>
          </span>
        </Link>

        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Navigation principale" id="menu">
          <ul>
            <li className={`has-sub ${sub === 'expertise' ? 'is-open' : ''}`}>
              <button
                type="button"
                className={`ulink sub-btn ${expertiseActive ? 'is-current' : ''}`}
                aria-expanded={sub === 'expertise'}
                aria-controls="menu-expertise"
                onClick={() => setSub((v) => (v === 'expertise' ? null : 'expertise'))}
              >
                Expertise
                <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
                  <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
              <ul className="sub" id="menu-expertise">
                {NAV_EXPERTISE.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="ulink" aria-current={path === n.href ? 'page' : undefined}>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link href="/rachat-succession/" className="ulink" aria-current={path === '/rachat-succession/' ? 'page' : undefined}>
                Rachat &amp; succession
              </Link>
            </li>
            <li className={`has-sub ${sub === 'regions' ? 'is-open' : ''}`}>
              <button
                type="button"
                className={`ulink sub-btn ${regionActive ? 'is-current' : ''}`}
                aria-expanded={sub === 'regions'}
                aria-controls="menu-regions"
                onClick={() => setSub((v) => (v === 'regions' ? null : 'regions'))}
              >
                Régions
                <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
                  <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
              <ul className="sub" id="menu-regions">
                {REGIONS.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/${r.slug}/`} className="ulink" aria-current={path === `/${r.slug}/` ? 'page' : undefined}>
                      {r.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/estimation-antiquites/" className="ulink">
                    Toutes les villes
                  </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="/la-maison/" className="ulink" aria-current={path === '/la-maison/' ? 'page' : undefined}>
                La Maison
              </Link>
            </li>
          </ul>
          {CONTACT.phone && (
            <a href={CONTACT.phoneHref} className="nav__phone" aria-label={`Appeler le ${CONTACT.phone}`}>
              {CONTACT.phone}
            </a>
          )}
          <Link href={CTA.href} className="btn btn--solid btn--sm nav__cta">
            <span>Expertise gratuite</span>
          </Link>
        </nav>

        {CONTACT.phone && (
          <a href={CONTACT.phoneHref} className="callbtn" aria-label={`Appeler le ${CONTACT.phone}`}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path
                d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        )}
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr">{open ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}
