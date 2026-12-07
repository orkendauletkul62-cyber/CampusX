// ҚАЗ / РУС / ENG switcher driving the Google Translate Element.
// Source language stays "auto" (/auto/<target>) so the Russian sections (1-5)
// and English sections (6-15) each translate correctly from their own language.
// Switching is in-place: no window.location.reload().
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const LANGS = [
  { code: 'kk', label: 'ҚАЗ' },
  { code: 'ru', label: 'РУС' },
  { code: 'en', label: 'ENG' },
];

function readCookie(name: string): string | undefined {
  const prefix = `${name}=`;
  for (const part of document.cookie.split(';')) {
    const cookie = part.trim();
    if (cookie.startsWith(prefix)) return cookie.slice(prefix.length);
  }
  return undefined;
}

/** Target encoded in googtrans ("/auto/<lang>"); undefined while untranslated. */
function cookieTarget(): string | undefined {
  const target = readCookie('googtrans')?.split('/').filter(Boolean).pop();
  return target && LANGS.some((l) => l.code === target) ? target : undefined;
}

function writeCookie(lang: string) {
  // Host-only cookie, path=/ — a domain attribute breaks localhost/IP hosts.
  document.cookie = `googtrans=/auto/${lang}; path=/`;
}

/**
 * Drive Google's widget in place. The <select class="goog-te-combo"> is
 * rendered inside the widget iframe by default; some layouts expose it in the
 * parent document. Try both, guarding the cross-origin access.
 * Returns true when the select was found and synced.
 */
function applyLanguage(target: string): boolean {
  const candidates: Array<() => HTMLSelectElement | null> = [
    () => document.querySelector<HTMLSelectElement>('.goog-te-combo'),
    () => {
      const frame = document.querySelector<HTMLIFrameElement>(
        '#google_translate_element iframe'
      );
      return (
        frame?.contentDocument?.querySelector<HTMLSelectElement>('.goog-te-combo') ??
        null
      );
    },
  ];
  for (const find of candidates) {
    try {
      const select = find();
      if (select) {
        if (select.value !== target) {
          select.value = target;
          select.dispatchEvent(new Event('change', { bubbles: true }));
        }
        return true;
      }
    } catch {
      // Cross-origin iframe — try the next candidate.
    }
  }
  return false;
}

function widgetReady(): boolean {
  return typeof (window as unknown as { google?: unknown }).google !== 'undefined';
}

export function LanguageSwitcher() {
  // РУС is the default highlight on a fresh visit; the cookie still records the
  // real target so the English sections translate when РУС is picked first.
  const [activeLang, setActiveLang] = useState(() => cookieTarget() ?? 'ru');
  const [pending, setPending] = useState(false);
  const location = useLocation();

  const changeLanguage = (lang: string) => {
    writeCookie(lang);
    setActiveLang(lang);
    if (applyLanguage(lang)) return; // translated in place, no reload

    // Widget not ready yet (async script) — retry with a brief overlay.
    if (!widgetReady() || !document.querySelector('#google_translate_element iframe')) {
      setPending(true);
    }
  };

  // Poll for the widget, then apply the target the user picked. A fresh visit
  // (no cookie) leaves the authored mixed RU/EN content untouched.
  useEffect(() => {
    const target = cookieTarget();
    if (!target) return;

    let tries = 0;
    let timer = 0;
    const tick = () => {
      if (applyLanguage(target)) {
        setPending(false);
        return;
      }
      if (++tries < 15) timer = window.setTimeout(tick, 200);
      else setPending(false);
    };
    timer = window.setTimeout(tick, 150);
    return () => window.clearTimeout(timer);
  }, [location.pathname, activeLang]);

  // A user click always re-triggers this poll even when the widget is already
  // up, so route changes keep newly mounted (untranslated) content translated.
  useEffect(() => {
    if (!pending) return;
    const target = cookieTarget();
    if (!target) return;
    let tries = 0;
    let timer = 0;
    const tick = () => {
      if (applyLanguage(target)) {
        setPending(false);
        return;
      }
      if (++tries < 15) timer = window.setTimeout(tick, 200);
      else setPending(false);
    };
    timer = window.setTimeout(tick, 200);
    return () => window.clearTimeout(timer);
  }, [pending]);

  return (
    <div className="lang-switcher" role="group" aria-label="Язык интерфейса">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          className={`lang-btn notranslate${activeLang === l.code ? ' active' : ''}`}
          aria-pressed={activeLang === l.code}
          onClick={() => changeLanguage(l.code)}
        >
          {l.label}
        </button>
      ))}
      {pending && (
        <span className="lang-pending notranslate" role="status" aria-live="polite">
          <span className="lang-spinner" aria-hidden="true" />
          Перевод…
        </span>
      )}
    </div>
  );
}
