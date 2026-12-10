(() => {
  'use strict';

  const STORAGE_KEY = 'mywebworld-language';
  const LOCALES = ['pt-BR', 'pt-PT', 'en', 'es', 'zh-CN', 'fr', 'de', 'it', 'mt'];
  const NAMES = {
    'pt-BR': 'Português (Brasil)', 'pt-PT': 'Português (Portugal)', en: 'English',
    es: 'Español', 'zh-CN': '简体中文', fr: 'Français', de: 'Deutsch', it: 'Italiano', mt: 'Malti'
  };

  const normalize = value => {
    const raw = String(value || '').replace('_', '-').toLowerCase();
    if (raw.startsWith('pt-pt')) return 'pt-PT';
    if (raw.startsWith('pt')) return 'pt-BR';
    if (raw.startsWith('zh')) return 'zh-CN';
    const short = raw.split('-')[0];
    return LOCALES.find(locale => locale.toLowerCase() === raw || locale.split('-')[0].toLowerCase() === short) || null;
  };

  function storedLocale() {
    try { return normalize(localStorage.getItem(STORAGE_KEY)); } catch { return null; }
  }

  function ensureIcon(wrapper) {
    if (wrapper.querySelector('.mww-portfolio-language-icon')) return;
    const existing = wrapper.querySelector('.language-switcher__icon, .mww-language-icon, span[aria-hidden="true"]');
    if (existing) {
      existing.classList.add('mww-portfolio-language-icon');
      existing.textContent = '◎';
      return;
    }
    const legacyLabel = wrapper.querySelector('label:not(.mww-portfolio-language)');
    if (legacyLabel && legacyLabel !== wrapper && !legacyLabel.querySelector('select')) {
      legacyLabel.classList.add('mww-portfolio-language-icon');
      legacyLabel.setAttribute('aria-hidden', 'true');
      legacyLabel.textContent = '◎';
      return;
    }
    const icon = document.createElement('span');
    icon.className = 'mww-portfolio-language-icon';
    icon.textContent = '◎';
    icon.setAttribute('aria-hidden', 'true');
    wrapper.insertBefore(icon, wrapper.querySelector('select') || null);
  }

  function selectForPage() {
    return document.querySelector('[data-mww-language], #brasa-language, #language-selector, #mww-language-select, .language-picker select, .language-switcher select');
  }

  function createHeliosSelector() {
    const existing = selectForPage();
    if (existing) return existing;
    const wrapper = document.createElement('label');
    wrapper.className = 'mww-portfolio-language';
    wrapper.setAttribute('aria-label', 'Language / Idioma');
    const select = document.createElement('select');
    const isBrasa = location.pathname.includes('/brasa-burger/');
    const isPata = location.pathname.includes('/pata-viva-pet/');
    if (isBrasa) { wrapper.id = 'brasa-language-switcher'; select.id = 'brasa-language'; }
    if (isPata) { wrapper.id = 'mww-language'; select.id = 'mww-language-select'; }
    select.setAttribute('data-mww-language', '');
    select.setAttribute('aria-label', 'Language / Idioma');
    for (const locale of LOCALES) select.add(new Option(NAMES[locale], locale));
    wrapper.append(select);
    document.body.append(wrapper);
    return select;
  }

  function decorate() {
    const select = selectForPage() || createHeliosSelector();
    if (!select) return;
    const wrapper = select.closest('label, .language-picker, .language-switcher, #mww-language, #brasa-language-switcher') || select.parentElement;
    if (!wrapper) return;
    wrapper.classList.add('mww-portfolio-language');
    wrapper.setAttribute('data-portfolio-language', '');
    ensureIcon(wrapper);
    const current = storedLocale() || normalize(select.value) || 'pt-BR';
    if (select.value !== current) select.value = current;
    if (!select.dataset.portfolioLanguageBound) {
      select.addEventListener('change', () => {
        const next = normalize(select.value);
        if (!next) return;
        try { localStorage.setItem(STORAGE_KEY, next); } catch {}
        window.postMessage({ type: 'mww:set-language', locale: next }, '*');
        document.documentElement.lang = next;
      });
      select.dataset.portfolioLanguageBound = 'true';
    }
  }

  function sync(event) {
    const next = normalize(event?.data?.locale || event?.newValue || storedLocale());
    if (!next) return;
    document.querySelectorAll('[data-mww-language], #brasa-language, #language-selector, #mww-language-select, .language-picker select, .language-switcher select').forEach(select => {
      select.value = next;
    });
    document.documentElement.lang = next;
  }

  function init() {
    decorate();
    sync();
    window.addEventListener('message', event => {
      if (event.data?.type === 'mww:set-language') sync(event);
    });
    window.addEventListener('storage', event => {
      if (event.key === STORAGE_KEY) sync(event);
    });
    new MutationObserver(() => decorate()).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
