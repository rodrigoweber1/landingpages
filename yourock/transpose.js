// ---------- Mudar o tom: lê uma cifra (acordes acima da letra ou ChordPro), transpõe e mostra ----------
// as músicas ficam só neste aparelho (localStorage próprio): não entram nos dados do app nem na conta
const TR_KEY = 'superpick.transpose';
const TR_MAX = 200000;
const trLetters = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const trSolfa = { do: 0, re: 2, mi: 4, fa: 5, sol: 7, la: 9, si: 11 };
const TR_SH = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const TR_FL = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const TR_SOSH = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
const TR_SOFL = ['Do', 'Reb', 'Re', 'Mib', 'Mi', 'Fa', 'Solb', 'Sol', 'Lab', 'La', 'Sib', 'Si'];

// ---------- leitura de um acorde ----------
const TR_SUF = '(?:maj|min|dim|aug|sus|add|omit|no|alt|M|m|°|º|ø|Δ|\\+|-|#|b|♯|♭|\\d{1,2}|\\([^()\\s]{1,14}\\)|\\/(?=[0-9#b+\\-(]))*';
const TR_SO = '(?:D[OoÓó]|R[EeÉé]|M[Ii]|F[AaÁá]|S[Oo][Ll]|L[AaÁá]|S[Ii])';
const TR_RX_EN = new RegExp('^([A-G])([#b♯♭]?)(' + TR_SUF + ')(?:\\/([A-G])([#b♯♭]?))?$');
const TR_RX_SO = new RegExp('^(' + TR_SO + ')([#b♯♭]?)(' + TR_SUF + ')(?:\\/(' + TR_SO + '|[A-G])([#b♯♭]?))?$');
const trPc = (root, acc) => {
  const base = root.length === 1 ? trLetters[root] : trSolfa[root.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')];
  return (base + (acc === '#' || acc === '♯' ? 1 : acc === 'b' || acc === '♭' ? -1 : 0) + 12) % 12;
};
function trCore1(s) {
  const m = TR_RX_EN.exec(s) || TR_RX_SO.exec(s); if (!m) return null;
  return { r: m[1], ra: m[2], suf: m[3], b: m[4] || null, ba: m[5] || '', so: m[1].length > 1, pc: trPc(m[1], m[2]), bass: m[4] ? trPc(m[4], m[5]) : null };
}
// "(G", "D)", "|Am|", "C*": o que sobra em volta do acorde é guardado e devolvido igual
function trChord(s) {
  let c = trCore1(s); if (c) return Object.assign(c, { pre: '', post: '' });
  const pre = /^[([{|*]*/.exec(s)[0]; let rest = s.slice(pre.length), post = '';
  while (rest) {
    c = trCore1(rest); if (c) return Object.assign(c, { pre, post });
    const last = rest.slice(-1); if (!/[)\]}|*.,;:!']/.test(last)) return null;
    post = last + post; rest = rest.slice(0, -1);
  }
  return null;
}
// "C-G", "Am|F": várias cifras coladas na mesma palavra
const trParts = w => w.split(/(\||–|—|→|,|-(?=(?:[A-G]|Do|Re|Mi|Fa|Sol|La|Si)))/).filter(x => x !== '');
const TR_NEUTRAL = /^(?:[|:[\](){}%*.,;…~/\\=+\-–—→·'!]|\d+\s?[x×]|[x×]\s?\d+|N\.?C\.?|bis)+$/i;
const TR_LABEL = /^\(?(?:intro|introdução|introducción|outro|solo|coro|estribillo|refrão|refrao|verso|estrofa|estrofe|ponte|puente|bridge|chorus|verse|final|fim|fin|interlúdio|interludio|riff|pré-refrão|pre-chorus|break|coda)\)?\d*[:.]?$/i;
function trWordKind(w) {
  if (TR_NEUTRAL.test(w) || TR_LABEL.test(w)) return 'n';
  if (trChord(w)) return 'c';
  const p = trParts(w); if (p.length > 1 && p.every(x => TR_NEUTRAL.test(x) || x === '-' || trChord(x))) return p.some(trChord) ? 'c' : 'n';
  return null;
}
const TR_PREFIX = /^(\s*(?:\[[^\]]{1,30}\]|[A-Za-zÀ-ú][A-Za-zÀ-ú0-9 º°.'-]{0,22}:))(.*)$/;
// separa um rótulo no começo ("[Intro]", "Refrão:") do resto da linha
function trSplitLabel(line) {
  const m = TR_PREFIX.exec(line); if (!m) return { label: '', rest: line };
  const inner = m[1].trim().replace(/^\[|\]$|:$/g, ''); if (trChord(inner)) return { label: '', rest: line };
  return { label: m[1], rest: m[2] };
}
const trIsTab = l => /^\s*[A-Ga-g]?[#b]?\s*[|:].*-{2,}/.test(l) || /^\s*[A-Ga-g][#b]?\s*-{3,}/.test(l);
function trIsChordLine(line) {
  if (trIsTab(line)) return false;
  const words = trSplitLabel(line).rest.trim().split(/\s+/).filter(Boolean); if (!words.length) return false;
  let n = 0; for (const w of words) { const k = trWordKind(w); if (!k) return false; if (k === 'c') n++; }
  if (n > 1 && n === words.length && words.every(w => w === words[0]) && /^(La|Si|Mi|Do|Re|Fa)$/.test(words[0])) return false;   // "La La La" é letra
  return n > 0;
}
const TR_KEYLINE = /^(\s*(?:key|tom|tono|tonalidad|tonalidade)\s*:\s*)(\S+)(.*)$/i;
const TR_DIR = /^\s*\{\s*([a-z_]+)\s*:?\s*([^}]*)\}\s*$/i;
const trHasPro = l => { const m = l.match(/\[[^\]\s]{1,16}\]/g); return !!m && m.some(x => trChord(x.slice(1, -1))) && !(m.length === 1 && trSplitLabel(l).label); };

const trIsLyric = l => !!l && !!l.trim() && !trIsChordLine(l) && !trIsTab(l) && !TR_DIR.test(l) && !TR_KEYLINE.test(l) && !trHasPro(l) && !/^\s*\[[^\]]+\]\s*$/.test(l);

// número de página e "↑ Índice", que vêm junto ao copiar de um PDF (separados ou na mesma linha)
const TR_PAGE = /^\s*(?:\d{1,3}|(?:\d{1,3}\s*)?↑\s*[ÍI]ndice(?:\s*\d{1,3})?|\d{1,3}\s+[ÍI]ndice)\s*$/;
// tira as marcas de página; se a página terminou numa linha de acordes e a seguinte começa pela letra, junta as duas
function trNoPages(lines) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    let j = i, page = false;
    while (j < lines.length && (!lines[j] || TR_PAGE.test(lines[j]))) { if (lines[j]) page = true; j++; }
    if (!page) { out.push(lines[i]); continue; }
    const before = out[out.length - 1], after = lines[j];
    const split = !!before && !trSplitLabel(before).label && trIsChordLine(before) && trIsLyric(after) && !TR_KEYLINE.test(lines[j + 1] || '');   // texto seguido de "Key:" é o título da música seguinte
    if (!split) for (let k = i; k < j; k++) if (!lines[k]) out.push('');
    i = j - 1;
  }
  return out;
}

// ---------- leitura da música inteira ----------
function trParse(text) {
  const raw = trNoPages(String(text || '').replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ').split('\n').map(l => l.replace(/\t/g, '        ').replace(/\s+$/, '')));
  const out = []; let title = '', key = null;
  for (let i = 0; i < raw.length; i++) {
    const l = raw[i], d = TR_DIR.exec(l), k = TR_KEYLINE.exec(l);
    if (!l.trim()) { out.push({ t: 'blank', s: '' }); continue; }
    if (d) {
      const name = d[1].toLowerCase();
      if (name === 'title' || name === 't') { title = title || d[2].trim(); out.push({ t: 'title', s: l, show: d[2].trim() }); continue; }
      if ((name === 'key' || name === 'k') && trChord(d[2].trim())) { key = trChord(d[2].trim()); out.push({ t: 'dirkey', s: l, word: d[2].trim() }); continue; }
      out.push({ t: 'dir', s: l, show: d[2].trim() }); continue;
    }
    if (k && trChord(k[2])) { key = trChord(k[2]); out.push({ t: 'key', s: l, head: k[1], word: k[2], tail: k[3] }); continue; }
    if (trIsTab(l)) { out.push({ t: 'tab', s: l }); continue; }
    if (trHasPro(l)) { out.push({ t: 'pro', s: l }); continue; }
    if (trIsChordLine(l)) {
      const nx = raw[i + 1];
      if (!trSplitLabel(l).label && trIsLyric(nx)) { out.push({ t: 'pair', s: l, lyric: nx }); i++; continue; }
      out.push({ t: 'chords', s: l }); continue;
    }
    if (!title && !out.some(x => x.t !== 'blank')) title = l.trim().slice(0, 80);
    out.push({ t: 'text', s: l });
  }
  return { lines: out, title, key, accent: /(?:^|[\s|(\[/])(?:D[óÓ]|R[éÉ]|F[áÁ]|L[áÁ])(?![a-zà-ú])/m.test(out.filter(x => x.t === 'pair' || x.t === 'chords' || x.t === 'pro').map(x => x.s).join('\n')) };
}
// todos os acordes da música, na ordem
function trAllChords(song) {
  const all = [], add = w => trParts(w).forEach(p => { const c = trChord(p); if (c) all.push(c); });
  for (const x of song.lines) {
    if (x.t === 'chords' || x.t === 'pair') trSplitLabel(x.s).rest.split(/\s+/).filter(Boolean).forEach(w => { if (trWordKind(w) === 'c') add(w); });
    else if (x.t === 'pro') (x.s.match(/\[[^\]\s]{1,16}\]/g) || []).forEach(b => add(b.slice(1, -1)));
  }
  return all;
}
const trIsMinor = c => /^(?:m(?!aj)|min|-)/.test(c.suf);
// tom: o que a cifra informa; sem isso, o último acorde (costuma ser a "casa" da música)
function trGuessKey(song) {
  if (song.key) return { pc: song.key.pc, m: trIsMinor(song.key), told: true };
  const all = trAllChords(song); if (!all.length) return { pc: 0, m: false, told: false };
  const c = all[all.length - 1]; return { pc: c.pc, m: trIsMinor(c), told: false };
}

// ---------- transposição ----------
const TR_FLATKEY = { false: [5, 10, 3, 8, 1], true: [2, 7, 0, 5, 10, 3] };
function trName(pc, like, flat, uni, accent) {
  let n;
  if (like.length === 1) n = (flat ? TR_FL : TR_SH)[pc];
  else {
    n = (flat ? TR_SOFL : TR_SOSH)[pc];
    if (accent || /[ÓóÉéÁá]/.test(like)) n = n.replace(/^Do/, 'Dó').replace(/^Re/, 'Ré').replace(/^Fa/, 'Fá').replace(/^La/, 'Lá');
    if (like === like.toUpperCase()) n = n.toUpperCase().replace(/B$/, 'b');
  }
  return uni ? n.replace('#', '♯').replace(/(?<=.)b$/, '♭') : n;
}
// o = { n: semitons, flat: usar bemóis, keep: não mexer na escrita original }
function trWord(w, o) {
  if (o.keep) return w;
  const one = x => {
    const c = trChord(x); if (!c) return x;
    const uni = /[♯♭]/.test(c.ra + c.ba);
    return c.pre + trName((c.pc + o.n + 24) % 12, c.r, o.flat, uni, o.accent) + c.suf + (c.b ? '/' + trName((c.bass + o.n + 24) % 12, c.b, o.flat, uni, o.accent) : '') + c.post;
  };
  return trChord(w) ? one(w) : trParts(w).map(one).join('');
}
// linha só de acordes: cada um fica na coluna onde estava; quem cresce empurra o seguinte em pelo menos um espaço
function trLine(line, o) {
  const { label, rest } = trSplitLabel(line); let out = label; const re = /\S+/g; let m;
  while ((m = re.exec(rest))) {
    const col = Math.max(label.length + m.index, out.length > label.length ? out.length + 1 : out.length);
    out += ' '.repeat(col - out.length) + (trWordKind(m[0]) === 'c' ? trWord(m[0], o) : m[0]);
  }
  return out;
}
function trText(song, o) {
  o = Object.assign({ accent: song.accent }, o);
  return song.lines.map(x => {
    if (x.t === 'pair') return trLine(x.s, o) + '\n' + x.lyric;
    if (x.t === 'chords') return trLine(x.s, o);
    if (x.t === 'pro') return x.s.replace(/\[([^\]\s]{1,16})\]/g, (m, c) => (trChord(c) ? '[' + trWord(c, o) + ']' : m));
    if (x.t === 'key') return x.head + trWord(x.word, o) + x.tail;
    if (x.t === 'dirkey') return x.s.replace(x.word, trWord(x.word, o));
    return x.s;
  }).join('\n');
}

// ---------- onde cada acorde cai na letra ----------
// Há dois tipos de cifra: a feita em letra de máquina (a coluna do acorde é a posição na letra) e a feita em letra
// comum, como a de um PDF ou documento (o espaço é mais estreito que as letras: a posição se mede em largura)
let trCtx = null;
const trWidth = s => { if (!trCtx) { trCtx = document.createElement('canvas').getContext('2d'); trCtx.font = '100px Helvetica, Arial, sans-serif'; } return trCtx.measureText(s).width; };
function trIndex(chordLine, col, lyric, prop) {
  if (!prop) return col;
  const x = trWidth(chordLine.slice(0, col)), full = trWidth(lyric);
  if (x > full) return lyric.length + Math.round((x - full) / trWidth('n'));
  let best = 0, dist = Infinity; for (let i = 0; i <= lyric.length; i++) { const d = Math.abs(trWidth(lyric.slice(0, i)) - x); if (d < dist) { dist = d; best = i; } }
  return best;
}
function trAnchors(x, prop, o) {
  const list = [], re = /\S+/g; let m;
  while ((m = re.exec(x.s))) {
    let i = trIndex(x.s, m.index, x.lyric, prop);
    if (i > 0 && i <= x.lyric.length && x.lyric[i - 1] !== ' ' && (i === 1 || x.lyric[i - 2] === ' ')) i -= 1;         // um passo depois do começo da palavra: começo
    else {
      const m2 = /^(\S?\s+)(?=\S)/.exec(x.lyric.slice(i)), longa = i > 1 && x.lyric[i - 1] !== ' ' && x.lyric[i - 2] !== ' ';   // no fim de uma palavra: começo da próxima
      if (m2 && (x.lyric[i] === ' ' || longa)) i += m2[1].length;
    }
    list.push({ i, text: trWordKind(m[0]) === 'c' ? trWord(m[0], o) : m[0], c: trWordKind(m[0]) === 'c' });
  }
  return list;
}
// escolhe o tipo: o certo põe mais acordes no começo das palavras e menos depois do fim da linha
function trDetectProp(song) {
  const score = prop => {
    let hit = 0, over = 0, n = 0;
    for (const x of song.lines) {
      if (x.t !== 'pair') continue; const re = /\S+/g; let m;
      while ((m = re.exec(x.s))) { const i = trIndex(x.s, m.index, x.lyric, prop); n++; if (i > x.lyric.length + 1) over++; else if (i === 0 || x.lyric[i - 1] === ' ' || x.lyric[i - 2] === ' ' && x.lyric[i - 1] !== ' ') hit++; }
    }
    return n ? (hit - 1.5 * over) / n : 0;
  };
  return score(true) > score(false) + 0.08;
}

// ---------- tipo do acorde para o desenho e o som ----------
const TR_ALIAS = { '7M': 'maj7', M7: 'maj7', '7+': 'maj7', 4: 'sus4', 2: 'sus2', 'm7(b5)': 'm7b5', 'm7/5-': 'm7b5', 'm7(5-)': 'm7b5', 'm5-/7': 'm7b5', 'm(7M)': 'mmaj7', m7M: 'mmaj7', 'º': 'dim', 'º7': 'dim7', '7sus': '7sus4', '7(4)': '7sus4', '7/4': '7sus4', sus7: '7sus4', '(9)': 'add9', add2: 'add9', '7(9)': '9', '7/9': '9', 'm7(9)': 'm9', '5+': 'aug', '(#5)': 'aug' };
function trQual(suf) {
  const s = suf.replace(/♯/g, '#').replace(/♭/g, 'b');
  const d = QUAL.find(q => q.al.includes(s)); if (d) return d;
  const k = TR_ALIAS[s]; return k != null ? QUAL.find(q => q.k === k) : null;   // tipo que não conheço: sem desenho (melhor que um desenho errado)
}
// capotraste: em qual casa as formas ficam mais fáceis (acordes abertos)
const TR_EASY = { ':0': 1, ':9': 1, ':7': 1, ':4': 1, ':2': 1, ':5': .35, 'm:9': 1, 'm:4': 1, 'm:2': 1, 'm:11': .35, '7:0': .8, '7:9': 1, '7:7': 1, '7:4': 1, '7:2': 1, '7:11': .8, 'm7:9': 1, 'm7:4': 1, 'm7:2': .8, 'maj7:0': 1, 'maj7:9': .8, 'maj7:2': .8, 'maj7:5': .7, 'maj7:7': .6, 'sus4:2': 1, 'sus4:9': 1, 'sus4:4': .8, 'sus2:2': 1, 'sus2:9': 1, 'add9:0': .8, '7sus4:9': .8, '7sus4:4': .6 };
function trCapo(chords) {
  const known = chords.map(c => { const q = trQual(c.suf); return q ? { pc: c.pc, k: q.k } : null; }).filter(Boolean);
  if (!known.length) return null;
  const score = c => known.reduce((a, x) => a + (TR_EASY[x.k + ':' + ((x.pc - c + 12) % 12)] || 0), 0) / known.length;
  let best = 0; for (let c = 1; c <= 7; c++) if (score(c) > score(best) + .001) best = c;
  return { fret: score(best) > score(0) + .15 ? best : 0, plain: score(0) };
}

// ---------- estado (só neste aparelho) ----------
let trStore = null;
function trLoad() {
  if (trStore) return trStore;
  let s = null; try { s = JSON.parse(localStorage.getItem(TR_KEY) || 'null'); } catch (e) {}
  const blank = { text: '', id: null, n: 0, pref: 'auto', orig: null, capo: 0, align: 'auto', edit: true };
  trStore = { cur: Object.assign(blank, s && s.cur), songs: s && Array.isArray(s.songs) ? s.songs : [], size: (s && s.size) || 17 };
  return trStore;
}
function trSave() { try { localStorage.setItem(TR_KEY, JSON.stringify(trStore)); return true; } catch (e) { return false; } }
// tudo o que a tela precisa saber sobre a música atual
function trNow() {
  const c = trLoad().cur, song = trParse(c.text), guess = trGuessKey(song), orig = c.orig != null ? c.orig : guess.pc;
  const target = (orig + c.n + 24) % 12, flatOf = pc => (c.pref === 'b' ? true : c.pref === '#' ? false : TR_FLATKEY[guess.m].includes(pc));
  const sound = { n: c.n, flat: flatOf(target), keep: c.n === 0 && c.pref === 'auto', accent: song.accent };
  const shown = c.capo ? { n: c.n - c.capo, flat: flatOf((target - c.capo + 12) % 12), keep: false, accent: song.accent } : sound;
  const prop = c.align === 'auto' ? trDetectProp(song) : c.align === 'prop';
  return { c, song, guess, orig, target, flatOf, sound, shown, prop, chords: trAllChords(song) };
}
const trKeyName = (pc, m, flat) => (flat ? TR_FL : TR_SH)[pc] + (m ? 'm' : '');

// ---------- tela ----------
const TR_EXAMPLE = `Canção de exemplo
Tom: G
[Intro] G  D  Em  C

G                D
Aqui vai o primeiro verso
Em               C
com os acordes em cima
G           D          C     G
toque no tom e veja mudar`;
const trBtnChord = text => trParts(text).map(p => (trChord(p) ? `<button type="button" class="trc" data-act="trPlay" data-c="${esc(p)}">${esc(p)}</button>` : `<i>${esc(p)}</i>`)).join('');
function trPairHTML(lyric, anchors) {
  const list = anchors.slice().sort((a, b) => a.i - b.i);
  for (let k = 1; k < list.length; k++) if (list[k].i <= list[k - 1].i) list[k].i = list[k - 1].i + 1;
  const seg = (a, text) => `<span class="trs"><span class="trh">${a ? (a.c ? trBtnChord(a.text) : `<i>${esc(a.text)}</i>`) : ''}</span><span class="trl">${esc(text) || ' '}</span></span>`;
  const words = lyric.match(/\S+\s*|\s+/g) || []; let pos = 0, out = '';
  for (const w of words) {
    const end = pos + w.length, mine = list.filter(a => a.i >= pos && a.i < end); let inner = '', from = 0;
    if (!mine.length) inner = seg(null, w);
    else {
      if (mine[0].i > pos) { inner += seg(null, w.slice(0, mine[0].i - pos)); from = mine[0].i - pos; }
      mine.forEach((a, k) => { const to = k + 1 < mine.length ? mine[k + 1].i - pos : w.length; inner += seg(a, w.slice(from, to)); from = to; });
    }
    out += `<span class="trw">${inner}</span>`; pos = end;
  }
  out += list.filter(a => a.i >= pos).map(a => `<span class="trw">${seg(a, '')}</span>`).join('');
  return `<div class="trp">${out}</div>`;
}
function trSheetHTML(st) {
  const o = st.shown;
  return st.song.lines.map(x => {
    if (x.t === 'blank') return '<div class="trgap"></div>';
    if (x.t === 'pair') return trPairHTML(x.lyric, trAnchors(x, st.prop, o));
    if (x.t === 'pro') {
      let lyric = '', last = 0; const an = [], re = /\[([^\]\s]{1,16})\]/g; let m;
      while ((m = re.exec(x.s))) { if (!trChord(m[1])) continue; lyric += x.s.slice(last, m.index); an.push({ i: lyric.length, text: trWord(m[1], o), c: true }); last = m.index + m[0].length; }
      lyric += x.s.slice(last);
      return lyric.trim() ? trPairHTML(lyric, an) : `<div class="trrow">${an.map(a => trBtnChord(a.text)).join('')}</div>`;
    }
    if (x.t === 'chords') {
      const { label, rest } = trSplitLabel(x.s);
      return `<div class="trrow">${label ? `<b class="trsec">${esc(label.trim())}</b>` : ''}${rest.split(/\s+/).filter(Boolean).map(w => (trWordKind(w) === 'c' ? trBtnChord(trWord(w, o)) : `<i>${esc(w)}</i>`)).join('')}</div>`;
    }
    if (x.t === 'tab') return `<pre class="trtab">${esc(x.s)}</pre>`;
    if (x.t === 'key') return `<div class="trline trmeta">${esc(x.head.trim())} ${esc(trWord(x.word, o))}${esc(x.tail)}</div>`;
    if (x.t === 'dirkey') return `<div class="trline trmeta">Key: ${esc(trWord(x.word, o))}</div>`;
    if (x.t === 'title') return `<div class="trline trttl">${esc(x.show)}</div>`;
    if (x.t === 'dir') return x.show ? `<div class="trline trmeta">${esc(x.show)}</div>` : '';
    const first = st.song.lines.find(l => l.t !== 'blank') === x;
    return `<div class="trline${first ? ' trttl' : /^\s*\[[^\]]+\]\s*$|:\s*$/.test(x.s) ? ' trsec' : ''}">${esc(x.s.trim())}</div>`;
  }).join('');
}
// os acordes diferentes da música, já no tom escolhido
function trUnique(st, o) {
  const seen = new Map();
  for (const c of st.chords) { const name = trWord(c.r + c.ra + c.suf + (c.b ? '/' + c.b + c.ba : ''), o); if (!seen.has(name)) seen.set(name, trChord(name)); }
  return [...seen].map(([name, c]) => ({ name, c, q: trQual(c.suf) }));
}
const trVoicing = u => (u.q ? findVoicings(u.c.pc, u.q.iv, u.c.bass, 1)[0] || null : null);
function trSongList(s) {
  if (!s.songs.length) return '';
  return `<div class="card" style="margin-top:12px"><h2>Músicas salvas neste aparelho</h2>${s.songs.map(x => `<div class="trsaved"><button type="button" class="btn" data-act="trOpen" data-id="${x.id}" translate="no">${esc(x.title)}</button><button type="button" class="btn ghost trdel" data-act="trDel" data-id="${x.id}" aria-label="Apagar música" title="Apagar música">×</button></div>`).join('')}</div>`;
}
function viewTranspose() {
  const s = trLoad(), c = s.cur, head = '<h1>Mudar o tom</h1><div class="mut" style="margin:4px 0 12px">Cole a cifra ou abra um arquivo de texto. Ela fica salva só neste aparelho.</div>';
  if (c.edit || !c.text.trim()) {
    view.innerHTML = `${head}<div class="card"><textarea id="trTxt" translate="no" spellcheck="false" autocapitalize="off" autocorrect="off" rows="12" placeholder="${esc(T('Cole aqui a cifra,') + '\n' + T('com os acordes em cima da letra'))}">${esc(c.text)}</textarea>
      <div class="small" id="trErr" role="alert"></div>
      <div class="row trgo"><button type="button" class="btn pri" data-act="trGo">Mudar o tom</button><label class="btn" for="trFile">Abrir arquivo</label><input type="file" id="trFile" accept=".txt,.cho,.crd,.chopro,.chordpro,.pro,text/*" class="trfile"><button type="button" class="btn ghost" data-act="trExample">Ver um exemplo</button></div></div>${trSongList(s)}`;
    return;
  }
  view.innerHTML = `<h1>Mudar o tom</h1><div class="card trbar"><div class="trkey"><button type="button" class="btn" data-act="trStep" data-d="-1" aria-label="Descer meio tom" title="Descer meio tom">−</button>
      <label><span class="small mut">Tom</span><select id="trTarget" translate="no"></select></label><button type="button" class="btn" data-act="trStep" data-d="1" aria-label="Subir meio tom" title="Subir meio tom">+</button></div></div>
    <div class="trorig small mut"><label for="trOrig">Tom original</label><select id="trOrig" translate="no"></select><span id="trDiff"></span><button type="button" class="btn sm ghost" data-act="trReset">Voltar ao original</button></div>
    <div id="trCapo"></div>
    <div class="trtools"><div class="trseg" role="group" aria-label="Sustenidos ou bemóis">${[['auto', 'Auto'], ['#', '♯'], ['b', '♭']].map(([v, n]) => `<button type="button" data-act="trPref" data-v="${v}" aria-pressed="${c.pref === v}">${n}</button>`).join('')}</div>
      <div class="trseg" role="group" aria-label="Tamanho da letra"><button type="button" data-act="trSize" data-d="-1" aria-label="Letra menor">A−</button><button type="button" data-act="trSize" data-d="1" aria-label="Letra maior">A+</button></div>
    </div>
    <div class="card trsheet" id="trSheet" translate="no"></div>
    <button type="button" class="trfix" data-act="trAlign">Acordes fora do lugar? Ajustar posição</button>
    <div class="row trdo"><button type="button" class="btn pri" data-act="trKeep">Salvar</button><button type="button" class="btn" data-act="trCopy">Copiar</button><button type="button" class="btn" data-act="trDown">Baixar</button><button type="button" class="btn" data-act="trEdit">Editar texto</button></div>
    <div id="trChords"></div>`;
  trPaint();
}
// redesenha o que muda com o tom, sem remontar a tela
function trPaint() {
  const st = trNow(), { c, guess } = st; if (!$('#trSheet')) return;
  const opts = (sel, flat) => Array.from({ length: 12 }, (_, pc) => `<option value="${pc}"${pc === sel ? ' selected' : ''}>${trKeyName(pc, guess.m, flat(pc))}</option>`).join('');
  $('#trTarget').innerHTML = opts(st.target, st.flatOf);
  $('#trOrig').innerHTML = opts(st.orig, st.flatOf);
  const d = ((c.n % 12) + 12) % 12, up = d > 6 ? d - 12 : d;
  $('#trDiff').innerHTML = up ? `<b>${up > 0 ? '+' : '−'}${Math.abs(up)}</b> <span>${Math.abs(up) === 1 ? 'semitom' : 'semitons'}</span>` : '';
  document.querySelector('[data-act=trReset]').hidden = !c.n && !c.capo;
  const sheet = $('#trSheet'); sheet.style.fontSize = trStore.size + 'px'; sheet.innerHTML = trSheetHTML(st);
  const sound = trUnique(st, st.sound), cap = trCapo(st.chords.map(x => Object.assign({}, x, { pc: (x.pc + c.n + 24) % 12 }))), box = $('#trCapo');
  if (c.capo) box.innerHTML = `<div class="card trcapo on"><div><b><span>Capotraste na casa</span>\u00a0${c.capo}</b><div class="small mut"><span>A cifra mostra as formas; o som é no tom</span> <b translate="no">${trKeyName(st.target, guess.m, st.flatOf(st.target))}</b></div></div><button type="button" class="btn sm" data-act="trCapoOff">Tirar capotraste</button></div>`;
  else if (cap && cap.fret) box.innerHTML = `<div class="card trcapo"><div><b><span>Mais fácil com capotraste na casa</span>\u00a0${cap.fret}</b><div class="small mut"><span>Formas:</span> <span translate="no">${esc(trUnique(st, { n: c.n - cap.fret, flat: st.flatOf((st.target - cap.fret + 12) % 12), accent: st.song.accent }).map(u => u.name).slice(0, 8).join('  '))}</span></div></div><button type="button" class="btn sm" data-act="trCapoOn" data-f="${cap.fret}">Usar capotraste</button></div>`;
  else box.innerHTML = '';
  const shapes = c.capo ? trUnique(st, st.shown) : sound;
  $('#trChords').innerHTML = shapes.length ? `<h2 class="trh2">Acordes da música</h2><div class="chgrid trgrid">${shapes.slice(0, 16).map(u => { const v = trVoicing(u); return `<button type="button" class="chv trtile" data-act="trPlay" data-c="${esc(u.name)}"><b translate="no">${esc(u.name)}</b>${v ? chordLite(v, u.c.pc) : '<span class="small mut">sem desenho</span>'}</button>`; }).join('')}</div>
    ${shapes.filter(u => u.q).length > 1 ? '<button type="button" class="btn pri trpractice" data-act="trPractice">Praticar as trocas</button>' : ''}` : '<p class="mut">Não encontrei acordes nesse texto. Toque em "Editar texto" e deixe os acordes em uma linha acima da letra.</p>';
}
function trStart(text, extra) {
  const s = trLoad();
  s.cur = Object.assign({ text, id: null, n: 0, pref: 'auto', orig: null, capo: 0, align: 'auto', edit: false }, extra); trSave(); viewTranspose(); window.scrollTo(0, 0);
}
const trTitle = st => st.song.title || trUnique(st, st.sound).map(u => u.name).slice(0, 4).join(' ') || T('Música sem nome');
const trSet = patch => { Object.assign(trLoad().cur, patch); trSave(); trPaint(); };
const trActs = {
  trGo() {
    const t = $('#trTxt').value;
    if (!t.trim()) { $('#trErr').textContent = T('Cole uma cifra primeiro.'); return; }
    if (!trAllChords(trParse(t)).length) { $('#trErr').textContent = T('Não encontrei acordes. Deixe os acordes em uma linha acima da letra.'); return; }
    const c = trLoad().cur, same = c.text === t;
    trStart(t.slice(0, TR_MAX), same ? Object.assign({}, c, { edit: false }) : { id: c.id });
  },
  trExample() { trStart(TR_EXAMPLE); },
  trEdit() { trLoad().cur.edit = true; trSave(); viewTranspose(); window.scrollTo(0, 0); },
  trStep(d) { const c = trLoad().cur; let n = c.n + +d.d; if (n > 11) n -= 12; if (n < -11) n += 12; trSet({ n }); },
  trReset() { trSet({ n: 0, capo: 0 }); },
  trPref(d) { trSet({ pref: d.v }); document.querySelectorAll('[data-act=trPref]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v)); },
  trSize(d) { const s = trLoad(); s.size = Math.max(13, Math.min(26, s.size + +d.d)); trSave(); $('#trSheet').style.fontSize = s.size + 'px'; },
  trCapoOn(d) { trSet({ capo: +d.f }); },
  trCapoOff() { trSet({ capo: 0 }); },
  trAlign() { const st = trNow(); trSet({ align: st.prop ? 'mono' : 'prop' }); toast(T('Posição dos acordes ajustada. Toque de novo para voltar.')); },
  trPlay(d) { const c = trChord(d.c); if (!c) return; const q = trQual(c.suf), v = q && trVoicing({ c, q }); if (v) { const capo = trLoad().cur.capo; ensureCtx(); v.f.map((f, s) => (f >= 0 ? OPEN[s] + f + capo : null)).filter(x => x != null).forEach((m, k) => pluck(AC.currentTime + k * 0.055, m, 1.8)); } },
  trPractice() {
    const st = trNow(), list = trUnique(st, st.shown).filter(u => u.q).slice(0, SEQ_MAX);
    CH.stext = list.map(u => (u.q ? TR_SH[u.c.pc] + u.q.k + (u.c.bass != null ? '/' + TR_SH[u.c.bass] : '') : '')).join(' '); CH.mode = 'seq'; location.hash = '#/chords';
  },
  trKeep() {
    const s = trLoad(), st = trNow(), c = s.cur;
    if (!c.id) c.id = 'm' + Date.now().toString(36);
    const item = { id: c.id, title: trTitle(st), text: c.text, n: c.n, pref: c.pref, orig: c.orig, capo: c.capo, align: c.align };
    s.songs = [item, ...s.songs.filter(x => x.id !== c.id)].slice(0, 200);
    toast(T(trSave() ? 'Música salva neste aparelho' : 'Não consegui salvar: o aparelho está sem espaço'));
  },
  trOpen(d) { const x = trLoad().songs.find(y => y.id === d.id); if (x) trStart(x.text, { id: x.id, n: x.n, pref: x.pref, orig: x.orig, capo: x.capo, align: x.align }); },
  trDel(d) {
    const s = trLoad(), x = s.songs.find(y => y.id === d.id); if (!x || !confirm(T('Apagar música') + ': ' + x.title + '?')) return;
    s.songs = s.songs.filter(y => y.id !== d.id); if (s.cur.id === d.id) s.cur.id = null; trSave(); viewTranspose();
  },
  trCopy() {
    const st = trNow(), text = (st.c.capo ? 'Capo: ' + st.c.capo + '\n' : '') + trText(st.song, st.shown);
    const fail = () => toast(T('Não consegui copiar. Use o botão Baixar.'));
    navigator.clipboard ? navigator.clipboard.writeText(text).then(() => toast(T('Cifra copiada')), fail) : fail();
  },
  trDown() {
    const st = trNow(), text = (st.c.capo ? 'Capo: ' + st.c.capo + '\n' : '') + trText(st.song, st.shown);
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + text], { type: 'text/plain;charset=utf-8' }));
    a.download = (trTitle(st).replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'cifra') + ' (' + trKeyName(st.target, st.guess.m, st.flatOf(st.target)) + ').txt';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  },
};
document.addEventListener('input', e => { if (e.target.id === 'trTxt') { const c = trLoad().cur; c.text = e.target.value.slice(0, TR_MAX); c.n = 0; c.orig = null; c.capo = 0; c.align = 'auto'; c.edit = true; trSave(); $('#trErr').textContent = ''; } });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'trTarget') { const st = trNow(); let n = (+t.value - st.orig + 12) % 12; if (n > 6) n -= 12; trSet({ n }); }
  else if (t.id === 'trOrig') { const st = trNow(); trSet({ orig: +t.value, n: st.c.n }); }
  else if (t.id === 'trFile' && t.files[0]) {
    const f = t.files[0], err = m => { const e2 = $('#trErr'); if (e2) e2.textContent = T(m); t.value = ''; };
    if (/\.(pdf|docx?|pages|rtf|odt)$/i.test(f.name)) return err('PDF e Word ainda não são lidos: copie o texto da música e cole aqui.');
    if (f.size > TR_MAX) return err('Arquivo grande demais. Abra uma música por vez.');
    f.arrayBuffer().then(buf => {
      const b = new Uint8Array(buf); if (b.includes(0) || (b[0] === 37 && b[1] === 80 && b[2] === 68 && b[3] === 70)) return err('Esse arquivo não é de texto. Copie o texto da música e cole aqui.');
      let text; try { text = new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (e3) { text = new TextDecoder('windows-1252').decode(b); }   // cifras antigas em .txt
      if (!trAllChords(trParse(text)).length) { trLoad().cur.text = text; viewTranspose(); return err('Não encontrei acordes. Deixe os acordes em uma linha acima da letra.'); }
      trStart(text.replace(/^\uFEFF/, ''));
    }, () => err('Não consegui abrir o arquivo.'));
  }
});
