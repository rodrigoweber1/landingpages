'use strict';
// Paywall (só a interface): plano pronto -> escolha do plano com teste grátis -> acesso vencido.
// Ligada para todo mundo desde a 1.31.0; ?paywall=0 desliga neste aparelho (?paywall=1 liga de novo). A prévia das telas fica atrás de ?pwdev=1.
// Ainda não há cobrança: "Começar teste" guarda o início do teste no aparelho e, passados os dias, o app mostra a tela de acesso vencido.
const PW_DAYS = 7, PW_PRICE = { a: ['69,90 €', 'por ano'], m: ['9,90 €', 'por mês'] };
const PW = { plan: 'a' };
(function () { const m = /[?&]paywall=([01])/.exec(location.search); if (m) try { localStorage.setItem('yr.pw', m[1]); } catch (e) {} })();
const pwOn = () => { try { return localStorage.getItem('yr.pw') !== '0'; } catch (e) { return true; } };
(function () { const m = /[?&]pwdev=([01])/.exec(location.search); if (m) try { localStorage.setItem('yr.pwdev', m[1]); } catch (e) {} })();
const pwDevOn = () => { try { return localStorage.getItem('yr.pwdev') === '1'; } catch (e) { return false; } };
// none: ainda não começou o teste | trial: dentro do prazo | expired: acabou
function pwState() {
  if (DB.paid) return 'paid';
  if (!DB.trial) return 'none';
  return Date.now() < DB.trial.t0 + PW_DAYS * 864e5 ? 'trial' : 'expired';
}
// telas que continuam abertas em cada situação; o resto leva à tela certa
function pwGate(r) {
  if (!pwOn() || pwPrev()) return null;
  const s = pwState(); if (s === 'paid' || s === 'trial') return null;
  const free = s === 'none' ? ['quiz', 'jornada', 'plano', 'paywall', 'settings', 'account'] : ['vencido', 'paywall', 'stats', 'settings', 'account'];
  return free.includes(r) ? null : s === 'none' ? (DB.profile ? (DB.placed ? 'plano' : 'paywall') : 'jornada') : 'vencido';
}
const pwLegal = () => '';   // Termos e Privacidade: só quando as páginas existirem (nada de link morto)
function viewPlano() {
  const a = (JR.res && JR.res.a) || (DB.placement && DB.placement.a) || [], L = (JR.res && JR.res.L) || DB.placed || 1, plan = typeof quizPlan === 'function' && a.length ? quizPlan(a, L) : [];
  const goal = a[7] != null ? QZ_Q[7].o[a[7]] : '', first = plan[0] && EXMAP[plan[0].id];
  view.innerHTML = `<div class="pwv"><h1>Seu plano está pronto</h1><p class="mut">Montado com as suas respostas, não é genérico.</p>
    <div class="card"><div class="row sp"><span class="mut">Nível</span><b>${LVL[L]}</b></div>
    ${goal ? `<div class="row sp"><span class="mut">Objetivo</span><b>${esc(goal)}</b></div>` : ''}
    ${first ? `<div class="row sp"><span class="mut">Primeiro exercício</span><b>${esc(first.name)}</b></div>` : ''}
    ${(() => { const pr = DB.profile || {}, st = (JR.ans.styles || pr.styles || []).map(k => JRQ.styles[1][k]).join(', '), fr = JR.ans.freq != null ? JR.ans.freq : pr.freq, mi = JR.ans.mins != null ? JR.ans.mins : pr.mins, wk = fr != null && mi != null ? JR_FREQ[fr] * JR_MINS[mi] : 0; return (st ? `<div class="row sp"><span class="mut">Estilos</span><b>${esc(st)}</b></div>` : '') + (wk ? `<div class="row sp"><span class="mut">Meta semanal</span><b translate="no">${wk} min</b></div>` : ''); })()}</div>
    <div class="card"><div class="mut small">Sua rota</div><div class="row sp pwlv">${[1, 2, 3].map(n => `<b class="${n === L ? 'on' : ''}">${LVL[n]}</b>`).join('')}</div>
    <div class="meter"><b style="width:${Math.round(100 * L / 3)}%"></b></div></div>
    <div class="row"><button class="btn pri pwgo" data-act="pwTo" data-r="paywall">Desbloquear meu plano</button></div></div>`;
}
function viewPaywall() {
  const pl = k => `<button class="pwplan${PW.plan === k ? ' on' : ''}" data-act="pwPlan" data-k="${k}" aria-pressed="${PW.plan === k}">${k === 'a' ? '<span class="pwtag">Economize 41%</span>' : ''}
    <span><b>${k === 'a' ? 'Anual' : 'Mensal'}</b><small>${k === 'a' ? '5,83 € por mês' : 'depois do teste'}</small></span><span class="pwp"><b>${PW_PRICE[k][0]}</b><small>${PW_PRICE[k][1]}</small></span></button>`;
  const dia = n => `<span translate="no">${n}</span>`;
  view.innerHTML = `<div class="pwv"><h1>Teste grátis por <span translate="no">${PW_DAYS}</span> dias</h1><p class="mut">Hoje nada é cobrado.</p>
    <ul class="pwben"><li>Todos os exercícios, sem limite por dia</li><li>Mão esquerda, mão direita e repertório, com 3 níveis cada</li><li>Afinador, metrônomo, acordes e escalas</li></ul>
    <div class="card pwtl"><div class="row sp"><b>Hoje</b><span class="mut">Acesso completo</span></div><div class="row sp"><b>Dia ${dia(PW_DAYS - 2)}</b><span class="mut">Aviso antes de cobrar</span></div><div class="row sp"><b>Dia ${dia(PW_DAYS)}</b><span class="mut">Começa o plano escolhido</span></div></div>
    ${pl('a')}${pl('m')}
    <div class="row"><button class="btn pri pwgo" data-act="pwStart">Começar teste</button></div>${pwLegal()}</div>`;
}
function viewVencido() {
  const st = stats();
  view.innerHTML = `<div class="pwv"><div class="pwlock" aria-hidden="true">🔒</div><h1>Seu acesso terminou</h1><p class="mut">Seu progresso continua guardado.</p>
    <div class="card"><div class="row sp"><span class="mut">Sessões de treino</span><b>${st.n}</b></div><div class="row sp"><span class="mut">Tempo total</span><b>${fmtH(st.total)}</b></div><div class="row sp"><span class="mut">Dias seguidos</span><b>${st.streak}</b></div></div>
    <div class="row"><button class="btn pri pwgo" data-act="pwTo" data-r="paywall">Reativar meu plano</button></div><div class="row"><button class="btn ghost pwgo" data-act="pwTo" data-r="stats">Ver meu progresso</button></div></div>`;
}
const pwActs = {
  pwTo(d) { location.hash = '#/' + d.r; },
  pwPlan(d) { PW.plan = d.k; viewPaywall(); },
  pwStart() { if (pwPrev()) { toast('Prévia: o teste não foi iniciado'); return; } DB.trial = { t0: Date.now(), plan: PW.plan }; save(); toast('Teste começou'); location.hash = '#/home'; },
};

// BOTÃO PROVISÓRIO de prévia: só aparece com ?pwdev=1. Mostra cada tela sem mexer no teste real.
const pwPrev = () => { try { return sessionStorage.getItem('yr.pwprev') === '1'; } catch (e) { return false; } };
(function () {
  if (!pwOn() || !pwDevOn()) return;
  const el = document.createElement('div'); el.id = 'pwdev'; el.setAttribute('translate', 'no');
  const item = (a, t) => `<button type="button" data-d="${a}">${t}</button>`;
  el.innerHTML = `<div class="pwdm" hidden>${item('jornada', '1 · Jornada (26 telas)')}${item('plano', '2 · Plano pronto')}${item('paywall', '3 · Paywall (teste grátis)')}${item('vencido', '4 · Acesso vencido')}${item('zerar', 'Zerar teste e sair da prévia')}${item('desligar', 'Desligar paywall')}</div><button type="button" class="pwdb" aria-label="Prévia da paywall">Paywall</button>`;
  document.body.appendChild(el);
  const menu = el.querySelector('.pwdm');
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('pwdb')) { menu.hidden = !menu.hidden; return; }
    const a = b.dataset.d; menu.hidden = true;
    if (a === 'desligar') { try { localStorage.setItem('yr.pw', '0'); sessionStorage.removeItem('yr.pwprev'); } catch (x) {} location.hash = '#/home'; location.reload(); return; }
    if (a === 'zerar') { delete DB.trial; save(); sessionStorage.removeItem('yr.pwprev'); toast('Teste zerado'); location.hash = '#/home'; render(); return; }
    sessionStorage.setItem('yr.pwprev', '1'); if (location.hash === '#/' + a) render(); else location.hash = '#/' + a;
  });
})();
