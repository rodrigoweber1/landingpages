'use strict';
// Jornada de apresentação (só aparece com a paywall ligada): perguntas, motivos para praticar com um plano, montagem do plano e,
// no fim, a tela de planos. Reaproveita as 8 perguntas do quiz de nível (QZ_Q) e grava o nível do mesmo jeito que o quiz.
// Nenhum número de "prova social" é inventado: só aparecem fatos do próprio app e as respostas da pessoa.
const JR_FREQ = [2, 4, 5, 7], JR_MINS = [10, 20, 30, 45];
const JR = { i: 0, ans: {}, hist: [], res: null, t: 0 };
const JRQ = {
  age: ['Qual é a sua idade?', ['Menos de 18 anos', '18 a 24 anos', '25 a 34 anos', '35 a 44 anos', '45 a 54 anos', '55 anos ou mais']],
  motive: ['Qual é o seu objetivo principal com a guitarra?', ['Tocar por prazer', 'Compor as minhas músicas', 'Tocar em uma banda', 'Tocar profissionalmente', 'Outro']],
  stuck: ['Você já sentiu que travou na guitarra?', ['Sim, várias vezes', 'Às vezes', 'Ainda não']],
  order: ['Você sabe se está praticando as coisas certas, na ordem certa?', ['Não tenho certeza', 'Mais ou menos', 'Sim, tenho um plano']],
  habits: ['Quais destes hábitos são seus?', ['Pratico sem metrônomo', 'Não me gravo nem me escuto', 'Pulo o básico para tocar músicas', 'Repito sempre as mesmas coisas', 'Não sei o que praticar hoje']],
  styles: ['Quais estilos você quer tocar?', ['Rock', 'Blues', 'Metal', 'Pop', 'Jazz', 'Folk e acústico', 'Funk', 'Country']],
  issues: ['O que mais atrapalha o seu som hoje?', ['Acordes com pestana', 'Tensão na mão ou no pulso', 'Cordas abafadas ou com ruído', 'Dedos lentos', 'Bends e vibrato', 'Troca de acordes lenta']],
  freq: ['Quantos dias por semana você pode praticar?', ['1 ou 2 dias', '3 ou 4 dias', '5 ou 6 dias', 'Todos os dias']],
  mins: ['Quanto tempo por dia?', ['10 minutos', '20 minutos', '30 minutos', '45 minutos ou mais']],
  consist: ['Quando você perde a constância?', ['Quando não sei o que treinar', 'Quando não vejo progresso', 'Quando falta tempo', 'Eu mantenho a rotina']],
};
// ordem das telas; 'quiz' são as perguntas de nível (a primeira, "há quanto tempo toca", vem cedo; as outras, no meio)
const JR_STEPS = [
  { t: 'intro' }, { t: 'q', k: 'age' }, { t: 'quiz', n: 0 }, { t: 'q', k: 'motive' },
  { t: 'info', k: 'random' }, { t: 'q', k: 'stuck' }, { t: 'q', k: 'order' }, { t: 'multi', k: 'habits' }, { t: 'info', k: 'plan' },
  { t: 'quiz', n: 1, d: 1 }, { t: 'quiz', n: 2, d: 1 }, { t: 'quiz', n: 3, d: 1 }, { t: 'quiz', n: 4, d: 1 }, { t: 'quiz', n: 5, d: 1 }, { t: 'quiz', n: 6, d: 1 }, { t: 'quiz', n: 7, d: 1 },
  { t: 'multi', k: 'styles', max: 3 }, { t: 'multi', k: 'issues' }, { t: 'q', k: 'freq' }, { t: 'q', k: 'mins' }, { t: 'q', k: 'consist' },
  { t: 'info', k: 'how' }, { t: 'info', k: 'compare' }, { t: 'summary' }, { t: 'analyze' }, { t: 'start' },
];
const jrList = () => JR_STEPS.filter(s => !(s.d && JR.ans.quiz && JR.ans.quiz[0] === 0));   // quem nunca tocou pula as perguntas técnicas
const jrEl = () => document.getElementById('jr');
const jrMeta = () => { const f = JR_FREQ[JR.ans.freq] || 3, m = JR_MINS[JR.ans.mins] || 20; return { days: f, mins: m, week: f * m }; };
function jrAnswers() {   // as 8 respostas do quiz de nível, no formato que quizLevel e quizPlan esperam
  const q = JR.ans.quiz || []; if (q[0] === 0) return [0, 0, 0, 0, 0, 0, 0, 3];
  return [0, 1, 2, 3, 4, 5, 6, 7].map(n => q[n] != null ? q[n] : 0);
}
function jrCompute() {
  const a = jrAnswers(), { L, sum } = quizLevel(a), plan = quizPlan(a, L);
  JR.res = { a, L, sum, plan }; return JR.res;
}
function jrApply() {   // grava o nível e o perfil, exceto na prévia (que não mexe nos dados da pessoa)
  const r = JR.res || jrCompute(); if (pwPrev()) return;
  DB.placed = r.L; delete DB.minLevel; DB.placement = { t: Date.now(), sum: r.sum, level: r.L, a: r.a.slice() }; DB.placeSkip = false;
  DB.profile = { age: JR.ans.age, motive: JR.ans.motive, stuck: JR.ans.stuck, order: JR.ans.order, habits: JR.ans.habits || [], styles: JR.ans.styles || [], issues: JR.ans.issues || [], freq: JR.ans.freq, mins: JR.ans.mins, consist: JR.ans.consist };
  if (JR.ans.freq != null && JR.ans.mins != null) S().goal = jrMeta().week;
  TODAY = r.plan; save();
}
let jrTimer = 0;
function jrClose() { clearTimeout(jrTimer); const e = jrEl(); if (e) e.remove(); behind(false); }
function jrOpen() {
  jrClose(); JR.i = 0; JR.ans = {}; JR.hist = []; JR.res = null;
  const e = document.createElement('div'); e.id = 'jr'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.setAttribute('aria-label', 'SuperPick');
  document.body.appendChild(e); behind(true); cleanup = jrClose; jrShow();
}
const jrDots = n => Array.from({ length: n }, (_, i) => `<i style="--x:${(i * 37) % 90 + 5}%;--y:${(i * 53) % 70 + 10}%"></i>`).join('');
const jrArt = {
  intro: () => `<svg class="jrmark" viewBox="0 0 32 32" aria-hidden="true"><path d="${QZ_PICK}"/></svg>`,
  random: () => `<div class="jrart"><div class="jrscat" aria-hidden="true">${jrDots(14)}</div><div class="jrvs"></div><div class="jrline" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div>`,
  plan: () => `<div class="jrlv" aria-hidden="true">${[1, 2, 3].map(n => `<span>${lvlIcon(n, 'lvmid')}<b>${LVL[n]}</b></span>`).join('')}</div>`,
};
function jrInfo(k) {
  if (k === 'random') return { h: 'Praticar sem direção dá resultados aleatórios', p: 'Quem toca de tudo um pouco, sem ordem, costuma ficar parado no mesmo ponto. Com um plano, cada minuto leva ao próximo passo.', btn: 'Continuar' };
  if (k === 'plan') return { h: 'Com um plano, cada sessão tem um motivo', p: 'O SuperPick escolhe o próximo exercício, escuta a sua execução e só recomenda o nível seguinte quando você domina o atual.', btn: 'Continuar' };
  if (k === 'how') return { h: 'Como o SuperPick ajuda você', btn: 'Continuar', body: `<div class="jrcards">${[['Escuta você tocar', 'Detecta as notas pelo microfone e mostra onde você errou.'], ['Ajusta a velocidade', 'No modo de velocidade, o andamento sobe conforme você acerta.'], ['Mostra o seu progresso', 'Níveis, sequência de dias e missões do dia.']].map(([a, b], i) => `<div class="card"><span class="jrn">${i + 1}</span><div><b>${a}</b><p class="mut">${b}</p></div></div>`).join('')}</div><p class="jrby">Feito por um professor de guitarra do curso YOU ROCK</p>` };
  if (k === 'compare') return { h: 'Treino solto ou treino guiado', btn: 'Continuar', body: `<div class="jrcmp"><div class="card"><h3>Sem plano</h3>${['Exercícios aleatórios', 'Sem saber se melhorou', 'Parar no primeiro obstáculo'].map(t => `<div class="no">${t}</div>`).join('')}</div><div class="card on"><h3>Com o SuperPick</h3>${['Exercícios na ordem certa', 'Feedback a cada tentativa', 'Próximo passo sempre claro'].map(t => `<div class="yes">${t}</div>`).join('')}</div></div>` };
}
function jrShow() {
  const L = jrList(), s = L[JR.i], e = jrEl(); if (!e || !s) return;
  clearTimeout(jrTimer);
  const pct = Math.round(100 * (JR.i + 1) / L.length), back = JR.i > 0 && s.t !== 'analyze';
  let h = '', main = '', foot = '', cls = '';
  const opt = (txt, k, on, ico) => `<button type="button" class="btn qopt jropt${on ? ' on' : ''}" data-jr="${s.t === 'multi' ? 'tg' : 'pick'}" data-v="${k}" aria-pressed="${!!on}">${ico || ''}<span>${esc(txt)}</span></button>`;
  if (s.t === 'intro') {
    cls = ' jrc'; main = `${jrArt.intro()}<h1>A forma mais eficaz de praticar guitarra todos os dias</h1><p class="mut">O SuperPick escuta você tocar, ajusta a velocidade e mostra onde você melhora.</p>`; foot = `<button class="btn pri jrgo" data-jr="next">Começar</button>`;
  } else if (s.t === 'q') {
    const [q, o] = JRQ[s.k]; main = `<h2>${q}</h2><div class="jropts">${o.map((t, k) => opt(t, k, JR.ans[s.k] === k)).join('')}</div>`;
  } else if (s.t === 'quiz') {
    const q = QZ_Q[s.n], cur = (JR.ans.quiz || [])[s.n]; main = `<h2>${esc(q.q)}</h2><div class="jropts">${q.o.map((t, k) => opt(t, k, cur === k, q.f === 'goal' ? '' : qzPick(k))).join('')}</div>`;
  } else if (s.t === 'multi') {
    const [q, o] = JRQ[s.k], cur = JR.ans[s.k] || [], full = s.max && cur.length >= s.max;
    main = `<h2>${q}</h2>${s.max ? '<p class="mut small">Escolha até 3</p>' : '<p class="mut small">Pode marcar mais de um</p>'}<div class="jropts">${o.map((t, k) => opt(t, k, cur.includes(k)).replace('class="btn', full && !cur.includes(k) ? 'disabled class="btn' : 'class="btn')).join('')}</div>`;
    foot = `<button class="btn pri jrgo" data-jr="next"${cur.length ? '' : ' disabled'}>Continuar</button>`;
  } else if (s.t === 'info') {
    const d = jrInfo(s.k); cls = d.body ? '' : ' jrc'; main = `${jrArt[s.k] ? jrArt[s.k]() : ''}<h2>${d.h}</h2>${d.p ? `<p class="mut">${d.p}</p>` : ''}${d.body || ''}`; foot = `<button class="btn pri jrgo" data-jr="next">${d.btn}</button>`;
  } else if (s.t === 'summary') {
    const m = jrMeta(), st = (JR.ans.styles || []).map(k => JRQ.styles[1][k]).join(', '), mo = JR.ans.motive != null ? JRQ.motive[1][JR.ans.motive] : '';
    main = `<h2>Vamos montar o seu plano</h2><p class="mut">Com base nas suas respostas.</p><div class="card jrsum">${mo ? `<div class="row sp"><span class="mut">Objetivo</span><b>${esc(mo)}</b></div>` : ''}${st ? `<div class="row sp"><span class="mut">Estilos</span><b>${esc(st)}</b></div>` : ''}<div class="row sp"><span class="mut">Dias por semana</span><b translate="no">${m.days}</b></div><div class="row sp"><span class="mut">Minutos por dia</span><b translate="no">${m.mins}</b></div><div class="row sp"><span class="mut">Meta semanal</span><b translate="no">${m.week} min</b></div></div>`;
    foot = `<button class="btn pri jrgo" data-jr="next">Montar meu plano</button>`;
  } else if (s.t === 'analyze') {
    cls = ' jrc'; main = `<h2>Analisando as suas respostas</h2><div class="jrbar"><b></b></div><ul class="jrchk">${['Seu nível', 'Pontos fortes e pontos a reforçar', 'Primeiros exercícios'].map((t, i) => `<li style="--d:${i * .9 + .5}s"><i aria-hidden="true">✓</i>${t}</li>`).join('')}</ul>`;
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; jrCompute(); jrTimer = setTimeout(() => { jrApply(); JR.hist.push(JR.i); JR.i++; jrShow(); }, calmo ? 1200 : 3400);
  } else if (s.t === 'start') {
    const r = JR.res || jrCompute(), lv = LEVELS[r.L], a = r.a;
    const ar = QZ_Q.filter(q => q.f && q.f !== 'goal').map(q => ({ q, mn: Math.min(...EX.filter(e => e.focus === q.f).map(e => e.lvl)) })).filter(x => x.mn <= r.L);
    main = `<div class="mut small">Seu ponto de partida</div><h1 class="lvhead" style="color:${lv.color}">${lvlIcon(r.L, 'lvbig')}<span>${LVL[r.L]}</span></h1><p class="mut">${lv.desc}</p>
      <div class="card"><h3>Primeiro treino sugerido</h3>${r.plan.map((p, i) => { const e = EXMAP[p.id]; return `<div class="row sp" style="padding:6px 0"><span>${pill(e.focus)} <b>${i + 1}. ${esc(e.name)}</b></span></div>`; }).join('')}</div>
      <div class="card"><h3>Por área</h3>${ar.map(({ q }) => `<div class="row sp" style="padding:4px 0">${pill(q.f)}${lvlTag(QZ_AREA[a[QZ_Q.indexOf(q)]])}</div>`).join('')}</div>`;
    foot = `<button class="btn pri jrgo" data-jr="next">Ver meu plano</button>`;
  }
  const close = pwPrev() ? '<button type="button" class="jrx" data-jr="close" aria-label="Sair da prévia">✕</button>' : '';
  e.innerHTML = `<div class="jrh">${back ? '<button type="button" class="jrb" data-jr="back" aria-label="Voltar">←</button>' : '<span class="jrb"></span>'}<div class="jrp" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><b style="width:${pct}%"></b></div>${close || '<span class="jrb"></span>'}</div>
    <div class="jrm"><div class="jrin${cls}">${main}</div></div>${foot ? `<div class="jrf">${foot}</div>` : ''}`;
  e.querySelector('.jrm').scrollTop = 0; const f = e.querySelector('.jropt,.jrgo'); if (f && s.t !== 'analyze') f.focus({ preventScroll: true });
}
function jrNext() {
  const L = jrList(), s = L[JR.i];
  if (s.t === 'start') { jrClose(); location.hash = '#/plano'; return; }
  JR.hist.push(JR.i); JR.i++; jrShow();
}
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-jr]'); if (!b || !jrEl() || !jrEl().contains(b)) return;
  const L = jrList(), s = L[JR.i], d = b.dataset.jr, v = +b.dataset.v;
  if (d === 'next') return jrNext();
  if (d === 'back') { if (JR.hist.length) { JR.i = JR.hist.pop(); jrShow(); } return; }
  if (d === 'close') { jrClose(); location.hash = '#/home'; return; }
  if (d === 'pick') {
    if (s.t === 'quiz') { (JR.ans.quiz = JR.ans.quiz || [])[s.n] = v; } else JR.ans[s.k] = v;
    b.parentElement.querySelectorAll('.jropt').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    setTimeout(() => { if (jrEl() && jrList()[JR.i] === s) jrNext(); }, 260); return;
  }
  if (d === 'tg') {
    const cur = JR.ans[s.k] = JR.ans[s.k] || [], at = cur.indexOf(v);
    if (at >= 0) cur.splice(at, 1); else if (!s.max || cur.length < s.max) cur.push(v);
    jrShow(); const nb = jrEl() && jrEl().querySelector(`.jropt[data-v="${v}"]`); if (nb) nb.focus({ preventScroll: true });
  }
});
