import { mountHero } from './hero';

type Locale = 'en' | 'zh' | 'de';

function current(): Locale {
  const lang = document.documentElement.dataset.lang;
  if (lang === 'en' || lang === 'zh' || lang === 'de') return lang;
  return 'en';
}

function localeAttr(next: Locale): string {
  if (next === 'zh') return 'data-zh';
  if (next === 'de') return 'data-de';
  return 'data-en';
}

function htmlLang(next: Locale): string {
  if (next === 'zh') return 'zh-Hans';
  if (next === 'de') return 'de';
  return 'en';
}

function localeName(next: Locale): string {
  if (next === 'zh') return '中文';
  if (next === 'de') return 'Deutsch';
  return 'English';
}

function apply(next: Locale, persist: boolean): void {
  const root = document.documentElement;
  root.dataset.lang = next;
  root.lang = htmlLang(next);
  document.querySelectorAll<HTMLElement>('[data-en][data-zh][data-de]').forEach((node) => {
    const value = node.getAttribute(localeAttr(next));
    if (value === null) return;
    if (node.tagName === 'TITLE') node.textContent = value;
    else if (node.hasAttribute('content')) node.setAttribute('content', value);
    else if (node.hasAttribute('data-aria')) node.setAttribute('aria-label', value);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.setLang === next));
  });
  if (!persist) return;
  const key = root.dataset.storageKey || 'blinkbell.lang';
  try {
    localStorage.setItem(key, next);
  } catch {
    /* storage unavailable */
  }
  const status = document.querySelector('#lang-status');
  if (status) status.textContent = localeName(next);
}

document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const choice = btn.dataset.setLang;
    const next: Locale = choice === 'zh' || choice === 'de' || choice === 'en' ? choice : 'en';
    apply(next, true);
  });
});

apply(current(), false);
mountHero();

const menu = document.querySelector('#menu-toggle');
const more = document.querySelector('#more-nav');
if (menu instanceof HTMLButtonElement && more instanceof HTMLElement) {
  menu.addEventListener('click', () => {
    const open = !more.classList.contains('is-open');
    more.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
  });
}

const studies = document.querySelector('#evidence-toggle');
const detail = document.querySelector('#evidence-detail');
if (studies instanceof HTMLButtonElement && detail instanceof HTMLElement) {
  studies.addEventListener('click', () => {
    const open = detail.hasAttribute('hidden');
    if (open) detail.removeAttribute('hidden');
    else detail.setAttribute('hidden', '');
    studies.classList.toggle('is-open', open);
    studies.setAttribute('aria-expanded', String(open));
  });
}

const toast = document.querySelector('#copy-toast');
document.querySelectorAll<HTMLButtonElement>('.js-copy-link').forEach((button) => {
  button.addEventListener('click', () => {
    void copyPageLink(toast);
  });
});

async function copyPageLink(target: Element | null): Promise<void> {
  const href = window.location.href;
  let ok = false;
  try {
    await navigator.clipboard.writeText(href);
    ok = true;
  } catch {
    const field = document.createElement('textarea');
    field.value = href;
    field.setAttribute('readonly', '');
    document.body.append(field);
    field.select();
    ok = document.execCommand('copy');
    field.remove();
  }
  if (!ok || !(target instanceof HTMLElement)) return;
  target.textContent = target.getAttribute(localeAttr(current())) ?? '';
  target.hidden = false;
  window.setTimeout(() => {
    target.hidden = true;
  }, 1800);
}
