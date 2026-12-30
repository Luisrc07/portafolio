import { getTranslation, TRANSLATIONS, type Lang } from '../i18n/translations';

const STORAGE_KEY = 'portfolio-lang';

export function getCurrentLang(): Lang {
  const attr = document.documentElement.dataset.lang;
  if (attr === 'es' || attr === 'en') return attr;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'es';
}

export function applyLanguage(lang: Lang, emitEvent = true) {
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }

  // Document title & meta description
  document.title = TRANSLATIONS[lang].meta.title;
  const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (metaDesc) {
    metaDesc.content = TRANSLATIONS[lang].meta.description;
  }

  // Key-based plain text translations
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;
    const val = getTranslation(lang, key);
    if (val !== undefined) el.textContent = val;
  });

  // Key-based rich HTML translations
  document.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (!key) return;
    const val = getTranslation(lang, key);
    if (val !== undefined) el.innerHTML = val;
  });

  // Key-based aria-label translations
  document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (!key) return;
    const val = getTranslation(lang, key);
    if (val !== undefined) el.setAttribute('aria-label', val);
  });

  // Key-based alt translations
  document.querySelectorAll<HTMLImageElement>('[data-i18n-alt]').forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (!key) return;
    const val = getTranslation(lang, key);
    if (val !== undefined) el.alt = val;
  });

  // Inline localized data-es / data-en text nodes (used in data-driven lists)
  document.querySelectorAll<HTMLElement>('[data-es][data-en]').forEach((el) => {
    const val = lang === 'en' ? el.dataset.en : el.dataset.es;
    if (val !== undefined) el.textContent = val;
  });

  // Update floating language switcher buttons
  document.querySelectorAll<HTMLButtonElement>('[data-lang-option]').forEach((btn) => {
    const isActive = btn.dataset.langOption === lang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  if (emitEvent) {
    window.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang } }));
  }
}

export function initI18n() {
  const initialLang = getCurrentLang();
  applyLanguage(initialLang, false);

  document.querySelectorAll<HTMLButtonElement>('[data-lang-option]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.langOption;
      if ((target === 'es' || target === 'en') && target !== getCurrentLang()) {
        applyLanguage(target, true);
      }
    });
  });
}
