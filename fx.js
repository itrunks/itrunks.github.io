// Projects, theme, scroll effects and the red dot cursor.
(() => {
  const root = document.documentElement;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  /* ---------- project artwork (drawn, no client screenshots) ---------- */
  const box = (x, y, w, h, r, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const circle = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const path = (d, stroke, w = 3, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const rows = (y, n, c, gap = 34) => Array.from({ length: n }, (_, i) =>
    box(146, y + i * gap, 108, 26, 7, '#f3f3f5') + circle(159, y + 13 + i * gap, 6, c) + box(172, y + 7 + i * gap, 60 - (i % 3) * 9, 5, 2, '#a9abb4') + box(172, y + 16 + i * gap, 38, 4, 2, '#d2d3d9')).join('');
  const title = (t, c = '#1d1d1f') => `<text x="146" y="92" font-family="Outfit,sans-serif" font-size="17" font-weight="600" fill="${c}">${t}</text>`;

  // what each phone screen shows
  const screens = {
    map: (c) => box(138, 62, 124, 270, 0, '#e8eef0') + path('M138 150 L190 132 L210 190 L262 172', '#fff', 9) + path('M170 62 L182 135 L150 230 L165 332', '#fff', 7) +
      path('M160 270 L172 220 L205 190 L196 140 L232 112', c, 5) + circle(232, 112, 9, c, 'stroke="#fff" stroke-width="3"') + circle(160, 270, 6, '#1d1d1f') + box(146, 270, 108, 50, 10, '#fff') + box(156, 282, 70, 6, 3, '#55575f') + box(156, 296, 46, 5, 2, '#c3c5cc'),
    meal: (c) => box(138, 62, 124, 270, 0, '#fff') + title('Lunch') + circle(200, 150, 44, '#f1ece2') + circle(188, 142, 17, '#7fb069') + circle(214, 148, 15, '#f2a65a') + circle(198, 168, 14, c) +
      path('M146 126v-14h14M240 112h14v14M254 176v14h-14M160 190h-14v-14', '#1d1d1f', 2.5) + `<text x="146" y="232" font-family="Outfit,sans-serif" font-size="30" font-weight="600" fill="${c}">540</text><text x="204" y="232" font-family="Outfit,sans-serif" font-size="12" fill="#8b8d96">kcal</text>` + rows(244, 2, c, 32),
    lock: (c) => box(138, 62, 124, 270, 0, '#fff') + title('Authorise') + circle(200, 158, 42, c, 'opacity=".14"') + box(180, 150, 40, 32, 7, c) + path('M188 150v-8a12 12 0 0 1 24 0v8', c, 5) + circle(200, 165, 4, '#fff') +
      [0, 1, 2, 3, 4, 5].map((i) => circle(160 + i * 16, 226, 5, i < 4 ? '#1d1d1f' : '#d2d3d9')).join('') + box(148, 270, 104, 30, 15, '#1d1d1f') + box(180, 283, 40, 5, 2, '#fff'),
    pay: (c) => box(138, 62, 124, 270, 0, '#fff') + title('Payment') + box(148, 108, 104, 64, 10, c) + box(158, 120, 20, 14, 3, '#fff', 'opacity=".7"') + box(158, 150, 62, 5, 2, '#fff', 'opacity=".8"') + rows(186, 3, c) + box(148, 294, 104, 28, 14, '#1d1d1f') + box(182, 306, 36, 5, 2, '#fff'),
    list: (c) => box(138, 62, 124, 270, 0, '#fff') + title('Today') + box(146, 104, 50, 38, 8, c, 'opacity=".16"') + box(204, 104, 50, 38, 8, '#eef0f4') + box(154, 116, 18, 7, 3, c) + box(212, 116, 24, 7, 3, '#55575f') + rows(154, 5, c),
    chart: (c) => box(138, 62, 124, 270, 0, '#fff') + title('Tank level') + [38, 62, 48, 80, 66, 92].map((v, i) => box(149 + i * 17, 210 - v, 11, v, 4, i === 5 ? c : '#dcdde3')).join('') + rows(226, 3, c, 32),
  };
  // laptop screens for the agent projects
  const desks = {
    agent: (c) => box(80, 100, 74, 170, 0, '#232327') + [0, 1, 2, 3, 4, 5].map((i) => box(90, 116 + i * 22, 52 - (i % 2) * 12, 6, 3, i === 1 ? c : '#4a4b52')).join('') +
      path('M168 220 L192 196 L212 208 L236 162 L260 178 L304 128', c, 4) + [0, 1, 2].map((i) => box(166 + i * 50, 114, 42, 6, 3, '#55575f')).join('') + box(166, 236, 140, 6, 3, '#3a3b41') + box(166, 250, 100, 6, 3, '#3a3b41'),
    graph: (c) => path('M118 185 L170 140 L232 172 L282 128 M170 140 L178 228 L244 232 L232 172 M244 232 L292 205', '#55575f', 2.5) +
      [[118, 185, 13], [170, 140, 18], [232, 172, 22], [282, 128, 13], [178, 228, 13], [244, 232, 16], [292, 205, 11]].map(([x, y, r], i) => circle(x, y, r, i % 3 === 2 ? c : '#232327', `stroke="${c}" stroke-width="2.5"`)).join(''),
  };
  const art = (kind, c, bg) => {
    const shadow = `<ellipse cx="200" cy="318" rx="${desks[kind] ? 150 : 80}" ry="9" fill="#000" opacity=".14"/>`;
    const device = desks[kind]
      ? box(68, 88, 264, 196, 12, '#0c0c0e') + box(78, 98, 244, 176, 4, '#161619') + desks[kind](c) + `<path d="M40 286h320l-12 16a10 10 0 0 1-8 4H60a10 10 0 0 1-8-4z" fill="#c9cbd0"/>`
      : box(130, 46, 140, 290, 26, '#141416') + screens[kind](c).replace('rx="0"', 'rx="18"') + box(178, 60, 44, 13, 7, '#141416');
    return `<svg viewBox="0 0 400 344" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${box(0, 0, 400, 344, 0, bg)}${circle(330, 56, 92, '#fff', 'opacity=".28"')}${circle(58, 300, 70, c, 'opacity=".14"')}${shadow}${device}</svg>`;
  };

  /* ---------- projects ---------- */
  const CATS = { all: 'All', ios: 'iOS', ai: 'AI & Agents', bank: 'Banking & Payments', cross: 'Cross-platform' };
  const P = [
    { name: 'Cartrack Fleet', cats: ['ios'], art: ['map', '#e8456b', '#dfe7ea'], co: 'Cartrack', kind: 'Lead iOS Engineer', when: '2023 – Now',
      desc: 'Fleet management app with live maps and live-vision video, 99.96% crash-free.',
      about: 'A fleet management and vehicle tracking app. I lead the iOS team for its 3,000+ file modular Swift codebase, and own planning, code review, mentoring and every App Store submission.',
      points: ['Refactored the app into separate API, framework, library, security and signal modules on RxSwift MVVM, with consistent error handling across networking.',
        'Own live-vision video: live HLS on AVPlayer, tuned for faster startup and fewer stalls, kept close to the live edge.',
        'Built recovery for failed streams and network changes with automatic retry and reconnect.',
        'Raised stability to a 99.96% crash-free rate by triaging production crashes and fixing leaks and retain cycles with Instruments.',
        'Built the CI/CD pipeline end to end with fastlane, GitLab CI and GitLab/Slack webhooks, including multi-brand white-label targets.',
        'Maintain the security module: obfuscation, certificate pinning, Keychain, encryption and jailbreak detection.',
        'Improved map performance by lazy-loading map content; introduced Claude Code with engineer review of every change.'],
      tags: ['Swift', 'RxSwift', 'AVPlayer / HLS', 'MapKit', 'fastlane', 'GitLab CI', 'Crashlytics'],
      links: [['Cartrack', 'https://apps.apple.com/za/app/cartrack-gps-vehicle-fleet/id498444696'], ['Karooooo Fleet', 'https://apps.apple.com/za/app/karooooo-fleet/id1641064611']] },
    { name: 'CalorieLens', cats: ['ios', 'ai', 'cross'], art: ['meal', '#d97757', '#f1e6dc'], co: 'Personal', kind: 'AI iOS app', when: '2026',
      desc: 'Estimates calories from a meal photo with Claude vision, streamed into SwiftUI.',
      about: 'My own 0-to-1 app: take a photo of a meal and get a calorie estimate.',
      points: ['SwiftUI app (iOS 18+, iPhone and iPad) with SwiftData and Lock Screen widgets.', 'Claude vision with structured output streamed over Server-Sent Events.', 'API keys stay server-side in Firebase Cloud Functions; requests are verified with App Attest and rate-limited.', 'A companion Compose app shares a Kotlin Multiplatform module.'],
      tags: ['SwiftUI', 'SwiftData', 'Claude Vision', 'KMP'] },
    { name: 'Equity Research India', cats: ['ai'], art: ['agent', '#5ee0b5', '#dcebe4'], co: 'Open source', kind: 'Claude agent plugin', when: '2026',
      desc: 'An agent plugin with 21 skills and scheduled agents that report only what changed.',
      points: ['Agents read mail and statements and keep a private ledger.', 'Token-efficient prompts and prompt-injection-aware input handling.'],
      tags: ['Agents', 'Skills', 'Scheduling'], links: [['GitHub', 'https://github.com/itrunks/equity-research-india']] },
    { name: 'Motivo', cats: ['ai', 'cross'], art: ['graph', '#8f7bff', '#e4e1f3'], co: 'Learning project', kind: 'Grounded AI agent', when: '',
      desc: 'A React Native car-research app with a LangGraph agent that rejects uncited claims.',
      points: ['Prototype LangChain / LangGraph agent on an Ollama model.', 'Intent extraction, read-only server tools and source-attributed retrieval.', 'A validator rejects uncited claims.'],
      tags: ['LangGraph', 'RAG', 'Expo', 'Firebase'], links: [['GitHub', 'https://github.com/itrunks/motivo']] },
    { name: 'Payment module', cats: ['bank', 'ios', 'cross'], art: ['pay', '#1fa65a', '#dceadf'], co: 'Gojek', kind: 'Senior iOS Engineer', when: '2022 – 2023',
      desc: 'Credit card and digital wallet payments, built, integrated and hardened.',
      about: 'Payments work at Gojek, the ride-hailing and on-demand services app.',
      points: ['Built and integrated the payment module for credit cards and digital wallets.', 'Resolved payment defects in production.', 'Worked with QA on pre-release testing of every payment path.', 'Built cross-platform features for iOS and Android in Flutter (BLoC).'],
      tags: ['Payments', 'Swift', 'Flutter', 'BLoC'],
      links: [['Gojek', 'https://apps.apple.com/id/app/gojek/id944875099']] },
    { name: 'Consorsbank & Migros Bank', cats: ['bank', 'ios'], art: ['lock', '#2f6fd6', '#dde5f2'], co: 'Grootan', kind: 'Team lead', when: '2019 – 2022',
      desc: 'Mobile banking apps customers use to authorise logins and transactions.',
      about: 'I was team lead for mobile banking for Consorsbank (SecurePlus) and Migros Bank.',
      points: ['Designed the iOS app customers use to authorise logins and transactions.', 'Built Objective-C middleware APIs with Core Data and SQLite.', 'Migrated the codebase to Swift with both languages working side by side.'],
      tags: ['Banking', 'Objective-C → Swift', 'Core Data', 'Biometrics'] },
    { name: 'Istanbul Senin', cats: ['ios'], art: ['lock', '#e8456b', '#f3dfe4'], co: 'Grootan', kind: 'City app', when: '',
      desc: 'Login and authentication with Face ID, Touch ID and one-time-code AutoFill.',
      about: 'The smart-city app of the Istanbul Metropolitan Municipality.',
      points: ['Built the login and authentication module.', 'Face ID / Touch ID sign-in.', 'Password AutoFill and SMS one-time-code AutoFill.'],
      tags: ['Swift', 'Face ID', 'Touch ID', 'AutoFill'],
      links: [['İstanbul Senin', 'https://apps.apple.com/tr/app/i-stanbul-senin/id1534342254']] },
    { name: 'AMIL Freight', cats: ['ios'], art: ['chart', '#e88b2e', '#f2e7d8'], co: 'Vegus', kind: 'Tanker tracking', when: '2018 – 2019',
      desc: 'Live tanker tracking on MapKit with tank-level charts.',
      about: 'A tanker-tracking app I architected from scratch as lead engineer.',
      points: ['Designed the complete architecture.', 'Live tanker tracking on MapKit and tank-level charts with CorePlot.', 'Refactored and migrated the codebase from Objective-C to Swift while it kept shipping, fixing memory leaks along the way.', 'Technical lead in Scrum: sprint planning, estimation, backlog refinement, reviews and retrospectives.'],
      tags: ['Swift', 'Objective-C', 'MapKit', 'CorePlot', 'Scrum'],
      links: [['Amil Freight', 'https://apps.apple.com/us/app/amil-freight/id1340510239']] },
    { name: 'Mercan', cats: ['cross'], art: ['list', '#14a3a8', '#d9ecec'], co: 'Grootan', kind: 'Flutter app', when: '',
      desc: 'A cross-platform app delivered in Flutter.',
      points: ['Developed the app in Flutter for iOS and Android.'], tags: ['Flutter', 'iOS', 'Android'] },
    { name: 'CRM & HRM apps', cats: ['ios'], art: ['list', '#6a5be0', '#e3e1ee'], co: 'Integrass', kind: 'Technical Lead', when: '2013 – 2018',
      desc: 'Architected and built end to end, single-handed: leads, attendance and leave workflows.',
      about: 'The company’s CRM and HRM mobile apps. I was the only developer on them, from the architecture to the finished apps.',
      points: ['Designed the entire architecture on my own.', 'Developed both apps end to end.', 'Customer and lead management, employee records, attendance and leave workflows over REST APIs.', 'Also supported the PHP API configuration behind the apps.'],
      tags: ['Objective-C', 'REST', 'PHP API', 'Architecture', 'End to end'] },
  ];

  const grid = $('#grid'), filters = $('#filters'), dialog = $('#detail');
  const open = (p) => {
    $('#d-art').innerHTML = art(...p.art);
    $('#d-kind').textContent = [p.co, p.kind, p.when].filter(Boolean).join(' · ');
    $('#d-title').textContent = p.name;
    $('#d-about').textContent = p.about || p.desc;
    $('#d-points').innerHTML = p.points.map((t) => `<li>${t}</li>`).join('');
    $('#d-tags').innerHTML = p.tags.map((t) => `<span>${t}</span>`).join('');
    const links = p.links || [];
    const store = links.some(([, url]) => url.includes('apps.apple.com'));
    // App Store and GitHub links show their icon, with the name beside it
    $('#d-links').innerHTML = links.map(([name, url]) => url.includes('apps.apple.com')
      ? `<a class="store" href="${url}" target="_blank" rel="noopener" aria-label="${name} on the App Store" title="Open on the App Store"><b><i class="ic" style="--m:url(icons/appstore.svg)"></i></b>${name}</a>`
      : `<a class="btn solid" href="${url}" target="_blank" rel="noopener"><i class="ic" style="--m:url(icons/github.svg)" aria-hidden="true"></i>${name}</a>`).join('');
    $('#d-note').hidden = !store;
    root.classList.remove('dot-on');
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  const cards = P.map((p) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'w-card rv';
    b.innerHTML = `<span class="w-thumb" style="display:block">${art(...p.art)}</span><h3>${p.name}</h3><span class="w-desc">${p.desc}</span>
      <span class="w-facts mono"><span>${p.co}</span><span>${CATS[p.cats[0]]}</span><span>View project</span></span>`;
    b.addEventListener('click', () => open(p));
    grid.appendChild(b);
    return b;
  });
  const show = (cat) => {
    cards.forEach((c, i) => { c.hidden = cat !== 'all' && !P[i].cats.includes(cat); if (!c.hidden) c.classList.add('in'); });
    [...filters.children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === cat));
  };
  Object.entries(CATS).forEach(([key, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.cat = key; b.setAttribute('aria-pressed', key === 'all');
    b.innerHTML = `${label.replace('&', '&amp;')}<sup>${key === 'all' ? P.length : P.filter((p) => p.cats.includes(key)).length}</sup>`;
    b.addEventListener('click', () => show(key));
    filters.appendChild(b);
  });

  /* ---------- reveal, tabs, slider, clock ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .08 });
  $$('.rv').forEach((el) => io.observe(el));

  const tabs = $$('[role="tab"]');
  const pick = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      pick(next); next.focus();
    });
  });
  pick(tabs[0]);

  const slides = $$('.slide'), dots = $('#dots'), slider = $('#slider');
  let at = 0;
  const go = (n) => {
    at = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('on', i === at));
    [...dots.children].forEach((d, i) => d.setAttribute('aria-current', i === at));
  };
  slides.forEach((_, i) => {
    const d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', `Highlight ${i + 1}`);
    d.addEventListener('click', () => go(i)); dots.appendChild(d);
  });
  go(0);
  if (!reduce) setInterval(() => { if (!slider.matches(':hover, :focus-within') && !document.hidden) go(at + 1); }, 4500);

  // world clocks; Intl handles daylight saving
  const zones = $$('.clocks time').map((el) => {
    const timeZone = el.dataset.tz;
    return {
      el, day: el.nextElementSibling,
      time: new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      date: new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'short', day: 'numeric', month: 'short' }),
    };
  });
  const clock = () => {
    const now = new Date();
    zones.forEach((z) => { z.el.textContent = z.time.format(now); z.day.textContent = z.date.format(now); });
  };
  clock(); setInterval(clock, 1000);

  /* ---------- cursor trail of project cards ---------- */
  const stage = $('#stage');
  let lx = -999, ly = -999, n = 0;
  if (!reduce) stage.addEventListener('pointermove', (e) => {
    const b = stage.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    if (Math.hypot(x - lx, y - ly) < 74) return;
    lx = x; ly = y;
    const t = document.createElement('div');
    t.className = 'trail';
    t.style.cssText = `left:${x}px;top:${y}px;--r:${(n % 2 ? 1 : -1) * (4 + (n % 3) * 2)}deg`;
    t.innerHTML = art(...P[n++ % P.length].art);
    t.addEventListener('animationend', () => t.remove());
    stage.appendChild(t);
  });

  /* ---------- scroll: nav state and word-by-word headline ---------- */
  const lit = $('#lit'), talk = $('#talk'), top = $('#top');
  lit.innerHTML = lit.textContent.trim().split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
  const words = [...lit.children];
  const navs = $$('nav a');
  const onScroll = () => {
    top.classList.toggle('scrolled', scrollY > 30);
    const r = talk.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight * .4 - r.top) / (r.height - innerHeight), 0), 1);
    const count = Math.round(p * 1.15 * words.length);
    words.forEach((w, i) => w.classList.toggle('lit', i < count));
    let cur;
    navs.forEach((a) => { const s = $(a.getAttribute('href')); if (s.getBoundingClientRect().top < innerHeight * .4) cur = a; });
    navs.forEach((a) => a.classList.toggle('on', a === cur));
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------- journey cards fold up as they enter from below ---------- */
  const journey = $('.journey'), jCards = $$('.j-card');
  const fold = () => {
    if (reduce) return;
    const base = journey.getBoundingClientRect().top;
    jCards.forEach((c) => {
      // measured from layout, so the card's own transform does not feed back
      const p = Math.min(Math.max((innerHeight - base - c.offsetTop) / (innerHeight * .5), 0), 1);
      const e = 1 - Math.pow(1 - p, 3);
      c.style.transform = `rotateX(${((e - 1) * 78).toFixed(2)}deg) translateY(${((1 - e) * 190).toFixed(1)}px) scale(${(.9 + e * .1).toFixed(3)})`;
      c.style.opacity = (.15 + e * .85).toFixed(3);
    });
  };
  addEventListener('scroll', fold, { passive: true });
  addEventListener('resize', fold);
  fold();

  /* ---------- light / dark ---------- */
  const themeBtn = $('#theme'), meta = $('meta[name="theme-color"]');
  const stored = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
  const apply = (t) => {
    root.dataset.theme = t;
    meta.content = t === 'light' ? '#f1f1f1' : '#0f0f11';
    themeBtn.setAttribute('aria-label', `Switch to ${t === 'light' ? 'dark' : 'light'} mode`);
    dispatchEvent(new Event('themechange'));
  };
  themeBtn.addEventListener('click', () => {
    const t = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', t); } catch {}
    apply(t);
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => { if (!stored()) apply(e.matches ? 'dark' : 'light'); });
  apply(root.dataset.theme);

  if (!fine || reduce) return;

  /* ---------- red dot cursor + halftone halo ---------- */
  const canvas = $('#halo'), g = canvas.getContext('2d');
  const dot = $('#cursor'), label = dot.firstElementChild;
  const GAP = 14, R = 190;
  let x = -999, y = -999, dx = x, dy = y, hx = x, hy = y, raf = 0, accent = '';

  const drawHalo = () => {
    g.clearRect(0, 0, innerWidth, innerHeight);
    const glow = g.createRadialGradient(hx, hy, 0, hx, hy, R);
    glow.addColorStop(0, accent + '4d'); glow.addColorStop(1, accent + '00');
    g.fillStyle = glow;
    g.fillRect(hx - R, hy - R, R * 2, R * 2);
    g.fillStyle = accent;
    for (let px = Math.ceil((hx - R) / GAP) * GAP; px < hx + R; px += GAP) {
      for (let py = Math.ceil((hy - R) / GAP) * GAP; py < hy + R; py += GAP) {
        const k = 1 - Math.hypot(px - hx, py - hy) / R;
        if (k <= 0) continue;
        g.globalAlpha = k * .8;
        g.beginPath(); g.arc(px, py, .4 + k * 1.8, 0, 6.29); g.fill();
      }
    }
    g.globalAlpha = 1;
  };
  // runs only while something is still moving
  const tick = () => {
    dx += (x - dx) * .38; dy += (y - dy) * .38;
    hx += (x - hx) * .08; hy += (y - hy) * .08;
    dot.style.transform = `translate3d(${dx}px,${dy}px,0)`;
    drawHalo();
    raf = Math.abs(x - hx) + Math.abs(y - hy) > .4 ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const size = () => {
    const d = Math.min(devicePixelRatio, 2);
    canvas.width = innerWidth * d; canvas.height = innerHeight * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    wake();
  };
  // "Explore" circle on project cards, ring on anything else clickable
  const hover = (el) => {
    const card = el?.closest?.('.w-card');
    label.textContent = card ? 'Explore' : '';
    dot.classList.toggle('view', !!card);
    dot.classList.toggle('link', !card && !!el?.closest?.('a,button,summary'));
  };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || dialog.open) return;
    if (!root.classList.contains('dot-on')) { dx = hx = e.clientX; dy = hy = e.clientY; root.classList.add('dot-on'); }
    x = e.clientX; y = e.clientY;
    hover(e.target);
    wake();
  }, { passive: true });
  addEventListener('scroll', () => { if (x > -999) hover(document.elementFromPoint(x, y)); }, { passive: true });
  addEventListener('pointerdown', () => dot.classList.add('down'));
  addEventListener('pointerup', () => dot.classList.remove('down'));
  root.addEventListener('pointerleave', () => root.classList.remove('dot-on'));
  addEventListener('resize', size);
  addEventListener('themechange', () => { accent = getComputedStyle(root).getPropertyValue('--accent').trim(); wake(); });
  accent = getComputedStyle(root).getPropertyValue('--accent').trim();
  size();
})();
