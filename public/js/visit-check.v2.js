/* wine.ru | Load with defer after the site's analytics bootstrap. */
(() => {
  'use strict';
  const script = document.currentScript;
  if (!script) return;
  const options = script.dataset;
  const params = new URLSearchParams(location.search);
  // Always exclude Maps, even when an older installation tag is still cached.
  const excluded = new Set(['maps', ...(options.skipMedium || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean)]);
  for (const [key, value] of params) {
    if (key.toLowerCase() === 'utm_medium' && excluded.has(value.trim().toLowerCase())) return;
  }
  // Some links have no medium tag. Use the referrer only when it clearly identifies Maps.
  if (document.referrer) {
    try {
      const from = new URL(document.referrer);
      const host = from.hostname.toLowerCase();
      if (/^(?:www\.)?maps\.yandex\.(?:ru|com|by|kz|uz|com\.tr)$/.test(host)) return;
      if (/^(?:www\.|m\.)?(?:yandex\.(?:ru|com|by|kz|uz|com\.tr)|ya\.ru)$/.test(host)
        && /^\/maps(?:\/|$)/i.test(from.pathname)) return;
    } catch { /* An unreadable referrer leaves the UTM rules in effect. */ }
  }
  const source = (params.get('utm_source') || '').trim().toLowerCase();
  const sources = (options.sources || 'yandex,ya').toLowerCase().split(',').map(s => s.trim());
  if (!source || !sources.includes(source) || document.getElementById('bm-visit')) return;
  if (!window.PointerEvent || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;

  const counter = Number(options.counter);
  const threshold = Math.min(100, Math.max(1, Number(options.threshold) || 95));
  const sessionKey = 'bm_visit_passed_v1';
  try {
    if (sessionStorage.getItem(sessionKey) === '1') return;
  } catch { /* Private browsing can disable storage. */ }

  function goal(name) {
    // Use the site's existing counter, including its decision to opt out.
    if (!counter || typeof window.ym !== 'function') return;
    try { window.ym(counter, 'reachGoal', name); } catch { /* Never block access on analytics. */ }
  }

  const modal = document.createElement('dialog');
  modal.id = 'bm-visit';
  modal.lang = 'ru';
  modal.dir = 'ltr';
  modal.setAttribute('aria-labelledby', 'bm-title');
  modal.innerHTML = `
    <style>
      html.bm-check-open { overflow: hidden !important; }
      #bm-visit {
        position: fixed; inset: 0; margin: auto; box-sizing: border-box;
        width: min(440px, 100vw - 32px); max-width: none; max-height: calc(100% - 24px);
        padding: clamp(24px, 6vw, 40px) clamp(18px, 6vw, 40px);
        border: 0; border-radius: 24px; color: #1b1b1c; background: #fff;
        box-shadow: 0 16px 70px rgba(0,0,0,.14);
        font: 400 16px/1.4 "ALS Hauss Next", Arial, sans-serif; text-align: center;
        color-scheme: light; overscroll-behavior: contain; user-select: none; -webkit-user-select: none;
      }
      #bm-visit * { box-sizing: border-box; }
      #bm-visit::backdrop { background: rgba(15,15,15,.54); backdrop-filter: blur(4px); }
      #bm-visit .bm-logo { display: block; width: 124px; height: auto; margin: 0 auto 18px; transform: translateX(-1%); }
      #bm-title {
        margin: 0 0 clamp(24px, 6vw, 32px);
        font: 400 clamp(23px, 6.7vw, 32px)/1.21 "ITC Avant Garde Gothic", "ALS Hauss Next", Arial, sans-serif;
        letter-spacing: -.015em; text-transform: none;
      }
      #bm-visit .bm-track {
        position: relative; display: flex; align-items: center; height: 60px; border-radius: 100px;
        background: #f0f0f0; isolation: isolate; touch-action: none; --progress: 0%;
      }
      #bm-visit .bm-track::before {
        content: ""; position: absolute; inset: 0; background: #e7e7e7;
        border-radius: inherit; clip-path: inset(0 calc(100% - var(--progress)) 0 0);
      }
      #bm-visit .bm-label {
        width: 100%; padding: 0 20px 0 60px; text-align: center; color: #1b1b1c;
        font: 400 clamp(14px, 3.8vw, 16px)/1.4 "ALS Hauss Next", Arial, sans-serif;
        pointer-events: none; z-index: 1;
      }
      #bm-visit .bm-range {
        position: absolute; inset: 0; width: 100%; height: 100%; margin: 0;
        opacity: 0; pointer-events: none;
      }
      #bm-visit .bm-range:focus-visible ~ .bm-handle {
        outline: 2px solid #575758; outline-offset: 2px;
      }
      #bm-visit .bm-lane { position: absolute; inset: 4px 56px 4px 4px; z-index: 2; }
      #bm-visit .bm-handle {
        position: absolute; display: grid; place-items: center; left: var(--progress);
        width: 52px; height: 52px; border-radius: 50%; color: #fff; background: #1b1b1c;
        touch-action: none; cursor: grab; -webkit-tap-highlight-color: transparent;
      }
      #bm-visit .bm-handle:active { cursor: grabbing; }
      #bm-visit svg { display: block; pointer-events: none; }
      #bm-visit .bm-track[data-done] .bm-label { padding: 0 60px 0 20px; }
      @media (max-width: 540px), (max-height: 420px) {
        #bm-visit { border-radius: 20px; padding-block: 28px; }
        #bm-visit .bm-logo { width: 108px; margin-bottom: 14px; }
      }
      @media (max-height: 305px) { #bm-visit .bm-logo { display: none; } }
    </style>
    <div id="bm-title">Подтвердите,<br>что вы человек</div>
    <div class="bm-track">
      <span class="bm-label" role="status">Сдвиньте вправо</span>
      <div class="bm-lane">
        <input class="bm-range" type="range" min="0" max="100" step="5" value="0" autofocus
               aria-label="Сдвиньте ползунок вправо до конца. На клавиатуре используйте стрелку вправо или End">
        <div class="bm-handle" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
            <path d="M3 12h18m-7-7 7 7-7 7"/>
          </svg>
        </div>
      </div>
    </div>`;

  const logo = new Image(1200, 800);
  logo.className = 'bm-logo';
  logo.alt = 'Белый мыс';
  logo.addEventListener('error', () => logo.remove(), { once: true });
  logo.src = options.logo || embeddedLogo();
  modal.querySelector('#bm-title').before(logo);

  if (script.nonce) modal.querySelector('style').nonce = script.nonce;

  const rail = modal.querySelector('.bm-track');
  const lane = modal.querySelector('.bm-lane');
  const handle = modal.querySelector('.bm-handle');
  const label = modal.querySelector('.bm-label');
  const range = modal.querySelector('.bm-range');
  let drag = null;
  let passed = false;

  function dismiss() {
    document.documentElement.classList.remove('bm-check-open');
    window.removeEventListener('pageshow', onRestore);
    if (modal.open) modal.close();
    modal.remove();
  }

  function draw(percent) {
    rail.style.setProperty('--progress', percent + '%');
    range.value = String(percent);
    label.style.opacity = String(Math.max(0, 1 - percent / 35));
  }

  function complete() {
    if (passed) return;
    passed = true;
    drag = null;
    window.setTimeout(dismiss, 420);
    try { sessionStorage.setItem(sessionKey, '1'); } catch { /* Continue without persistence. */ }
    draw(100);
    rail.dataset.done = '';
    label.style.opacity = '1';
    label.textContent = 'Готово';
    handle.querySelector('path').setAttribute('d', 'M4 12l5 5L20 6');
    goal('bm_gate_passed');
  }

  // A tap on the end of the track is not a drag. Keep only the current gesture in memory.
  handle.addEventListener('pointerdown', event => {
    if (passed || drag || !event.isTrusted || !event.isPrimary || event.button !== 0) return;
    const width = lane.getBoundingClientRect().width;
    if (width <= 0) return;
    event.preventDefault();
    handle.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, start: event.clientX, width, initial: range.valueAsNumber };
  });

  handle.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id || !event.isTrusted) return;
    const distance = event.clientX - drag.start;
    const percent = Math.max(0, Math.min(100, drag.initial + 100 * distance / drag.width));
    draw(percent);
    if (percent >= threshold) complete();
  });

  function reset(event) {
    if (!drag || drag.id !== event.pointerId) return;
    drag = null;
    draw(0);
  }
  handle.addEventListener('lostpointercapture', reset);
  handle.addEventListener('pointerup', reset);
  handle.addEventListener('pointercancel', reset);

  // The native range supports keyboard navigation and assistive increment/decrement actions.
  range.addEventListener('input', event => {
    if (passed || drag || !event.isTrusted) return;
    draw(range.valueAsNumber);
    if (range.valueAsNumber >= threshold) complete();
  });
  modal.addEventListener('cancel', event => event.preventDefault());
  modal.addEventListener('close', dismiss, { once: true });
  // A page restored from the back/forward cache may predate a completed check.
  function onRestore(event) {
    if (!event.persisted) return;
    try { if (sessionStorage.getItem(sessionKey) === '1') dismiss(); } catch {}
  }
  try {
    document.body.appendChild(modal);
    modal.showModal();
    window.addEventListener('pageshow', onRestore);
    if (!lane.clientWidth || !handle.clientHeight) return dismiss();
    document.documentElement.classList.add('bm-check-open');
    goal('bm_gate_shown');
  } catch { dismiss(); }
  // Original brand artwork. No request to a remote image service.
  function embeddedLogo() {
    return 'data:image/webp;base64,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';
  }
})();
