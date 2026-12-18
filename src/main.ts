import { mountHero } from './hero';

type Locale = 'en' | 'zh';

function current(): Locale {
  return document.documentElement.dataset.lang === 'en' ? 'en' : 'zh';
}

function apply(next: Locale, persist: boolean): void {
  const root = document.documentElement;
  root.dataset.lang = next;
  root.lang = next === 'zh' ? 'zh-Hans' : 'en';
  document.querySelectorAll<HTMLElement>('[data-en][data-zh]').forEach((node) => {
    const value = node.getAttribute(next === 'zh' ? 'data-zh' : 'data-en');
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
  if (status) status.textContent = next === 'zh' ? '中文' : 'English';
}

document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    apply(btn.dataset.setLang === 'en' ? 'en' : 'zh', true);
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
  const lang = document.documentElement.dataset.lang === 'en' ? 'data-en' : 'data-zh';
  target.textContent = target.getAttribute(lang) ?? '';
  target.hidden = false;
  window.setTimeout(() => {
    target.hidden = true;
  }, 1800);
}
