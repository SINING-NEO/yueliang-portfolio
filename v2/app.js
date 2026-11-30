(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine) and (hover: hover)').matches;
const pad = n => String(n).padStart(2, '0');

function heroOf(p){
  if(p.cover && p.cover.img) return p.cover.img;
  const real = (p.figs || []).find(f => !String(f[0]).startsWith('motif:'));
  return real ? real[0] : '';
}

/* ---- Hero word sandwich ---- */
const WORD = 'PORTFOLIO';
const fillWord = (el) => {
  el.innerHTML = [...WORD].map((ch, i) =>
    `<span class="ch" style="transition-delay:${60 + i * 40}ms">${ch}</span>`
  ).join('');
};
const wordBack = document.getElementById('wordBack');
const wordFront = document.getElementById('wordFront');
fillWord(wordBack);
fillWord(wordFront);

const hero = document.querySelector('.hero');
const heroPhoto = document.getElementById('heroPhoto');
requestAnimationFrame(() => hero.classList.add('is-in'));

if(finePointer && !reduce && heroPhoto){
  let mx = 0, my = 0, tx = 0, ty = 0, scrollAmt = 0;
  addEventListener('pointermove', e => {
    if(e.pointerType && e.pointerType !== 'mouse') return;
    const r = hero.getBoundingClientRect();
    mx = ((e.clientX - r.left) / r.width - .5) * 2;
    my = ((e.clientY - r.top) / r.height - .5) * 2;
  }, {passive:true});
  addEventListener('scroll', () => {
    scrollAmt = Math.min(1, Math.max(0, scrollY / (innerHeight * .85)));
  }, {passive:true});
  const tick = () => {
    tx += (mx - tx) * .07;
    ty += (my - ty) * .07;
    heroPhoto.style.transform = `translate(${(-tx * 6).toFixed(2)}px, ${(-ty * 6).toFixed(2)}px)`;
    wordFront.style.transform = `translate(${(tx * 3).toFixed(2)}px, ${(ty * 2).toFixed(2)}px)`;
    wordBack.style.transform = `translateX(${(-scrollAmt * 18).toFixed(1)}px)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---- Nav ---- */
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), {passive:true});

const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links?.addEventListener('click', e => {
  if(e.target.closest('a')){ links.classList.remove('open'); toggle?.setAttribute('aria-expanded','false'); }
});
const rb = document.getElementById('resumeBtn'), rm = document.getElementById('resumeMenu');
rb?.addEventListener('click', e => {
  e.stopPropagation();
  const o = rm.classList.toggle('open');
  rb.setAttribute('aria-expanded', o);
});
document.addEventListener('click', e => {
  if(rm && !rm.contains(e.target) && e.target !== rb){
    rm.classList.remove('open');
    rb?.setAttribute('aria-expanded','false');
  }
});
addEventListener('keydown', e => {
  if(e.key === 'Escape'){
    rm?.classList.remove('open');
    rb?.setAttribute('aria-expanded','false');
    links?.classList.remove('open');
    closeOpenBox();
  }
});

const cp = document.getElementById('copyEmail');
cp?.addEventListener('click', async () => {
  try{ await navigator.clipboard.writeText('yyueliang55@gmail.com'); cp.textContent = 'copied'; }
  catch(_){ cp.textContent = 'select the address'; }
  setTimeout(() => cp.textContent = 'copy', 1600);
});

/* ---- Project rows ---- */
const boxesEl = document.getElementById('boxes');
if(!boxesEl || typeof P === 'undefined') return;

boxesEl.innerHTML = P.map((p, i) => {
  const n = i + 1;
  const cat = CAT[p.cat];
  const src = heroOf(p);
  const allReal = (p.figs || []).filter(f => !String(f[0]).startsWith('motif:'));
  const cap = (allReal.find(f => f[0] === src) || allReal[0]);
  const extraFigs = allReal.filter(f => f[0] !== src).slice(0, 2);
  const nx = P[(i + 1) % P.length];
  const panelId = `panel-${p.id}`;
  return `<article class="box" id="p-${p.id}" data-cat="${p.cat}" data-id="${p.id}">
    <button class="box-face" type="button" aria-expanded="false" aria-controls="${panelId}">
      <span class="box-no">${pad(n)}</span>
      <span class="box-meta">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.one)}</p>
        <span class="box-tags"><span class="tag">${esc(cat[2])}</span>${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}<span class="tag">${esc(p.role)}</span></span>
      </span>
      <span class="box-chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg></span>
    </button>
    <div class="box-panel" id="${panelId}" role="region" aria-label="${esc(p.title)} details">
      <div class="box-panel-in">
        <div class="box-body">
          <div>
            <p class="lede">${esc(p.intro)}</p>
            <h4>Problem</h4>
            <p>${esc(p.problem)}</p>
            <h4>What I did</h4>
            <ol>${p.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
            ${p.mine ? `<div class="mine"><b>My part</b>${esc(p.mine)}</div>` : ''}
            ${p.findings ? `<details class="more-bits"><summary>${esc(p.findingsTitle || 'Findings & decisions')}</summary>
              <ul>${p.findings.map(f => `<li><b>${esc(f[0])}</b>${esc(f[1])}</li>`).join('')}</ul>
              ${p.decisions ? `<ul>${p.decisions.map(d => `<li><b>${esc(d[0])}</b>${esc(d[1])}</li>`).join('')}</ul>` : ''}
            </details>` : ''}
            <div class="case-actions">
              <a href="${GH + p.repo}" target="_blank" rel="noopener">View the code ↗</a>
              <a href="#p-${nx.id}" data-open="${nx.id}">Next — ${esc(nx.title)}</a>
            </div>
          </div>
          <div>
            <div class="stats">${p.stats.map(s => `<div class="stat"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div>
            ${src ? `<figure class="case-media"><img src="${src}" alt="${esc(cap ? cap[1] : p.title)}" loading="lazy"><figcaption>${esc(cap ? cap[1] : p.sub)}</figcaption></figure>` : (typeof motif === 'function' && p.cover?.motif ? `<figure class="case-media">${motif(p.cover.motif)}<figcaption>${esc(p.sub)}</figcaption></figure>` : '')}
            ${extraFigs.length ? `<div class="figs-mini">${extraFigs.map(f => `<figure><img src="${f[0]}" alt="${esc(f[1])}" loading="lazy"><figcaption>${esc(f[1])}</figcaption></figure>`).join('')}</div>` : ''}
          </div>
        </div>
      </div>
    </div>
  </article>`;
}).join('');

const allBoxes = [...boxesEl.querySelectorAll('.box')];

const closeOpenBox = () => {
  allBoxes.forEach(b => {
    b.classList.remove('is-open', 'is-dim');
    b.querySelector('.box-face')?.setAttribute('aria-expanded', 'false');
  });
};

const openBox = (id, push = true) => {
  const art = document.getElementById('p-' + id);
  if(!art || art.hidden) return;
  const was = art.classList.contains('is-open');
  closeOpenBox();
  if(was){
    if(push) history.replaceState(null, '', '#work');
    return;
  }
  art.classList.add('is-open');
  art.querySelector('.box-face')?.setAttribute('aria-expanded', 'true');
  allBoxes.forEach(b => { if(b !== art && !b.hidden) b.classList.add('is-dim'); });
  if(push) history.replaceState(null, '', '#p-' + id);
  if(!reduce){
    setTimeout(() => {
      const top = art.getBoundingClientRect().top + scrollY - 80;
      scrollTo({ top, behavior: 'smooth' });
    }, 60);
  }
};

boxesEl.addEventListener('click', e => {
  const face = e.target.closest('.box-face');
  if(face){
    openBox(face.closest('.box').dataset.id);
    return;
  }
  const next = e.target.closest('[data-open]');
  if(next){
    e.preventDefault();
    openBox(next.getAttribute('data-open'));
  }
});

document.querySelectorAll('.filters [data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters [data-filter]').forEach(b => b.setAttribute('aria-selected', b === btn));
    const f = btn.dataset.filter;
    closeOpenBox();
    allBoxes.forEach(b => {
      const show = f === 'all' || b.dataset.cat === f;
      b.hidden = !show;
      b.style.display = show ? '' : 'none';
    });
  });
});

const hash = location.hash.replace(/^#/, '');
if(hash.startsWith('p-')) openBox(hash.slice(2), false);
else if(hash && document.getElementById(hash)) document.getElementById(hash)?.scrollIntoView();
})();
