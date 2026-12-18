import { siteConfig, type PageId } from './siteConfig';

export type { PageId };

type Text = { readonly en: string; readonly zh: string; readonly de: string };

function esc(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function fill(template: string): string {
  const { single, family } = siteConfig.pricing;
  const vars: Record<string, string> = {
    singleEur: single.eur,
    singleUsd: single.usd,
    familyEur: family.eur,
    familyUsd: family.usd,
    polarUrl: siteConfig.polarUrl,
    dpaUrl: siteConfig.dpaUrl,
  };
  return template.replaceAll(/\{(\w+)\}/g, (match, key: string) => vars[key] ?? match);
}

function rich(value: string): string {
  const escaped = esc(fill(value));
  return escaped.replaceAll(/https:\/\/[^\s<]+/g, (url) => {
    const clean = url.replace(/[.,)。）)]+$/u, '');
    const trail = url.slice(clean.length);
    return `<a href="${clean}">${clean}</a>${trail}`;
  });
}

function t(text: Text, tag = 'span', extraClass = ''): string {
  const extra = extraClass ? ` ${extraClass}` : '';
  return `<${tag} class="t t-en${extra}">${rich(text.en)}</${tag}><${tag} class="t t-zh${extra}">${rich(text.zh)}</${tag}><${tag} class="t t-de${extra}">${rich(text.de)}</${tag}>`;
}

export function isLiveUrl(url: string): boolean {
  const value = url.trim();
  if (!/^https:\/\/.+/i.test(value)) return false;
  const lower = value.toLowerCase();
  if (lower.includes('example.com') || lower.includes('placeholder') || lower.includes('todo')) return false;
  if (lower === 'https://polar.sh' || lower === 'https://polar.sh/') return false;
  return true;
}

function bootScript(): string {
  const mode = JSON.stringify(siteConfig.defaultLocale);
  const key = JSON.stringify(siteConfig.storageKey);
  return `<script>(function(){var mode=${mode};var key=${key};var saved=null;try{saved=localStorage.getItem(key);}catch(e){saved=null;}var nav=(navigator.language||"en").toLowerCase();var lang=saved==="en"||saved==="zh"||saved==="de"?saved:mode==="zh"||mode==="en"||mode==="de"?mode:nav.indexOf("zh")===0?"zh":nav.indexOf("de")===0?"de":"en";var root=document.documentElement;root.dataset.lang=lang;root.lang=lang==="zh"?"zh-Hans":lang==="de"?"de":"en";root.dataset.storageKey=key;var ua=navigator.userAgent||"";var plat=navigator.platform||"";root.dataset.os=(/Windows/i.test(ua)||/Win/i.test(plat))?"windows":"macos";var nodes=document.querySelectorAll("[data-en][data-zh][data-de]");for(var i=0;i<nodes.length;i++){var node=nodes[i];var value=node.getAttribute(lang==="zh"?"data-zh":lang==="de"?"data-de":"data-en");if(!value)continue;if(node.tagName==="TITLE")node.textContent=value;else if(node.hasAttribute("content"))node.setAttribute("content",value);else if(node.hasAttribute("data-aria"))node.setAttribute("aria-label",value);}})();</script>`;
}

function metaPair(name: string, text: Text, attrName = 'name'): string {
  return `<meta ${attrName}="${esc(name)}" content="${esc(text.en)}" data-en="${esc(text.en)}" data-zh="${esc(text.zh)}" data-de="${esc(text.de)}" />`;
}

function eyeSvg(prefix: string): string {
  return `<svg class="eye-svg" viewBox="0 0 200 124" aria-hidden="true">
    <defs>
      <clipPath id="${prefix}-clip"><ellipse cx="100" cy="64" rx="88" ry="46"/></clipPath>
      <radialGradient id="${prefix}-iris" cx="42%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#8fd0de"/>
        <stop offset="48%" stop-color="#19747D"/>
        <stop offset="100%" stop-color="#143f48"/>
      </radialGradient>
    </defs>
    <ellipse cx="100" cy="64" rx="96" ry="54" fill="none" stroke="rgba(255,255,255,0.94)" stroke-width="8"/>
    <ellipse cx="100" cy="64" rx="96" ry="54" fill="none" stroke="rgba(20,36,40,0.88)" stroke-width="3.5"/>
    <g clip-path="url(#${prefix}-clip)">
      <rect width="200" height="124" fill="#f6f3ec"/>
      <circle cx="100" cy="64" r="30" fill="url(#${prefix}-iris)"/>
      <circle cx="100" cy="64" r="13.5" fill="#14181c"/>
      <ellipse cx="92" cy="56" rx="6" ry="4" fill="#ffffff"/>
      <rect class="lid-upper" x="0" y="-72" width="200" height="100" fill="#24302c"/>
      <rect class="lid-lower" x="0" y="100" width="200" height="64" fill="#24302c"/>
    </g>
  </svg>`;
}

function frogSvg(): string {
  return `<svg class="frog-svg" viewBox="0 0 200 180" aria-hidden="true">
    <ellipse cx="100" cy="164" rx="48" ry="8" fill="rgba(20,40,44,0.16)"/>
    <ellipse cx="70" cy="68" rx="28" ry="28" fill="#e8f8d6" stroke="#215c30" stroke-width="6"/>
    <ellipse cx="130" cy="68" rx="28" ry="28" fill="#e8f8d6" stroke="#215c30" stroke-width="6"/>
    <circle cx="73" cy="70" r="7" fill="#1b1f1c"/>
    <circle cx="133" cy="70" r="7" fill="#1b1f1c"/>
    <circle cx="70" cy="67" r="2.2" fill="#ffffff"/>
    <circle cx="130" cy="67" r="2.2" fill="#ffffff"/>
    <ellipse cx="100" cy="112" rx="64" ry="48" fill="#67c16a" stroke="#215c30" stroke-width="6"/>
    <ellipse cx="100" cy="124" rx="36" ry="24" fill="#e8f8d6"/>
    <path d="M84 118 Q100 132 116 118" fill="none" stroke="#215c30" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`;
}

function brandMark(): string {
  return `<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
    <path d="M5 19C5 11 10 6 16 6s11 5 11 13" fill="none" stroke="#FFAE64" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M3 19c6 5 20 5 26 0" fill="none" stroke="#FFAE64" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="16" cy="27.5" r="2.4" fill="#FFAE64"/>
  </svg>`;
}

function header(): string {
  const { nav } = siteConfig.copy;
  return `<a class="skip" href="#content">${t(nav.skip)}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/">
        ${brandMark()}
        <span class="brand-name">${esc(siteConfig.copy.brand)}</span>
      </a>
      <nav class="nav-links" aria-label="${esc(nav.aria.en)}" data-aria="true" data-en="${esc(nav.aria.en)}" data-zh="${esc(nav.aria.zh)}" data-de="${esc(nav.aria.de)}">
        <a class="only-d" href="/#features">${t(nav.features)}</a>
        <a class="only-d" href="/#about">${t(nav.about)}</a>
        <a href="/#pricing">${t(nav.pricing)}</a>
        <a class="only-d" href="/#why17">${t(nav.evidence)}</a>
        <a href="/#download">${t(nav.download)}</a>
      </nav>
      <div class="header-tools">
        <div class="lang" role="group">
          <span class="sr">${t(nav.langGroup)}</span>
          <button type="button" data-set-lang="zh" aria-pressed="false">中文</button>
          <button type="button" data-set-lang="en" aria-pressed="false">EN</button>
          <button type="button" data-set-lang="de" aria-pressed="false">DE</button>
        </div>
      </div>
    </div>
  </header>
  <p id="lang-status" class="sr" aria-live="polite"></p>
  <p id="copy-toast" class="toast" role="status" hidden data-en="${esc(siteConfig.copy.hero.copied.en)}" data-zh="${esc(siteConfig.copy.hero.copied.zh)}" data-de="${esc(siteConfig.copy.hero.copied.de)}"></p>`;
}

function footer(): string {
  const { footer, disclaimer, noticeTitle } = siteConfig.copy;
  return `<footer class="site-footer">
    <div class="wrap">
      <section class="disclaimer" id="notice">
        <h2>${t(noticeTitle)}</h2>
        ${t(disclaimer, 'p')}
      </section>
      <div class="footer-row">
        <nav class="footer-links">
          <a href="/privacy/">${t(footer.privacy)}</a>
          <a href="/terms/">${t(footer.terms)}</a>
          <a href="/imprint/">${t(footer.imprint)}</a>
        </nav>
        <p class="rights">${t(footer.rights)}</p>
      </div>
    </div>
  </footer>`;
}

function firstSentence(value: string): { lead: string; rest: string } {
  const mark = value.includes('？') ? '？' : '?';
  const at = value.indexOf(mark);
  if (at < 0) return { lead: value, rest: '' };
  return { lead: value.slice(0, at + mark.length), rest: value.slice(at + mark.length) };
}

function cell(value: Text): string {
  const { yes, no } = siteConfig.copy.pricing;
  if (value.en === '✓' && value.zh === '✓' && value.de === '✓') {
    return `<span class="mark yes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sr">${t(yes)}</span></span>`;
  }
  if (value.en === '—' && value.zh === '—' && value.de === '—') {
    return `<span class="mark dash">—<span class="sr">${t(no)}</span></span>`;
  }
  return t(value);
}

function promiseIcon(name: string): string {
  const stroke =
    'fill="none" stroke="#FFAE64" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const paths: Record<string, string> = {
    camera: `<path ${stroke} d="M5 13.2h8.6L16 10h9.2a1 1 0 0 1 1 1v11.2a1 1 0 0 1-1 1H6.2a1 1 0 0 1-1-1V13.2z"/><circle ${stroke} cx="13.2" cy="17.2" r="2.4"/><path ${stroke} d="M6.2 26.2 25.8 6.2"/>`,
    eye: `<path ${stroke} d="M4 16s4.2-6.2 12-6.2S28 16 28 16s-4.2 6.2-12 6.2S4 16 4 16z"/><circle ${stroke} cx="16" cy="16" r="2.3"/><path ${stroke} d="M6.2 25.8 25.8 6.2"/>`,
    lock: `<rect ${stroke} x="5" y="8" width="22" height="12.4" rx="1.6"/><path ${stroke} d="M3.4 23.4h25.2"/><rect ${stroke} x="13" y="11" width="6" height="4.2" rx="0.8"/><path ${stroke} d="M14.3 11V9.7a1.7 1.7 0 0 1 3.4 0V11"/>`,
    bell: `<path ${stroke} d="M16 6.2a4.8 4.8 0 0 1 4.8 4.8v3.1c0 .7.3 1.4.8 1.9l1.5 2.2H8.9l1.5-2.2c.5-.5.8-1.2.8-1.9V11a4.8 4.8 0 0 1 4.8-4.8z"/><path ${stroke} d="M13.6 19.2a2.4 2.4 0 0 0 4.8 0"/><path ${stroke} d="M6.2 25.8 25.8 6.2"/>`,
  };
  return `<svg class="promise-icon" viewBox="0 0 32 32" aria-hidden="true">${paths[name] ?? ''}</svg>`;
}

function promises(): string {
  const { promises: block } = siteConfig.copy;
  const cards = block.items
    .map(
      (item) => `<article class="promise-card">
        ${promiseIcon(item.icon)}
        <h3>${t(item.title)}</h3>
        <p>${t(item.body)}</p>
      </article>`,
    )
    .join('');
  return `<section class="promises" id="promises">
    <div class="wrap">
      <p class="kicker">${t(block.kicker)}</p>
      <h2>${t(block.title)}</h2>
      <div class="promise-grid">${cards}</div>
    </div>
  </section>`;
}

function hero(): string {
  const { hero, stage } = siteConfig.copy;
  const lines = stage.lines.en
    .map((line, index) => {
      const zh = stage.lines.zh[index] ?? '';
      const de = stage.lines.de[index] ?? '';
      return `<li>${t({ en: line, zh, de })}</li>`;
    })
    .join('');
  return `<section class="hero-section" id="top">
    <div class="wrap hero">
      <div class="hero-copy">
        <p class="kicker">${t(hero.eyebrow)}</p>
        <h1>${t(hero.title)}</h1>
        ${t(hero.open, 'p', 'lede')}
        <div class="cta-row">
          <a class="btn btn-amber only-d" href="/#features">${t(hero.seeHow)}</a>
          <button type="button" class="btn btn-amber only-m js-copy-link">${t(hero.copyLink)}</button>
          ${
            downloadsLive()
              ? `<p class="soon-line"><span class="dot" aria-hidden="true"></span><a href="/#download">${t(hero.available)}</a></p>`
              : `<p class="soon-line"><span class="dot" aria-hidden="true"></span>${t(hero.pending)} · macOS / Windows</p>`
          }
        </div>
        <p class="hero-note">${t(hero.note)}</p>
      </div>
      <div class="stage" id="stage">
        <div class="stage-card">
          <div class="stage-top">
            <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="stage-name">${t(stage.title)}</span>
          </div>
          <div class="stage-screen">
            <div class="note" id="note"><ul>${lines}</ul></div>
            <svg class="rings" viewBox="0 0 300 220" aria-hidden="true">
              <circle cx="300" cy="220" r="196" fill="none" stroke="#FFAE64" stroke-opacity="0.10" stroke-width="1.5"/>
              <circle cx="300" cy="220" r="160" fill="none" stroke="#FFAE64" stroke-opacity="0.17" stroke-width="1.5"/>
              <circle cx="300" cy="220" r="124" fill="#FFAE64" fill-opacity="0.07" stroke="#FFAE64" stroke-opacity="0.28" stroke-width="1.5"/>
            </svg>
            <div class="beat">
              <svg class="beat-svg" viewBox="0 0 160 118" role="img">
                <title>${esc(stage.beatLabel.en)} / ${esc(stage.beatLabel.zh)}</title>
                <ellipse class="halo" cx="80" cy="59" rx="76" ry="52" fill="none" stroke="#FFAE64" stroke-width="2"/>
                <g class="lid">
                  <path d="M16 59C44 24 116 24 144 59C116 94 44 94 16 59Z" fill="#F6F0E8" stroke="#FFAE64" stroke-width="4" stroke-linejoin="round"/>
                  <circle cx="80" cy="59" r="22" fill="#6D4BC4"/>
                  <circle cx="80" cy="59" r="10" fill="#16111F"/>
                  <circle cx="87" cy="52" r="4.5" fill="#FFFFFF"/>
                </g>
                <path class="shut" d="M16 59C44 78 116 78 144 59" fill="none" stroke="#FFAE64" stroke-width="5" stroke-linecap="round"/>
              </svg>
              <span class="beat-label">${t(stage.beatLabel)}</span>
            </div>
            <div class="pet" id="hero-pet">${frogSvg()}<span>${t(stage.animalPreview)}</span></div>
          </div>
        </div>
        <div class="stage-tools">
          <button type="button" class="tool" id="motion-toggle" aria-pressed="false">
            <span class="when-playing">${t(stage.pauseBeat)}</span>
            <span class="when-paused">${t(stage.resumeBeat)}</span>
          </button>
          <button type="button" class="tool" id="blink-once">${t(stage.blink)}</button>
          <button type="button" class="tool" id="play-blur">${t(stage.blur)}</button>
          <button type="button" class="tool switch" id="animal-switch" role="switch" aria-checked="false">
            <span>${t(stage.animals)} · </span>
            <span class="when-off">${t(stage.off)}</span>
            <span class="when-on">${t(stage.on)}</span>
          </button>
        </div>
        <p class="stage-caption">${t(stage.caption)}</p>
      </div>
    </div>
  </section>`;
}

function features(): string {
  const { features: block } = siteConfig.copy;
  const cards = block.items
    .map((item) => {
      const art = item.index === '01' ? eyeSvg('feat') : item.index === '02' ? blurArt() : animalArt();
      const note = item.index === '03' ? `<p class="animal-note">${t(siteConfig.copy.hero.animal)}</p>` : '';
      return `<article class="feature feature-${esc(item.index)}">
        <div class="feature-art">${art}</div>
        <p class="index">${esc(item.index)}</p>
        <h3>${t(item.title)}</h3>
        ${t(item.body, 'p')}
        ${note}
      </article>`;
    })
    .join('');
  return `<section class="band" id="features">
    <div class="wrap">
      <h2>${t(block.title)}</h2>
      <div class="feature-grid">${cards}</div>
    </div>
  </section>`;
}

function blurArt(): string {
  return `<svg class="mini" viewBox="0 0 160 96" aria-hidden="true">
    <rect x="10" y="14" width="140" height="68" rx="14" fill="#ffffff" stroke="#8fb8b4" stroke-width="2"/>
    <g opacity="0.35">
      <rect x="26" y="30" width="84" height="7" rx="3.5" fill="#1f8a94"/>
      <rect x="26" y="44" width="108" height="7" rx="3.5" fill="#1f8a94"/>
      <rect x="26" y="58" width="62" height="7" rx="3.5" fill="#1f8a94"/>
    </g>
    <g>
      <rect x="24" y="28" width="84" height="7" rx="3.5" fill="#7aa9a6"/>
      <rect x="24" y="42" width="108" height="7" rx="3.5" fill="#1f8a94" opacity="0.55"/>
      <rect x="24" y="56" width="62" height="7" rx="3.5" fill="#7aa9a6"/>
    </g>
  </svg>`;
}

function animalArt(): string {
  return `<div class="mini-pets" aria-hidden="true">${frogSvg()}</div>`;
}

function about(): string {
  const { about: block } = siteConfig.copy;
  const en = firstSentence(block.statement.en);
  const zh = firstSentence(block.statement.zh);
  const de = firstSentence(block.statement.de);
  return `<section class="band" id="about">
    <div class="wrap about-wrap">
      ${t({ en: en.lead, zh: zh.lead, de: de.lead }, 'h2', 'about-lead')}
      ${t({ en: en.rest, zh: zh.rest, de: de.rest }, 'p', 'about-rest')}
    </div>
  </section>`;
}

function rhythmBar(kind: 'read' | 'rest' | 'talk'): string {
  const paths = {
    read: '<path d="M89 9v22M267 9v22M444 9v22M622 9v22" stroke="#B7A3F0" stroke-width="5" stroke-linecap="round"/><path d="M782 15v10" stroke="#B7A3F0" stroke-width="5" stroke-linecap="round"/>',
    rest: '<path d="M24 9v22M71 9v22M118 9v22M165 9v22M212 9v22M259 9v22M306 9v22M353 9v22M400 9v22M447 9v22M494 9v22M541 9v22M588 9v22M635 9v22M682 9v22M729 9v22M776 9v22" stroke="#FFAE64" stroke-width="5" stroke-linecap="round"/>',
    talk: '<path d="M15 9v22M46 9v22M77 9v22M108 9v22M138 9v22M169 9v22M200 9v22M231 9v22M262 9v22M292 9v22M323 9v22M354 9v22M385 9v22M415 9v22M446 9v22M477 9v22M508 9v22M538 9v22M569 9v22M600 9v22M631 9v22M662 9v22M692 9v22M723 9v22M754 9v22M785 9v22" stroke="#B7A3F0" stroke-width="5" stroke-linecap="round"/>',
  } as const;
  const fill = kind === 'rest' ? '#33243A' : '#221A30';
  return `<svg class="rhythm" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="40" rx="10" fill="${fill}"/>${paths[kind]}</svg>`;
}

function evidence(): string {
  const { evidence: block } = siteConfig.copy;
  const first = block.papers[0];
  const rest = block.papers.slice(1);
  const cards = rest
    .map(
      (paper) => `<article class="paper">
        <a href="${esc(paper.href)}">${esc(paper.name)} · PMID ${esc(paper.pmid)}</a>
        ${t(paper.finding, 'p')}
      </article>`,
    )
    .join('');
  const link = first
    ? `<a href="${esc(first.href)}">${esc(first.name)}, PMID ${esc(first.pmid)}</a>`
    : '';
  return `<section class="band" id="why17">
    <div class="wrap">
      <p class="kicker">${t(block.kicker)}</p>
      <h2>${t(block.title)}</h2>
      ${t(block.whyLead, 'p')}
      <div class="rhythms">
        <div class="rhythm-row"><div class="rhythm-label">${t(block.readLabel)} <strong>4.5</strong> ${t(block.perMin)}</div>${rhythmBar('read')}</div>
        <div class="rhythm-row is-rest"><div class="rhythm-label">${t(block.restLabel)} <strong>17</strong> ${t(block.perMin)}</div>${rhythmBar('rest')}</div>
        <div class="rhythm-row"><div class="rhythm-label">${t(block.talkLabel)} <strong>26</strong> ${t(block.perMin)}</div>${rhythmBar('talk')}</div>
      </div>
      <p class="chart-note">${t(block.chartNote)} ${link}. ${t(block.note)}</p>
      <div class="refs">
        <h3>${t(block.refsTitle)}</h3>
        ${t(block.refsLead, 'p')}
      </div>
      <div class="paper-grid">${cards}</div>
    </div>
  </section>`;
}

function pricing(): string {
  const { pricing: block } = siteConfig.copy;
  const singleLive = isLiveUrl(siteConfig.pricing.single.checkoutUrl);
  const familyLive = isLiveUrl(siteConfig.pricing.family.checkoutUrl);
  const buy = (live: boolean, url: string, label: Text, soon: Text) =>
    live
      ? `<a class="btn btn-primary" href="${esc(url.trim())}">${t(label)}</a>`
      : `<p class="soon">${t(soon)}</p>`;
  const rows = block.rows
    .map(
      (row) => `<div class="compare-row" role="row">
        <div class="feat" role="rowheader">${t(row.label)}</div>
        <div class="basic" role="cell">${cell(row.basic)}</div>
        <div class="pro" role="cell">${cell(row.pro)}</div>
      </div>`,
    )
    .join('');
  return `<section class="band band-mint" id="pricing">
    <div class="wrap">
      <p class="kicker">${t(block.kicker)}</p>
      <h2>${t(block.title)}</h2>
      <p class="lead">${t(block.lead)}</p>
      <div class="trial">
        <h3>${t(block.trialTitle)}</h3>
        ${t(block.trial, 'p')}
      </div>
      <div class="plans">
        <article class="plan">
          <h3>${t(block.freeName)}</h3>
          <p class="price">${t(block.freePrice)}</p>
          <p class="plan-meta">${t(block.freeDetail)}</p>
          <p class="soon">${t(block.included)}</p>
          ${
            downloadsLive()
              ? `<a class="status-pill" href="/#download">${t(siteConfig.copy.download.getDesktop)}</a>`
              : `<p class="status-pill">${t(siteConfig.copy.hero.pending)}</p>`
          }
        </article>
        <article class="plan plan-pay plan-featured">
          <h3>${t(block.singleName)}</h3>
          <p class="price">${esc(siteConfig.pricing.single.eur)}</p>
          <p class="price-alt">${esc(siteConfig.pricing.single.usd)}</p>
          <p class="plan-meta">${t(block.oneDevice)} · ${t(block.oneTime)}</p>
          ${buy(singleLive, siteConfig.pricing.single.checkoutUrl, block.buySingle, block.checkoutSoon)}
        </article>
        <article class="plan plan-pay">
          <h3>${t(block.familyName)}</h3>
          <p class="price">${esc(siteConfig.pricing.family.eur)}</p>
          <p class="price-alt">${esc(siteConfig.pricing.family.usd)}</p>
          <p class="plan-meta">${t(block.threeDevices)} · ${t(block.perDevice)}</p>
          ${buy(familyLive, siteConfig.pricing.family.checkoutUrl, block.buyFamily, block.checkoutSoon)}
        </article>
      </div>
      <h3 class="table-title" id="compare-title">${t(block.tableTitle)}</h3>
      <div class="compare" role="table" aria-labelledby="compare-title">
        <div class="compare-row compare-head" role="row">
          <div class="feat" role="columnheader"></div>
          <div class="basic" role="columnheader">${t(block.colBasic)}</div>
          <div class="pro" role="columnheader">${t(block.colPro)}<span class="pro-note">${t(block.proTrial)}</span></div>
        </div>
        ${rows}
      </div>
      <p class="fine">${t(block.fine)}</p>
      ${download()}
    </div>
  </section>`;
}

function downloadPill(url: string, title: Text, file: string): string {
  const live = isLiveUrl(url);
  const label = t({
    en: `${title.en} · ${file}`,
    zh: `${title.zh} · ${file}`,
    de: `${title.de} · ${file}`,
  });
  return live
    ? `<a class="status-pill" href="${esc(url.trim())}">${label}</a>`
    : `<span class="status-pill">${label}</span>`;
}

function downloadsLive(): boolean {
  return isLiveUrl(siteConfig.downloads.macosUrl) || isLiveUrl(siteConfig.downloads.windowsUrl);
}

function linkedPhrase(text: Text, href: string): string {
  return `<a href="${esc(href)}">${t(text)}</a>`;
}

function download(): string {
  const { download: block } = siteConfig.copy;
  const { macosIntelUrl, releaseNotesUrl } = siteConfig.downloads;
  const live = downloadsLive();
  const notes =
    live && isLiveUrl(releaseNotesUrl)
      ? `<p class="dl-note">${t(block.unsignedBefore)}${linkedPhrase(block.releaseLink, releaseNotesUrl.trim())}${t(block.unsignedAfter)}</p>`
      : '';
  const help = live ? '' : `${t(block.pendingHelp)} `;
  return `<div class="download-merge" id="download">
    <div>
      <h3>${t(block.title)}</h3>
      <p>${t(block.lead)} ${help}${t(block.mobile)}</p>
    </div>
    <div class="dl-side">
      <div class="dl-pills">
        ${downloadPill(siteConfig.downloads.macosUrl, block.macTitle, block.macFile)}
        ${downloadPill(macosIntelUrl, block.intelLink, block.macFile)}
        ${downloadPill(siteConfig.downloads.windowsUrl, block.winTitle, block.winFile)}
      </div>
      ${notes}
    </div>
  </div>`;
}

function faq(): string {
  const { faq: block } = siteConfig.copy;
  const items = block.items
    .map((item, index) => {
      const body = item.a.map((para) => t(para, 'p')).join('');
      const open = index === 0 ? ' open' : '';
      return `<details class="faq"${open}>
        <summary>${t(item.q)}</summary>
        <div class="faq-body">${body}</div>
      </details>`;
    })
    .join('');
  return `<section class="band" id="faq">
    <div class="wrap narrow">
      <p class="kicker">${t(block.kicker)}</p>
      <h2>${t(block.title)}</h2>
      <div class="faq-list">${items}</div>
    </div>
  </section>`;
}

function home(): string {
  return `${header()}
  <main id="content">
    ${hero()}
    ${promises()}
    ${about()}
    <div class="light-band">
      ${features()}
      ${pricing()}
      ${faq()}
    </div>
    ${evidence()}
  </main>
  ${footer()}`;
}

function blocks(list: readonly { heading: Text; paragraphs: readonly Text[] }[]): string {
  return list
    .map(
      (block) => `<section class="legal-block">
        <h2>${t(block.heading)}</h2>
        ${block.paragraphs.map((para) => t(para, 'p')).join('')}
      </section>`,
    )
    .join('');
}

function fieldValue(kind: 'text' | 'email', value: Text): string {
  if (kind === 'email') {
    const address = siteConfig.contactEmail;
    return `<a href="mailto:${esc(address)}">${t({ en: address, zh: address, de: address })}</a>`;
  }
  return t(value);
}

function imprintList(): string {
  const rows = siteConfig.imprintFields
    .map((row) => `<div><dt>${t(row.label)}</dt><dd>${fieldValue(row.kind, row.value)}</dd></div>`)
    .join('');
  return `<dl class="imprint-list">${rows}</dl>`;
}

function privacyPage(): string {
  const { legal } = siteConfig.copy;
  return `${header()}
  <main id="content" class="legal">
    <div class="wrap narrow">
      <h1>${t(siteConfig.copy.pages.privacy.title)}</h1>
      ${t(legal.privacyIntro, 'p')}
      ${blocks(legal.privacy)}
      <section class="legal-block">
        <h2>${t(legal.contactTitle)}</h2>
        <p><a href="mailto:${esc(siteConfig.contactEmail)}">${esc(siteConfig.contactEmail)}</a></p>
      </section>
    </div>
  </main>
  ${footer()}`;
}

function termsPage(): string {
  return `${header()}
  <main id="content" class="legal">
    <div class="wrap narrow">
      <h1>${t(siteConfig.copy.pages.terms.title)}</h1>
      ${blocks(siteConfig.copy.legal.terms)}
    </div>
  </main>
  ${footer()}`;
}

function imprintPage(): string {
  const { legal } = siteConfig.copy;
  return `${header()}
  <main id="content" class="legal">
    <div class="wrap narrow">
      <h1>${t(legal.imprintTitle)}</h1>
      ${t(legal.imprintLead, 'p')}
      ${imprintList()}
      <p class="imprint-note">${t(legal.imprintLater)}</p>
    </div>
  </main>
  ${footer()}`;
}

function jsonLd(): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'BlinkBell',
    alternateName: '眨眼铃',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'macOS, Windows',
    url: `${siteConfig.domain}/`,
    offers: [
      { '@type': 'Offer', name: 'Basic', price: '0', priceCurrency: 'EUR' },
      { '@type': 'Offer', name: 'Single', price: '5.99', priceCurrency: 'EUR' },
      { '@type': 'Offer', name: 'Family 3-Pack', price: '11.99', priceCurrency: 'EUR' },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

export function renderHead(page: PageId): string {
  const meta = siteConfig.copy.pages[page];
  const url = `${siteConfig.domain}${meta.path}`;
  const image = `${siteConfig.domain}/og.png`;
  return `<title data-en="${esc(meta.title.en)}" data-zh="${esc(meta.title.zh)}" data-de="${esc(meta.title.de)}">${esc(meta.title.en)}</title>
    ${metaPair('description', meta.description)}
    <link rel="canonical" href="${esc(url)}" />
    <meta name="theme-color" content="#16111F" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    ${metaPair('og:title', meta.title, 'property')}
    ${metaPair('og:description', meta.description, 'property')}
    <meta property="og:locale" content="en_US" />
    <meta property="og:locale:alternate" content="zh_CN" />
    <meta property="og:locale:alternate" content="de_AT" />
    <meta name="twitter:card" content="summary_large_image" />
    ${metaPair('twitter:title', meta.title)}
    ${metaPair('twitter:description', meta.description)}
    <meta name="twitter:image" content="${esc(image)}" />
    ${page === 'home' ? jsonLd() : ''}
    ${bootScript()}`;
}

export function renderBody(page: PageId): string {
  if (page === 'privacy') return privacyPage();
  if (page === 'terms') return termsPage();
  if (page === 'imprint') return imprintPage();
  return home();
}
