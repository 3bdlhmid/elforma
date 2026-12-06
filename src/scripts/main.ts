import { t } from '../lib/i18n';
import type { Locale } from '../data/content';

const root = document.documentElement;

/* ------------------------------------------------------------------ */
/* Language                                                            */
/* ------------------------------------------------------------------ */

function applyLanguage(lang: Locale): void {
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  root.dataset.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key, lang);
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (!key) return;
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
      el.placeholder = t(key, lang);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.dataset.active = String(active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.title = t(document.body.dataset.pageTitle || 'meta.title', lang);
  try {
    localStorage.setItem('elforma-lang', lang);
  } catch {
    /* storage can be unavailable in private mode */
  }

  syncBrandPreview();
}

const initialLang: Locale = root.dataset.lang === 'en' ? 'en' : 'ar';
applyLanguage(initialLang);

document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.langBtn;
    if (lang === 'ar' || lang === 'en') applyLanguage(lang);
  });
});

/* ------------------------------------------------------------------ */
/* Mobile menu                                                         */
/* ------------------------------------------------------------------ */

const menuBtn = document.querySelector<HTMLElement>('[data-menu-btn]');
const mobileMenu = document.querySelector<HTMLElement>('[data-mobile-menu]');

function setMenu(open: boolean): void {
  menuBtn?.setAttribute('aria-expanded', String(open));
  mobileMenu?.classList.toggle('hidden', !open);
}

menuBtn?.addEventListener('click', () => {
  setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
});

document.querySelectorAll<HTMLElement>('[data-close-menu]').forEach((el) => {
  el.addEventListener('click', () => setMenu(false));
});

/* ------------------------------------------------------------------ */
/* Header scroll state                                                 */
/* ------------------------------------------------------------------ */

const header = document.querySelector<HTMLElement>('[data-header]');
function syncHeader(): void {
  if (!header) return;
  header.dataset.scrolled = String(window.scrollY > 8);
}
window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();

/* ------------------------------------------------------------------ */
/* Tabs (personas + preview modal)                                      */
/* ------------------------------------------------------------------ */

document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((group) => {
  const buttons = Array.from(group.querySelectorAll<HTMLElement>('[data-tab-target]'));
  const panels = Array.from(group.querySelectorAll<HTMLElement>('[data-tab-panel]'));

  const activate = (id: string): void => {
    buttons.forEach((btn) => {
      const active = btn.dataset.tabTarget === id;
      btn.dataset.active = String(active);
      btn.setAttribute('aria-selected', String(active));
      btn.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.tabPanel !== id;
    });
  };

  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tabTarget) activate(btn.dataset.tabTarget);
    });
    btn.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const dir = event.key === 'ArrowRight' ? 1 : -1;
      const next = buttons[(index + dir + buttons.length) % buttons.length];
      next?.focus();
      if (next?.dataset.tabTarget) activate(next.dataset.tabTarget);
    });
  });
});

/* ------------------------------------------------------------------ */
/* Pricing billing toggle                                              */
/* ------------------------------------------------------------------ */

const pricingRoot = document.querySelector<HTMLElement>('[data-pricing]');

if (pricingRoot) {
  const billingButtons = Array.from(pricingRoot.querySelectorAll<HTMLElement>('[data-billing]'));
  const prices = Array.from(pricingRoot.querySelectorAll<HTMLElement>('[data-price]'));
  const notes = Array.from(pricingRoot.querySelectorAll<HTMLElement>('[data-billing-note]'));

  billingButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.billing === 'yearly' ? 'yearly' : 'monthly';
      billingButtons.forEach((b) => {
        b.dataset.active = String(b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      prices.forEach((price) => {
        price.textContent = mode === 'monthly' ? price.dataset.monthly ?? '' : price.dataset.yearly ?? '';
      });
      notes.forEach((note) => {
        note.hidden = mode !== 'yearly';
      });
    });
  });
}

/* ------------------------------------------------------------------ */
/* Modals                                                              */
/* ------------------------------------------------------------------ */

function resetTrial(): void {
  document.querySelectorAll<HTMLFormElement>('[data-trial-form]').forEach((form) => form.reset());
  document.querySelectorAll<HTMLElement>('[data-trial-form-wrap]').forEach((wrap) => wrap.classList.remove('hidden'));
  document.querySelectorAll<HTMLElement>('[data-trial-success]').forEach((el) => {
    el.hidden = true;
  });
}

function openModal(name: string): void {
  const dialog = document.getElementById(`${name}-modal`);
  if (!(dialog instanceof HTMLDialogElement)) return;
  if (name === 'trial') resetTrial();
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = 'hidden';
}

function closeModal(dialog: HTMLDialogElement): void {
  dialog.close();
}

document.querySelectorAll<HTMLElement>('[data-open-modal]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    const parentDialog = trigger.closest('dialog');
    if (parentDialog instanceof HTMLDialogElement) parentDialog.close();
    setMenu(false);
    const name = trigger.dataset.openModal;
    if (name) openModal(name);
  });
});

document.querySelectorAll<HTMLDialogElement>('dialog[data-modal]').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeModal(dialog);
  });
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.style.overflow = '';
  });
  dialog.querySelectorAll<HTMLElement>('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(dialog));
  });
});

/* Works for the trial dialog and for the dedicated /trial page form alike. */
document.querySelectorAll<HTMLFormElement>('[data-trial-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const wrap = form.closest<HTMLElement>('[data-trial-form-wrap]');
    const scope = wrap?.parentElement ?? document;
    const success = scope.querySelector<HTMLElement>('[data-trial-success]');

    wrap?.classList.add('hidden');
    if (success) success.hidden = false;
  });
});

/* ------------------------------------------------------------------ */
/* Live brand preview (trial page)                                     */
/* ------------------------------------------------------------------ */

function syncBrandPreview(): void {
  const input = document.querySelector<HTMLInputElement>('[data-brand-input]');
  if (!input) return;

  const isEnglish = document.documentElement.lang === 'en';
  const fallback = isEnglish
    ? input.dataset.brandFallbackEn ?? 'Your brand'
    : input.dataset.brandFallback ?? 'Elforma';
  const label = input.value.trim() || fallback;

  document.querySelectorAll<HTMLElement>('[data-brand-output]').forEach((output) => {
    output.textContent = label;
  });

  const initial = document.querySelector<HTMLElement>('[data-brand-initial]');
  if (initial) initial.textContent = (label.match(/[\p{L}\p{N}]/u)?.[0] ?? 'E').toUpperCase();
}

document.querySelectorAll<HTMLInputElement>('[data-brand-input]').forEach((input) => {
  input.addEventListener('input', syncBrandPreview);
});

syncBrandPreview();

/* ------------------------------------------------------------------ */
/* Scroll reveal                                                       */
/* ------------------------------------------------------------------ */

const revealItems = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px' }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}
