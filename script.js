{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- content: edit here ---------- */
const FR = 'https://framerusercontent.com/images/', BE = 'https://www.behance.net/gallery/';
const pics = {
  orbit: 'SO57f2v9N3TnmZURElNAQjxyUc.png?scale-down-to=2048&width=5760&height=4112',
  regen: 'Hu2AnM7J2iP5ZFSBzDhlKCbBoc.png?scale-down-to=2048&width=5760&height=4072',
  athulyam: 'lfmt5f7XrzeQV8gAUkF7mEP4oVQ.png?width=1200&height=880',
  ryh: 'fEsHCcqre0FWSgYJH3lOO93ex2E.jpg?width=1400&height=934',
  school: '8nmkEU7nEiX2DF5BSVXYReZlrY.jpg?scale-down-to=2048&width=4500&height=3200',
  hospital: 'f4gIzB3HOjlwIWzykSxgsloqBk.png?width=1200&height=880',
};
const projects = [
  ['orbit', 'Orbit Pay', 'Global payments app', '252143213/Orbit-Pay-Global-Payment-App-UXUI-Case-Study'],
  ['regen', 'ReGenF', 'Second-hand marketplace', '244751461/ReGenF-Landing-Page-UIUX-Design'],
  ['athulyam', 'La Athulyam', 'Food e-commerce website', '226005251/La-Athulyam-Landing-Page-UI-UX-Design'],
  ['ryh', 'Rank You Higher', 'Digital marketing website', '199554339/Digital-Marketing-Website-UXUI-Design'],
  ['school', 'School campaigns', 'Social media posters', '214574127/Social-Media-Ad-Posters'],
  ['hospital', 'Hospital campaigns', 'Healthcare posters', '202785641/Social-Media-Creative-Posters'],
];
const services = [['Website design', 'ryh', 'athulyam'], ['App design', 'athulyam', 'orbit'], ['Ad posters', 'hospital', 'school'],
  ['Branding', 'school', 'regen'], ['Product design', 'regen', 'orbit'], ['Logos', 'orbit', 'regen']];
const skills = [
  ['Product and UX', 'User research, UX strategy, information architecture, user flows, wireframing, prototyping, design systems, responsive design, usability testing, developer handoff'],
  ['Design tools', 'Figma, FigJam, Framer, ProtoPie, Photoshop, Illustrator, Premiere Pro, Miro, Zeplin'],
  ['AI and automation', 'ChatGPT, Claude, Gemini, Lovable, Figma AI, Figma Make, Midjourney, n8n'],
  ['Development', 'HTML, CSS, React, Java, Python, SQL, Git, GitHub, VS Code, Docker, Power BI'],
  ['Creative and launch', 'Visual design, brand identity, logo design, marketing creatives, video editing, Google Play Store assets, app listing design'],
  ['Domains', 'SaaS, fintech, e-commerce, enterprise, recruitment, marketplaces'],
];
const tools = ['Figma', 'Framer', 'ProtoPie', 'Photoshop', 'Illustrator', 'Premiere Pro', 'Claude', 'ChatGPT', 'Lovable', 'n8n', 'React', 'HTML and CSS'];
/* the pills that drop into the blue panel; phones show the first 14 */
const dropWords = ['User research', 'Prototyping', 'Design systems', 'Figma', 'Claude', 'UX strategy', 'React', 'Framer', 'Usability testing', 'n8n', 'Logo design', 'Photoshop', 'ChatGPT', 'ProtoPie',
  'Wireframing', 'Illustrator', 'Brand identity', 'Lovable', 'HTML', 'CSS', 'Python', 'User flows', 'Gemini', 'Premiere Pro'];
const RYH = ['UI/UX Designer', 'Rank You Higher, full time'];
const years = {
  2026: [['Independent products', 'October 2026 to now', 'Designing and building Turf Umpire, BarberQ and a gym management app with AI-assisted development.'],
         [RYH[0], RYH[1] + ', until September', 'Published the Orbit Pay case study in July. Wrapped up with 30+ client projects and 15+ shipped web and mobile products.']],
  2025: [[...RYH, 'End-to-end product design across SaaS, fintech, e-commerce, recruitment and marketplaces: research, design systems, prototypes and developer handoff.']],
  2024: [[RYH[0], RYH[1] + ', from March', 'Started owning product design for client projects, from requirements to final handoff.'],
         ['B.E. Computer Science Engineering', 'Rathinam Technical Campus, Coimbatore', 'Graduated with a CGPA of 8.3 out of 10.']],
  2023: [['Graphic Designer', 'Hack Over Security', 'Graphic design work alongside my engineering degree.']],
  2022: [['Graphic Designer, internship', 'Stagers Crop, October to November', 'Designed digital creatives, branding assets and campaign visuals. Contributed to a 20% improvement in social media engagement and cut revision cycles by 25%.'],
         ['IT Support Intern', 'Vikram Technologies', 'An early internship during my engineering degree.']],
  2020: [['Started engineering', 'Rathinam Technical Campus, Coimbatore', 'Began a B.E. in Computer Science after finishing school in Erode.']],
};
const quotes = [
  ['Mohammad Thoufiq M', 'Senior Product Designer and mentor', 'Vasanth takes time to understand problems before designing. His research-driven mindset and dedication to creating better user experiences truly stand out.'],
  ['Jaya Bharathi B', 'UI/UX and Graphic Designer', 'Working with Vasanth was a smooth experience. He understood our requirements quickly, suggested thoughtful improvements, and delivered a clean, user-friendly design that matched our vision perfectly.'],
];

/* ---------- render ---------- */
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10"/></svg>'.repeat(2);
$$('[data-arrow]').forEach(e => e.innerHTML = arrow);
$('#projects').innerHTML = projects.map(([k, t, d, u]) => `<a class="pill" href="${BE + u}" target="_blank" rel="noopener"><figure><img class="pic" src="${FR + pics[k]}" alt="${t} design preview" loading="lazy"></figure><div class="cap"><h3>${t}</h3><p>${d}</p></div></a>`).join('');
$('#folders').innerHTML = services.map(([t, a, b]) => `<a class="folder rise" href="https://www.behance.net/vasu_unique" target="_blank" rel="noopener"><div class="fold"><svg class="back" viewBox="0 0 230 177" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14A14 14 0 0 1 14 0H82C92 0 96 6 102 14S112 26 122 26H216A14 14 0 0 1 230 40V163A14 14 0 0 1 216 177H14A14 14 0 0 1 0 163Z"/></svg>${[a, b].map(k => `<img src="${FR + pics[k]}" alt="" loading="lazy">`).join('')}<div class="front"></div></div>${t}</a>`).join('');
$('#skillList').innerHTML = skills.map(([t, d]) => `<div><dt>${t}</dt><dd>${d.startsWith('n8n') ? d : d[0].toUpperCase() + d.slice(1)}</dd></div>`).join('');
{ const row = [...tools, ...tools].map(t => `<span>${t}</span>`).join(''); $('#ticker').innerHTML = row + row.replaceAll('<span', '<span aria-hidden="true"'); }

/* ---------- text splitting ---------- */
$$('.letters').forEach(h => {
  const t = h.textContent.trim(); let i = 0;
  h.innerHTML = `<span class="sr">${t}</span><span aria-hidden="true">${t.split(/\s+/).map(w => `<span class="w">${[...w].map(c => `<span class="c" style="--i:${i++}">${c}</span>`).join('')}</span>`).join(' ')}</span>`;
});
const lit = $('.lit');
lit.innerHTML = lit.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
const litWords = $$('.w', lit);

/* ---------- reveal and count ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  seen.unobserve(e.target); e.target.classList.add('on');
  if (e.target.dataset.count && !calm) count(e.target);
}), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
$$('.letters,.rise,.pill,[data-count]').forEach(e => seen.observe(e));
function count(el) {
  const to = +el.dataset.count, d = to % 1 ? 1 : 0, t0 = performance.now();
  (function f(t) { const p = clamp((t - t0) / 1400, 0, 1); el.textContent = (to * (1 - (1 - p) ** 4)).toFixed(d); if (p < 1) requestAnimationFrame(f); })(t0);
}
/* touch screens have no hover, so folders open as they reach the middle */
if (matchMedia('(hover:none)').matches) {
  const mid = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('open', e.isIntersecting)), { rootMargin: '-30% 0px -35% 0px' });
  $$('.folder').forEach(f => mid.observe(f));
}

/* ---------- scroll-linked motion ---------- */
const pills = $$('.pill'), steps = $$('.stairs li'), line = $('#stairline'), stairs = $('#stairs');
let lastY = scrollY, push = 0;
function onScroll() {
  const vh = innerHeight; push += clamp(scrollY - lastY, -60, 60) * .0009; lastY = scrollY;
  if (calm) return;
  const l = lit.getBoundingClientRect(), p = clamp((vh * .88 - l.top) / (vh * .3 + l.height), 0, 1) * (litWords.length + 5);
  litWords.forEach((w, i) => w.style.setProperty('--p', clamp((p - i) / 5, 0, 1)));
  pills.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom > -100 && r.top < vh + 100) el.style.setProperty('--y', (clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1) * -6).toFixed(2) + '%'); });
  const s = stairs.getBoundingClientRect(), q = clamp((vh * .85 - s.top) / (vh * .55), 0, 1);
  line.style.clipPath = ''; line.parentNode.style.clipPath = `inset(-20px ${100 - q * 100}% -20px -20px)`;
  steps.forEach((li, i) => li.style.setProperty('--on', innerWidth <= 900 || q >= i / 4 + .01 ? 1 : 0));
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

/* ---------- about: opened by "More details", the menu link, or #about ---------- */
{
  const more = $('#more'), btn = $('#moreBtn'), how = { behavior: calm ? 'auto' : 'smooth' };
  const set = open => { more.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Hide details' : 'More details'; };
  const show = () => { set(true); scrollTo({ top: more.getBoundingClientRect().top + scrollY, ...how }); };
  btn.onclick = () => more.classList.contains('open') ? set(false) : show();
  $('#lessBtn').onclick = () => { set(false); btn.focus({ preventScroll: true }); btn.scrollIntoView({ block: 'center', ...how }); };
  $$('a[href="#about"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); show(); }));
  if (location.hash === '#about') show();
}

/* ---------- badge: a damped pendulum you can grab ---------- */
if (!calm) {
  const b = $('#badge'); let a = .24, v = 0, drop = -420, dv = 0, held = null, last = performance.now(), live = true;
  new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live) { last = performance.now(); requestAnimationFrame(tick); } }).observe($('.hero'));
  let raf = 0;
  function tick(t) {
    if (raf === t) return; raf = t;
    const dt = Math.min((t - last) / 1000, .032); last = t;
    if (held === null) { v += (-26 * Math.sin(a) - 1.5 * v) * dt + push; a += v * dt; }
    else { const n = a + (held - a) * .22; v = clamp((n - a) / Math.max(dt, .008), -4, 4); a = n; }
    push = 0; a = clamp(a, -.6, .6);
    dv += (-95 * drop - 13 * dv) * dt; drop += dv * dt;
    b.style.transform = `translateY(${drop.toFixed(2)}px) rotate(${a.toFixed(4)}rad)`;
    if (live) requestAnimationFrame(tick);
  }
  let x0 = 0, a0 = 0, moved = false;
  b.addEventListener('pointerdown', e => { if (e.button) return; x0 = e.clientX; a0 = a; held = a; moved = false; b.classList.add('drag'); });
  addEventListener('pointermove', e => { if (held === null) return; if (Math.abs(e.clientX - x0) > 5) moved = true; held = clamp(a0 - (e.clientX - x0) / 520, -.55, .55); });
  const drop_ = () => { held = null; b.classList.remove('drag'); };
  addEventListener('pointerup', drop_); addEventListener('pointercancel', drop_);
  b.addEventListener('dragstart', e => e.preventDefault());
  b.addEventListener('click', e => { if (moved) e.preventDefault(); }, true);
}

/* ---------- falling skill pills (Matter.js) ---------- */
{
  const pit = $('#pit');
  let engine, items = [], grab = null, visible = false, last = 0, width = 0;
  const fill = () => { pit.innerHTML = dropWords.slice(0, innerWidth < 600 ? 14 : dropWords.length).map(w => `<span>${w}</span>`).join(''); };
  const build = () => {
    const { Engine, Bodies, Composite } = Matter;
    fill(); pit.classList.add('live'); grab = null;
    width = pit.clientWidth; const h = pit.clientHeight, fixed = { isStatic: true };
    engine = Engine.create();
    Composite.add(engine.world, [Bodies.rectangle(width / 2, h + 100, width * 3, 200, fixed), Bodies.rectangle(-100, -h * 2, 200, h * 8, fixed), Bodies.rectangle(width + 100, -h * 2, 200, h * 8, fixed)]);
    items = $$('span', pit).map((el, i) => {
      const w = el.offsetWidth, t = el.offsetHeight, x = w / 2 + 8 + (i * .37 % 1) * Math.max(0, width - w - 16);
      const body = Bodies.rectangle(x, -50 - i * 62, w, t, { chamfer: { radius: t / 2 - 1 }, restitution: .35, friction: .3, angle: (i % 5 - 2) * .14 });
      Composite.add(engine.world, body);
      return { el, body, w, t };
    });
  };
  const step = now => {
    if (!visible) return;
    /* follow real time in small steps, so slow devices drop frames instead of slowing down */
    for (let left = clamp(now - last, 4, 250); left > .5; left -= 16) Matter.Engine.update(engine, Math.min(left, 16));
    last = now;
    items.forEach(({ el, body, w, t }) => { el.style.transform = `translate(${body.position.x - w / 2}px,${body.position.y - t / 2}px) rotate(${body.angle}rad)`; });
    requestAnimationFrame(step);
  };
  const at = e => { const b = pit.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  const release = () => {
    if (grab) {
      const b = grab.bodyB, v = Math.hypot(b.velocity.x, b.velocity.y), max = 13; /* a throw stays inside the panel */
      if (v > max) Matter.Body.setVelocity(b, { x: b.velocity.x * max / v, y: b.velocity.y * max / v });
      Matter.Composite.remove(engine.world, grab);
    }
    grab = null; pit.classList.remove('drag');
  };
  const start = () => {
    build();
    pit.addEventListener('pointerdown', e => {
      const p = at(e), body = Matter.Query.point(items.map(i => i.body), p)[0]; if (!body) return;
      release();
      grab = Matter.Constraint.create({ pointA: p, bodyB: body, pointB: { x: p.x - body.position.x, y: p.y - body.position.y }, length: 0, stiffness: .15, damping: .1 });
      Matter.Composite.add(engine.world, grab); pit.classList.add('drag');
    });
    addEventListener('pointermove', e => { if (grab) grab.pointA = at(e); });
    addEventListener('pointerup', release); addEventListener('pointercancel', release);
    addEventListener('resize', () => { if (Math.abs(pit.clientWidth - width) > 2) build(); });
    new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) { last = performance.now(); requestAnimationFrame(step); } }, { threshold: .25 }).observe(pit);
  };
  fill(); /* tidy rows of pills, kept if motion is off or the library cannot load */
  if (!calm) {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js';
    s.onload = () => document.fonts.ready.then(start);
    document.head.append(s);
  }
}

/* ---------- app sketches ---------- */
{
  let log = [1, 4, 0];
  $('#keys').innerHTML = [0, 1, 2, 3, 4, 6, 'W', 'Undo'].map(k => `<button type="button" data-k="${k}"${k === 'Undo' ? ' class="u"' : ''}${k === 'W' ? ' aria-label="Wicket"' : ''}>${k}</button>`).join('');
  const draw = () => {
    const n = log.length, start = n && n % 6 === 0 ? n - 6 : n - n % 6, over = log.slice(start);
    $('#runs').textContent = log.reduce((s, x) => s + (x === 'W' ? 0 : x), 0) + '/' + log.filter(x => x === 'W').length;
    $('#overs').textContent = `${Math.floor(n / 6)}.${n % 6} overs`;
    $('#balls').innerHTML = Array.from({ length: 6 }, (_, i) => `<li class="${over[i] === undefined ? '' : over[i] === 'W' ? 'out' : 'on'}">${over[i] ?? ''}</li>`).join('');
  };
  $('#keys').onclick = e => {
    const k = e.target.dataset.k; if (!k) return;
    if (k === 'Undo') log.pop(); else if (log.filter(x => x === 'W').length < 10) log.push(k === 'W' ? 'W' : +k);
    draw();
  };
  draw();
  let tok = 12;
  const q = () => { $('#token').textContent = tok; $('#queue').innerHTML = [1, 2, 3].map(i => `<li><span>Token ${tok + i}</span><span>${i === 1 ? "You're next" : (i - 1) * 15 + ' min'}</span></li>`).join(''); };
  $('#next').onclick = () => { tok = tok >= 96 ? 1 : tok + 1; q(); if (!calm) $$('#queue li').forEach((l, i) => l.animate([{ transform: 'translateY(56px)', opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 450, delay: i * 50, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })); };
  q();
  const on = new Set([1, 2, 4, 5, 8, 9, 11, 12, 15, 16, 18]);
  $('#cal').innerHTML = Array.from({ length: 28 }, (_, i) => `<button type="button" aria-label="Day ${i + 1}" aria-pressed="${on.has(i + 1)}">${i + 1}</button>`).join('');
  const sum = () => $('#days').textContent = $$('#cal [aria-pressed=true]').length;
  $('#cal').onclick = e => { const b = e.target.closest('button'); if (b) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); sum(); } };
  sum();
}

/* ---------- career timeline ---------- */
{
  const ks = Object.keys(years).sort((a, b) => b - a), box = $('#years');
  box.innerHTML = ks.map(y => `<button type="button" role="tab" id="y${y}" aria-controls="yearPanel">${y}</button>`).join('');
  const pick = (y, focus) => {
    $$('button', box).forEach(b => { const s = b.textContent === y; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; if (s && focus) { b.focus({ preventScroll: true }); box.scrollTo({ left: b.offsetLeft - box.offsetLeft - 40, behavior: calm ? 'auto' : 'smooth' }); } });
    $('#yearPanel').setAttribute('aria-labelledby', 'y' + y);
    $('#yearPanel').innerHTML = years[y].map(([t, o, d], i) => `<div class="entry" style="animation-delay:${i * .08}s"><h3>${t}<span>${o}</span></h3><p>${d}</p></div>`).join('');
  };
  box.onclick = e => { const b = e.target.closest('button'); if (b) pick(b.textContent, true); };
  box.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = ks.findIndex(k => $('#y' + k).getAttribute('aria-selected') === 'true'); pick(ks[(i + d + ks.length) % ks.length], true); };
  pick(ks[0]);
}

/* ---------- testimonial story ---------- */
{
  let i = 0, f = 0, last = 0, vis = false, hold = false;
  $('#bars').innerHTML = quotes.map(() => '<span></span>').join('');
  $('#who').innerHTML = quotes.map(([n, r]) => `<button type="button"><b>${n}</b>${r}</button>`).join('');
  const bars = $$('#bars span'), who = $$('#who button');
  const go = n => {
    i = (n + quotes.length) % quotes.length; f = 0;
    const [name, role, text] = quotes[i];
    $('#quote').innerHTML = `<p>“${text}”</p><footer><b>${name}</b>${role}</footer>`;
    bars.forEach((b, k) => b.style.setProperty('--f', k < i || calm && k === i ? 1 : 0));
    who.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  };
  who.forEach((b, k) => b.onclick = () => go(k));
  $('.tap.l').onclick = () => go(i - 1); $('.tap.r').onclick = () => go(i + 1);
  const area = $('.voices-grid');
  area.addEventListener('pointerenter', e => hold = e.pointerType === 'mouse'); area.addEventListener('pointerleave', () => hold = false);
  area.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) hold = true; }); area.addEventListener('focusout', () => hold = false);
  go(0);
  const play = t => { if (!vis) return; if (!hold) f += Math.min(t - last, 60) / 7000; last = t; if (f >= 1) go(i + 1); else bars[i].style.setProperty('--f', f); requestAnimationFrame(play); };
  if (!calm) new IntersectionObserver(([e]) => { const was = vis; vis = e.isIntersecting; if (vis && !was) { last = performance.now(); requestAnimationFrame(play); } }, { threshold: .3 }).observe($('#story'));
}

/* ---------- nav and copy ---------- */
const spy = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; $$('.dock a').forEach(a => a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach(s => spy.observe(s));
$('#copy').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('vasanth.uxi@gmail.com'); b.textContent = 'Copied'; } catch { b.textContent = 'Select the address to copy it'; }
  setTimeout(() => b.textContent = 'Copy email', 2200);
};
}
