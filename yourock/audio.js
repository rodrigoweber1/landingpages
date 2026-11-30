'use strict';
// ---------- detecção de altura (YIN) ----------
function yin(buf, sr, fmin = 70) {
  const half = buf.length >> 1;
  const minTau = Math.floor(sr / 1200), maxTau = Math.min(half - 2, Math.floor(sr / fmin));
  const d = new Float32Array(maxTau + 2);
  for (let tau = 1; tau <= maxTau + 1; tau++) {
    let s = 0;
    for (let i = 0; i < half; i++) { const x = buf[i] - buf[i + tau]; s += x * x; }
    d[tau] = s;
  }
  let run = 0; d[0] = 1;
  for (let tau = 1; tau <= maxTau + 1; tau++) { run += d[tau]; d[tau] = run ? d[tau] * tau / run : 1; }
  for (let tau = minTau; tau < maxTau; tau++) {
    if (d[tau] < 0.15) {
      while (tau + 1 < maxTau && d[tau + 1] < d[tau]) tau++;
      const a = d[tau - 1], b = d[tau], c = d[tau + 1], den = a + c - 2 * b;
      const shift = den ? (a - c) / (2 * den) : 0;
      return { f: sr / (tau + shift), conf: 1 - d[tau] };
    }
  }
  return null;
}
if (typeof module !== 'undefined') module.exports = { yin };

// ---------- áudio ----------
let AC = null;
function ensureCtx() {
  if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
  if (AC.state === 'suspended') AC.resume();
  return AC;
}
// clique agudo (acima da faixa da guitarra) para não confundir a detecção
function click(t, accent, vol = 1) {
  const o = AC.createOscillator(), g = AC.createGain();
  o.frequency.value = accent ? 3400 : 2600; o.type = 'square';
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, (accent ? 0.35 : 0.22) * vol), t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.05);
}
function pluck(t, midi, dur) {
  const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'sawtooth'; o.frequency.value = mtof(midi);
  f.type = 'lowpass'; f.frequency.setValueAtTime(3000, t); f.frequency.exponentialRampToValueAtTime(500, t + Math.max(0.15, dur));
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.2, dur * 1.1));
  o.connect(f).connect(g).connect(AC.destination); o.start(t); o.stop(t + Math.max(0.25, dur * 1.2));
}
function tone(freq, secs) {
  ensureCtx(); const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
  o.type = 'triangle'; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + secs);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + secs + 0.05);
}

// ---------- microfone ----------
// iPhone (Safari 16.4+): a sequência de acordes pede o modo "playback" para o som sair mesmo no silencioso, e nesse
// modo o Safari recusa o microfone (InvalidStateError). Antes de abrir o microfone passa para "play-and-record"; depois volta
const AudioMode = {
  prev: null,
  rec() { try { const s = navigator.audioSession; if (!s) return; if (this.prev == null) this.prev = s.type; s.type = 'play-and-record'; } catch (e) {} },
  back() { try { if (this.prev != null) navigator.audioSession.type = this.prev; } catch (e) {} this.prev = null; },
};
// calibração: bipes de 3400 Hz (acima da guitarra), mais fortes e longos que o clique do metrônomo
const CAL_F = 3400, CAL_AT = [0, 0.75, 1.4, 2.2, 2.85];
function calBeep(t) {
  const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = CAL_F;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.8, t + 0.003); g.gain.setValueAtTime(0.8, t + 0.04); g.gain.linearRampToValueAtTime(0, t + 0.05);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.06);
}
// guarda, a cada milissegundo, o volume só da frequência do bipe (pedaços de 4 ms; algoritmo de Goertzel)
function calListen(rec, buf, tEnd, sr) {
  const L = Math.round(sr * 0.004), H = Math.round(sr * 0.001), k = 2 * Math.cos(2 * Math.PI * CAL_F / sr);
  for (let i = 0; i + L <= buf.length; i += H) {
    const key = Math.round((tEnd - (buf.length - i - L / 2) / sr) * 1000);
    if (rec.has(key)) continue;
    let a = 0, b = 0;
    for (let j = i; j < i + L; j++) { const x = buf[j] + k * a - b; b = a; a = x; }
    rec.set(key, 2 * Math.sqrt(Math.max(0, a * a + b * b - k * a * b)) / L);
  }
}
// atraso de cada bipe = quando o volume dele chega à metade do pico; só vale se pelo menos 3 concordarem
function calDelay(rec, times) {
  const keys = [...rec.keys()].sort((a, b) => a - b);
  if (keys.length < 500) return { sec: null, why: 'quiet' };
  const floor = keys.map(k => rec.get(k)).sort((a, b) => a - b)[keys.length >> 1], found = [];
  times.forEach(t => {
    const k0 = Math.round(t * 1000) - 5, win = keys.filter(k => k >= k0 && k <= k0 + 600);
    const peak = win.reduce((m, k) => Math.max(m, rec.get(k)), 0);
    if (peak < Math.max(0.0015, floor * 6)) return;
    found.push(win.find(k => rec.get(k) >= peak * 0.5) / 1000 - t);
  });
  if (found.length < 3) return { sec: null, why: 'quiet' };
  found.sort((a, b) => a - b);
  const mid = found[found.length >> 1], good = found.filter(d => Math.abs(d - mid) <= 0.025);
  if (good.length < 3) return { sec: null, why: 'unstable' };
  // +10 ms: nos exercícios o ataque só é percebido no próximo bloco de análise (um a cada 20 ms)
  return { sec: Math.max(0, good.reduce((a, b) => a + b, 0) / good.length) + 0.01, why: null };
}
const Mic = {
  on: false, an: null, node: null, wlCtx: null, buf: null, stream: null, timer: null,
  hist: [], onsets: [], last: null, lat: 0.09, avg: 0, lastOnset: -1, rms: 0, gate: 0.012, tune: false, r1: 0, r2: 0,
  frames: 0, peak: 0, noise: 0.0048, k: 1, thr: 0.012,
  // abre o microfone de forma tolerante (Safari/iOS costuma dar InvalidStateError): tenta sem restrições, retoma o contexto
  // e, se o contexto estiver ruim, cria outro. O erro leva a etapa em que falhou (e.stage) para diagnóstico.
  async start() {
    if (this.on) return true;
    ensureCtx();
    const gum = c => navigator.mediaDevices.getUserMedia(c);
    let stream, stage = 'mic';
    this.opening = true; AudioMode.rec();
    try {
      // iOS/Safari às vezes responde InvalidStateError ao pedir o microfone (sessão de áudio ainda "ocupada"):
      // tenta sem restrições, espera um pouco e tenta de novo; por fim recria o contexto de áudio e tenta mais uma vez
      const hard = e => e && (e.name === 'NotAllowedError' || e.name === 'NotFoundError' || e.name === 'SecurityError');
      const wait = ms => new Promise(r => setTimeout(r, ms));
      try { stream = await gum({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
      catch (e) {
        if (hard(e)) throw e;
        try { stream = await gum({ audio: true }); }
        catch (e2) {
          if (hard(e2)) throw e2;
          await wait(400);
          try { stream = await gum({ audio: true }); }
          catch (e3) {
            if (hard(e3)) throw e3;
            try { await AC.close(); } catch (_) {} AC = null; this.wlCtx = null; ensureCtx(); await wait(300);
            stream = await gum({ audio: true });
          }
        }
      }
      // as tentativas simples ({ audio: true }) ligam o cancelamento de eco, que apaga o bipe e corta a guitarra: desliga
      try {
        const tr = stream.getAudioTracks()[0], st = tr.getSettings();
        if (st.echoCancellation || st.noiseSuppression) await tr.applyConstraints({ echoCancellation: false, noiseSuppression: false, autoGainControl: false });
      } catch (e) {}
      stage = 'ctx';
      if (AC.state !== 'running') { try { await AC.resume(); } catch (e) {} }
      let src;
      try { src = AC.createMediaStreamSource(stream); }
      catch (e) { try { await AC.close(); } catch (_) {} AC = null; ensureCtx(); try { await AC.resume(); } catch (_) {} src = AC.createMediaStreamSource(stream); }
      stage = 'an';
      this.stream = stream;
      this.an = null; this.node = null;
      this.frames = 0; this.peak = 0; this.noise = 0.0048; this.k = 1; this.thr = this.gate;
      // caminho preferido: AudioWorklet (análise com o relógio do áudio, sem depender da thread principal);
      // se o navegador não tiver, cai no AnalyserNode com setInterval
      try {
        if (!AC.audioWorklet || typeof AudioWorkletNode === 'undefined') throw new Error('sem worklet');
        if (this.wlCtx !== AC) { await AC.audioWorklet.addModule('mic-worklet.js'); this.wlCtx = AC; }
        const nd = new AudioWorkletNode(AC, 'mic-proc', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] });
        nd.port.postMessage({ n: this.tune ? 4096 : 2048 });
        nd.port.onmessage = e => { if (this.on) this.feed(e.data.b, e.data.t); };
        src.connect(nd); nd.connect(AC.destination); this.node = nd;
      } catch (e) { this.useAnalyser(src); }
      this.src = src;
    } catch (e) {
      if (stream) stream.getTracks().forEach(t => t.stop());
      this.stream = null; try { e.stage = stage; } catch (_) {}
      AudioMode.back();
      throw e;
    } finally { this.opening = false; }
    this.hist = []; this.onsets = []; this.on = true;
    if (this.an) this.timer = setInterval(() => this.tick(), 20);
    // em alguns celulares o worklet não entrega nada: depois de um instante passa para o outro método
    clearTimeout(this.watch);
    this.watch = setTimeout(() => {
      if (!this.on) return;
      if (AC.state !== 'running') AC.resume();
      if (!this.node || this.frames) return;
      try { this.node.port.onmessage = null; this.node.disconnect(); } catch (e) {} this.node = null;
      this.useAnalyser(this.src); this.timer = setInterval(() => this.tick(), 20);
    }, 900);
    return true;
  },
  // resumo do estado do microfone, para o aluno mandar numa captura de tela quando algo falha no celular
  diag() {
    let tr = null, st = {}; try { tr = this.stream.getAudioTracks()[0]; st = tr.getSettings(); } catch (e) {}
    const n = x => (x || 0).toFixed(4);
    return ['v' + (typeof APP_VERSION === 'undefined' ? '?' : APP_VERSION), AC ? AC.state + ' ' + AC.sampleRate + ' Hz' : 'sem áudio',
      'modo ' + ((navigator.audioSession || {}).type || '-'), this.node ? 'worklet' : this.an ? 'analyser' : '-', 'blocos ' + this.frames,
      'sinal ' + n(this.rms), 'pico ' + n(this.peak), 'limite ' + n(this.thr), 'atraso ' + Math.round(this.lat * 1000) + ' ms',
      tr ? (tr.label || 'entrada') + (tr.muted ? ' (muda)' : '') + ' ' + tr.readyState : '-', 'eco ' + (st.echoCancellation == null ? '-' : st.echoCancellation ? 'sim' : 'não')].join(' · ');
  },
  useAnalyser(src) {
    this.an = AC.createAnalyser(); this.an.fftSize = this.tune ? 4096 : 2048; this.an.smoothingTimeConstant = 0;
    this.buf = new Float32Array(this.an.fftSize);
    src.connect(this.an);
  },
  // afinador: janela maior (4096 amostras) separa melhor as cordas graves; os exercícios continuam com 2048 (resposta rápida)
  setTune(on) {
    this.tune = on;
    if (this.node) { this.node.port.postMessage({ n: on ? 4096 : 2048 }); return; }
    if (!this.an) return;
    this.an.fftSize = on ? 4096 : 2048; this.buf = new Float32Array(this.an.fftSize);
  },
  stop() {
    this.on = false; clearInterval(this.timer); clearTimeout(this.watch); this.src = null;
    if (this.node) { try { this.node.port.onmessage = null; this.node.disconnect(); } catch (e) {} this.node = null; }
    if (this.stream) this.stream.getTracks().forEach(t => t.stop());
    this.stream = null; this.last = null;
    AudioMode.back();
  },
  tick() { this.an.getFloatTimeDomainData(this.buf); this.feed(this.buf, AC.currentTime); },
  // analisa uma janela de amostras que termina no instante tEnd (relógio do AudioContext)
  feed(buf, tEnd) {
    let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
    const rms = Math.sqrt(s / buf.length); this.rms = rms;
    if (this.calRec) calListen(this.calRec, buf, tEnd, AC.sampleRate);
    const t = tEnd - this.lat;
    // ataque = o volume sobe de repente. A regra nova compara com o volume de 40 ms atrás (uma corda ressoando só cai);
    // a antiga (contra a média) falhava em cordas soltas que ainda soavam quando a palhetada seguinte chegava
    // o celular entrega o som bem mais baixo (sem ganho automático): em lugar silencioso os limites descem junto com
    // o ruído do ambiente, até 1/12 dos valores normais (k = 1 é o comportamento de antes). O afinador aceita um som mais
    // perto do ruído, porque exige uma leitura mais firme. O primeiro meio segundo é ignorado (o microfone sobe aos poucos)
    this.frames++; if (rms > this.peak) this.peak = rms;
    if (this.frames > 25 && rms > 1e-6) this.noise = this.frames === 26 || rms < this.noise ? rms : this.noise + (rms - this.noise) * 0.001;
    const k = this.k = Math.min(1, Math.max(0.08, this.noise * (this.tune ? 1.8 : 2.5) / 0.012)), thr = this.thr = this.gate * k;
    const rising = rms > 0.008 * k && rms > 1.35 * Math.max(this.r2, 0.002 * k) + 0.003 * k;
    if ((rising || (rms > 0.015 * k && rms > 1.8 * this.avg && rms - this.avg > 0.01 * k)) && t - this.lastOnset > 0.07) {
      this.onsets.push({ t }); this.lastOnset = t;
    }
    this.avg = this.avg * 0.88 + rms * 0.12; this.r2 = this.r1; this.r1 = rms;
    let det = null;
    if (rms > thr) {
      const r = yin(buf, AC.sampleRate, this.tune ? 60 : 70);   // afinador desce até 60 Hz (Drop C: C2 = 65 Hz)
      if (r && r.conf > (this.tune ? 0.9 : 0.8)) { const m = Math.round(69 + 12 * Math.log2(r.f / 440)); det = { t, midi: m, f: r.f, rms }; }
    }
    this.last = det ? det : (rms > thr ? this.last : null);
    if (det) this.hist.push(det);
    const cut = t - 6;
    while (this.hist.length && this.hist[0].t < cut) this.hist.shift();
    while (this.onsets.length && this.onsets[0].t < cut) this.onsets.shift();
  },
  // mede o atraso entre o som sair do aparelho e voltar pelo microfone; devolve segundos, ou null e o motivo em calWhy
  calibrating: false, calRec: null, calWhy: null,
  async calibrate(beforeStop) {
    if (this.calibrating) return null;
    this.calibrating = true; this.calWhy = null; ensureCtx();
    const was = this.on, wait = ms => new Promise(r => setTimeout(r, ms));
    try {
      await this.start();
      await wait(500);   // o celular troca a saída de som quando o microfone abre
      if (AC.state !== 'running') { try { await AC.resume(); } catch (e) {} }
      const times = CAL_AT.map(x => AC.currentTime + 0.5 + x);
      this.calRec = new Map(); times.forEach(calBeep);
      await wait((CAL_AT[CAL_AT.length - 1] + 1.4) * 1000);
      const r = calDelay(this.calRec, times); this.calWhy = r.why;
      if (r.sec != null && beforeStop) await beforeStop();   // ainda com o microfone aberto
      return r.sec;
    } finally { this.calRec = null; if (!was) this.stop(); this.calibrating = false; }
  },
};
// o celular às vezes pausa o áudio com o microfone aberto: o próximo toque na tela o retoma
if (typeof document !== 'undefined') document.addEventListener('touchend', () => { if (Mic.on && AC && AC.state !== 'running') AC.resume(); }, true);
