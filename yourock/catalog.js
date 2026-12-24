'use strict';
// Categorias do Explore: Mão esquerda, Mão direita e Repertório (músicas ligadas aos exercícios).
// Ligado para todo mundo desde a 1.30.0. Para desligar num aparelho: abra o app com ?cats=0 (guarda localStorage 'yr.cats' = '0'); ?cats=1 liga de novo.
// Nada é apagado: cada exercício que já existia ganhou uma categoria e uma subcategoria; os novos entram junto.
(function () { const m = /[?&]cats=([01])/.exec(location.search); if (m) try { localStorage.setItem('yr.cats', m[1]); } catch (e) {} })();
const catsOn = () => { try { return localStorage.getItem('yr.cats') !== '0'; } catch (e) { return true; } };
const tr3 = (pt, en, es) => { DICT[pt] = [pt, en, es]; return pt; };   // registra a tradução e devolve o texto em português

const CATS = {
  left:  { n: tr3('Mão esquerda', 'Left hand', 'Mano izquierda'), subs: {
    coord:  tr3('Coordenação', 'Coordination', 'Coordinación'),
    chords: tr3('Acordes', 'Chords', 'Acordes'),
    scales: tr3('Escalas', 'Scales', 'Escalas'),
    tech:   tr3('Técnicas da mão esquerda', 'Left-hand techniques', 'Técnicas de mano izquierda') } },
  right: { n: tr3('Mão direita', 'Right hand', 'Mano derecha'), subs: {
    rhythm:  tr3('Ritmos', 'Rhythms', 'Ritmos'),
    pick:    tr3('Exercícios de palheta', 'Pick exercises', 'Ejercicios de púa'),
    fingers: tr3('Exercícios de dedos', 'Fingerstyle exercises', 'Ejercicios de dedos'),
    arp:     tr3('Arpejos', 'Arpeggios', 'Arpegios') } },
  rep:   { n: tr3('Repertório', 'Repertoire', 'Repertorio'), subs: {} },
};
const SUBNAME = Object.assign({}, CATS.left.subs, CATS.right.subs);
const SUBCAT = Object.fromEntries(Object.entries(SUBNAME).map(([k]) => [k, CATS.left.subs[k] ? 'left' : 'right']));
const SUB_FOCUS = { coord: 'mech', chords: 'chords', scales: 'lead', tech: 'legato', rhythm: 'rhythm', pick: 'pick', fingers: 'chords', arp: 'chords' };
// categoria de cada exercício (os antigos pelo tipo de trabalho; os novos trazem a sua)
function catOf(e) {
  if (e.cat) return [e.cat, e.sc];
  switch (e.focus) {
    case 'mech': return ['left', 'coord'];
    case 'lead': return ['left', 'scales'];
    case 'legato': return ['left', 'tech'];
    case 'pick': return ['right', 'pick'];
    case 'sweep': return ['right', 'arp'];
    case 'rhythm': return ['right', 'rhythm'];
    default: return /^arp(AmC|EmAm|4|AmDmE)$/.test(e.id) ? ['right', 'arp'] : ['left', 'chords'];
  }
}

// ---------- exercícios novos ----------
const NX = [];
// nx(id, nível, BPM inicial, BPM meta, categoria, subcategoria, [nome pt,en,es], [descrição pt,en,es], notas ou padrão, opções)
const nx = (id, l, b, t, c, s, name, desc, data, o = {}) => NX.push(Object.assign({ id, l, b, t, c, s, name, desc, data }, o));
const rep = (a, n) => Array(n).fill(a).flat();
// esquerda · coordenação
nx('coDiag', 1, 50, 100, 'left', 'coord',
  ['Coordenação: um dedo por corda em diagonal', 'Coordination: one finger per string on a diagonal', 'Coordinación: un dedo por cuerda en diagonal'],
  ['Dedos 1-2-3-4 nas casas 5, 6, 7 e 8, trocando de corda a cada nota, subindo e descendo. A palheta precisa chegar à corda junto com o dedo.', 'Fingers 1-2-3-4 on frets 5, 6, 7 and 8, changing string on every note, up and down. The pick has to reach the string together with the finger.', 'Dedos 1-2-3-4 en los trastes 5, 6, 7 y 8, cambiando de cuerda en cada nota, subiendo y bajando. La púa tiene que llegar a la cuerda junto con el dedo.'],
  rep(updown([[5, 5], [4, 6], [3, 7], [2, 8]]), 4));
nx('coSkipStr', 2, 60, 110, 'left', 'coord',
  ['Coordenação: dedos 1-3-2-4 em cordas alternadas', 'Coordination: fingers 1-3-2-4 on alternate strings', 'Coordinación: dedos 1-3-2-4 en cuerdas alternas'],
  ['Cada grupo de quatro notas usa duas cordas com uma corda no meio. Mantenha a palhetada alternada enquanto a mão esquerda muda de dedo.', 'Each group of four notes uses two strings with one string in between. Keep the picking alternate while the fretting hand changes fingers.', 'Cada grupo de cuatro notas usa dos cuerdas con una cuerda en medio. Mantén la púa alterna mientras la mano izquierda cambia de dedo.'],
  [0, 1, 2, 3].flatMap(b => [[b, 5], [b + 2, 7], [b, 6], [b + 2, 8]]));
nx('coIndep', 2, 60, 110, 'left', 'coord',
  ['Independência dos dedos: 1-4-2-3', 'Finger independence: 1-4-2-3', 'Independencia de los dedos: 1-4-2-3'],
  ['Em cada corda, toque as casas 5, 8, 6 e 7 com os dedos 1, 4, 2 e 3. O dedo mínimo e o anular são os que mais precisam de treino.', 'On each string, play frets 5, 8, 6 and 7 with fingers 1, 4, 2 and 3. The pinky and ring finger need the most work.', 'En cada cuerda, toca los trastes 5, 8, 6 y 7 con los dedos 1, 4, 2 y 3. El meñique y el anular son los que más práctica necesitan.'],
  [1, 2, 3, 4, 5].flatMap(s => [5, 8, 6, 7].map(f => [s, f])));
nx('riffSNA', 1, 60, 110, 'left', 'coord',
  ['Riff em uma corda: Mi, Mi, Sol, Mi, Ré, Dó, Si', 'One-string riff: E, E, G, E, D, C, B', 'Riff en una cuerda: Mi, Mi, Sol, Mi, Re, Do, Si'],
  ['Sete notas na corda Lá (casas 7, 7, 10, 7, 5, 3 e 2). Um riff famoso que treina o deslocamento da mão esquerda sem olhar.', 'Seven notes on the A string (frets 7, 7, 10, 7, 5, 3 and 2). A famous riff that trains shifting the fretting hand without looking.', 'Siete notas en la cuerda La (trastes 7, 7, 10, 7, 5, 3 y 2). Un riff famoso que entrena el desplazamiento de la mano izquierda sin mirar.'],
  rep([[1, 7], [1, 7], [1, 10], [1, 7], [1, 5], [1, 3], [1, 2]], 3));
// esquerda · acordes
const T1 = ['D', '-', '-', '-', 'D', '-', '-', '-'], T2 = ['D', '-', 'D', '-', 'D', '-', 'D', '-'], POP = ['D', '-', 'D', 'U', '-', 'U', 'D', 'U'];
nx('rTransDCG', 1, 50, 100, 'left', 'chords',
  ['Troca de acordes D–C–G', 'Chord changes D–C–G', 'Cambio de acordes D–C–G'],
  ['Três acordes abertos de rock e country em sequência. Uma passada por compasso: troque antes do tempo 1.', 'Three open chords from rock and country in a row. One strum per bar: change before beat 1.', 'Tres acordes abiertos de rock y country seguidos. Un rasgueo por compás: cambia antes del tiempo 1.'],
  T1, { r: 1, chords: ['D', 'C', 'G'], focus: 'chords' });
nx('rTransGDAmC', 1, 50, 100, 'left', 'chords',
  ['Troca de acordes G–D–Am–C', 'Chord changes G–D–Am–C', 'Cambio de acordes G–D–Am–C'],
  ['Quatro acordes abertos em ciclo. O Am e o C dividem dedos: deixe o dedo 3 quase parado.', 'Four open chords in a loop. Am and C share fingers: keep finger 3 almost still.', 'Cuatro acordes abiertos en ciclo. Am y C comparten dedos: deja el dedo 3 casi quieto.'],
  T1, { r: 1, chords: ['G', 'D', 'Am', 'C'], focus: 'chords' });
nx('rPwEDA', 1, 50, 100, 'left', 'chords',
  ['Power chords: troca E5–D5–A5', 'Power chords: change E5–D5–A5', 'Power chords: cambio E5–D5–A5'],
  ['Três power chords de rock. Deslize a forma sem levantar a mão do braço e toque só as cordas do acorde.', 'Three rock power chords. Slide the shape without lifting your hand from the neck and play only the chord strings.', 'Tres power chords de rock. Desliza la forma sin levantar la mano del mástil y toca solo las cuerdas del acorde.'],
  T1, { r: 1, chords: ['E5', 'D5', 'A5'], focus: 'chords' });
nx('rTransDsus', 2, 60, 100, 'left', 'chords',
  ['Troca de acordes D–Dsus2–Dsus4', 'Chord changes D–Dsus2–Dsus4', 'Cambio de acordes D–Dsus2–Dsus4'],
  ['O acorde de Ré com um dedo que sobe e desce. Poucos dedos mudam, então o foco é o tempo exato da troca.', 'The D chord with one finger that moves up and down. Few fingers change, so the focus is the exact timing of the change.', 'El acorde de Re con un dedo que sube y baja. Cambian pocos dedos, así que el foco está en el tiempo exacto del cambio.'],
  T1, { r: 1, chords: ['D', 'Dsus2', 'Dsus4'], focus: 'chords' });
nx('rTransCGDAE', 2, 50, 90, 'left', 'chords',
  ['Troca de acordes C–G–D–A–E', 'Chord changes C–G–D–A–E', 'Cambio de acordes C–G–D–A–E'],
  ['Cinco acordes abertos em quintas descendentes. É um ciclo longo: respire entre os acordes e troque antes do tempo 1.', 'Five open chords descending in fifths. A long loop: breathe between the chords and change before beat 1.', 'Cinco acordes abiertos en quintas descendentes. Ciclo largo: respira entre los acordes y cambia antes del tiempo 1.'],
  T1, { r: 1, chords: ['C', 'G', 'D', 'A', 'E'], focus: 'chords' });
nx('rBarreCGAmF', 2, 50, 90, 'left', 'chords',
  ['Troca com pestana C · G · Am · F', 'Barre change C · G · Am · F', 'Cambio con cejilla C · G · Am · F'],
  ['A progressão mais usada do pop, com o F em pestana no fim. Prepare o indicador antes do tempo 1 do F.', 'The most used pop progression, with the barre F at the end. Prepare your index finger before beat 1 of F.', 'La progresión más usada del pop, con el F en cejilla al final. Prepara el índice antes del tiempo 1 del F.'],
  T2, { r: 1, chords: ['C', 'G', 'Am', 'F'], focus: 'chords' });
nx('rBarreCFG', 2, 60, 110, 'left', 'chords',
  ['Troca com pestana C · F · G', 'Barre change C · F · G', 'Cambio con cejilla C · F · G'],
  ['Os três acordes I, IV e V em Dó, com o F em pestana. Rasgueado pop, sem parar a mão direita na troca.', 'The I, IV and V chords in C, with the barre F. Pop strum, without stopping your right hand on the change.', 'Los acordes I, IV y V en Do, con el F en cejilla. Rasgueo pop, sin parar la mano derecha en el cambio.'],
  POP, { r: 1, chords: ['C', 'F', 'G'], focus: 'chords' });
nx('rBarreHotel', 3, 50, 90, 'left', 'chords',
  ['Troca com pestana Bm · F# · A · E · G · D · Em · F#', 'Barre change Bm · F# · A · E · G · D · Em · F#', 'Cambio con cejilla Bm · F# · A · E · G · D · Em · F#'],
  ['Oito acordes em ciclo, com Bm e F# em pestana. Comece bem devagar e só suba o BPM quando a troca do F# sair sem pressa.', 'Eight chords in a loop, with Bm and F# as barre chords. Start very slowly and raise the BPM only when the F# change comes without rushing.', 'Ocho acordes en ciclo, con Bm y F# en cejilla. Empieza muy despacio y sube el BPM solo cuando el cambio al F# salga sin prisa.'],
  T1, { r: 1, chords: ['Bm', 'F#', 'A', 'E', 'G', 'D', 'Em', 'F#'], focus: 'chords' });
// esquerda · escalas
nx('pentEm', 1, 50, 100, 'left', 'scales',
  ['Pentatônica menor – Mi, com cordas soltas', 'Minor pentatonic – E, with open strings', 'Pentatónica menor – Mi, con cuerdas al aire'],
  ['A mesma escala de blues e rock, na tonalidade mais fácil do braço: usa cordas soltas e as casas 2 e 3.', 'The same blues and rock scale in the easiest key on the neck: open strings and frets 2 and 3.', 'La misma escala de blues y rock en la tonalidad más fácil del mástil: usa cuerdas al aire y los trastes 2 y 3.'],
  updown(flat([[0, 3], [0, 2], [0, 2], [0, 2], [0, 3], [0, 3]])), { one: 1 });
nx('majC', 1, 50, 100, 'left', 'scales',
  ['Escala de Dó maior – posição aberta', 'C major scale – open position', 'Escala de Do mayor – posición abierta'],
  ['A escala maior que você já conhece (dó, ré, mi, fá, sol, lá, si, dó…), subindo e descendo pelas cordas soltas e as primeiras casas.', 'The major scale you already know (do, re, mi, fa, sol, la, ti, do…), up and down the open strings and first frets.', 'La escala mayor que ya conoces (do, re, mi, fa, sol, la, si, do…), subiendo y bajando por las cuerdas al aire y los primeros trastes.'],
  updown([[1, 3], [2, 0], [2, 2], [2, 3], [3, 0], [3, 2], [4, 0], [4, 1], [4, 3], [5, 0], [5, 1], [5, 3]]), { one: 1 });
nx('bluesEm', 2, 50, 100, 'left', 'scales',
  ['Escala blues – Mi, com cordas soltas', 'Blues scale – E, with open strings', 'Escala blues – Mi, con cuerdas al aire'],
  ['Pentatônica de Mi com a blue note (Si bemol, casa 1 da corda Lá). Passe por ela sem parar: é o tempero do blues.', 'The E pentatonic with the blue note (B flat, fret 1 of the A string). Pass through it without stopping: it is the flavour of the blues.', 'La pentatónica de Mi con la blue note (Si bemol, traste 1 de la cuerda La). Pasa por ella sin parar: es el sabor del blues.'],
  updown(flat([[0, 3], [0, 1, 2], [0, 2], [0, 2], [0, 3], [0, 3]])), { one: 1 });
nx('pent4pos', 2, 60, 110, 'left', 'scales',
  ['Pentatônica menor – posição 4', 'Minor pentatonic – position 4', 'Pentatónica menor – posición 4'],
  ['Quarta forma da pentatônica de Lá menor, na casa 12. Reconheça onde ela termina e a posição 5 começa.', 'The fourth shape of the A minor pentatonic, at fret 12. Notice where it ends and position 5 begins.', 'La cuarta forma de la pentatónica de La menor, en el traste 12. Reconoce dónde termina y empieza la posición 5.'],
  updown(flat([[12, 15], [12, 15], [12, 14], [12, 14], [13, 15], [12, 15]])));
nx('pent5pos', 2, 60, 110, 'left', 'scales',
  ['Pentatônica menor – posição 5', 'Minor pentatonic – position 5', 'Pentatónica menor – posición 5'],
  ['Quinta e última forma, na casa 15. Com ela você completa o braço: depois dela a posição 1 volta, uma oitava acima.', 'The fifth and last shape, at fret 15. With it you complete the neck: after it position 1 comes back, an octave higher.', 'La quinta y última forma, en el traste 15. Con ella completas el mástil: después vuelve la posición 1, una octava arriba.'],
  updown(flat([[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]])));
// esquerda · técnicas
nx('hamOn', 1, 60, 100, 'left', 'tech',
  ['Hammer-on 5→7 em cada corda', 'Hammer-on 5→7 on each string', 'Hammer-on 5→7 en cada cuerda'],
  ['Palhete só a casa 5 e bata o dedo 3 na casa 7, com força, sem palhetar de novo. A segunda nota tem que soar tão alta quanto a primeira.', 'Pick only fret 5 and hammer finger 3 onto fret 7, firmly, without picking again. The second note has to sound as loud as the first.', 'Toca solo el traste 5 y golpea el dedo 3 en el traste 7, con fuerza, sin tocar de nuevo. La segunda nota tiene que sonar tan fuerte como la primera.'],
  [0, 1, 2, 3, 4, 5].flatMap(s => [[s, 5], [s, 7]]));
nx('pullOff', 1, 60, 100, 'left', 'tech',
  ['Pull-off 7→5 em cada corda', 'Pull-off 7→5 on each string', 'Pull-off 7→5 en cada cuerda'],
  ['Palhete a casa 7 e puxe o dedo 3 para baixo, de lado, para soar a casa 5 (que o dedo 1 já está segurando). Puxar é quase uma palhetada pequena.', 'Pick fret 7 and pull finger 3 off sideways to sound fret 5 (which finger 1 is already holding). Pulling off is almost a small pick.', 'Toca el traste 7 y tira el dedo 3 hacia el lado para que suene el traste 5 (que el dedo 1 ya sujeta). Tirar es casi una pequeña púa.'],
  [0, 1, 2, 3, 4, 5].flatMap(s => [[s, 7], [s, 5]]));
nx('bendHalf', 2, 40, 80, 'left', 'tech',
  ['Bend de meio tom (casa 7 → som da casa 8)', 'Half-step bend (fret 7 → sound of fret 8)', 'Bend de medio tono (traste 7 → sonido del traste 8)'],
  ['Toque a casa 7 e empurre a corda para chegar ao som da casa 8, sem tocar a casa 8. Use o dedo 3 apoiado pelos dedos 1 e 2. O app confere se a nota final soa, não a qualidade do bend.', 'Play fret 7 and push the string up to the sound of fret 8, without fretting fret 8. Use finger 3 supported by fingers 1 and 2. The app checks that the target note sounds, not the quality of the bend.', 'Toca el traste 7 y empuja la cuerda hasta el sonido del traste 8, sin pisar el traste 8. Usa el dedo 3 apoyado por los dedos 1 y 2. La app comprueba que suene la nota final, no la calidad del bend.'],
  [3, 4].flatMap(s => rep([[s, 7], [s, 8]], 4)), { one: 1 });
nx('bend1', 2, 40, 80, 'left', 'tech',
  ['Bend de um tom (casa 7 → som da casa 9)', 'Whole-step bend (fret 7 → sound of fret 9)', 'Bend de un tono (traste 7 → sonido del traste 9)'],
  ['Toque a casa 7 e empurre a corda até soar a casa 9, um tom acima. A bolinha da casa 9 é a nota que deve soar, sem pisá-la. O app confere a nota final, não a qualidade do bend.', 'Play fret 7 and push the string until it sounds like fret 9, a whole step up. The dot on fret 9 is the note that should sound, without fretting it. The app checks the target note, not the quality of the bend.', 'Toca el traste 7 y empuja la cuerda hasta que suene el traste 9, un tono más arriba. El punto del traste 9 es la nota que debe sonar, sin pisarla. La app comprueba la nota final, no la calidad del bend.'],
  [3, 4].flatMap(s => rep([[s, s === 3 ? 7 : 8], [s, s === 3 ? 9 : 10]], 4)), { one: 1 });
nx('vib1', 2, 40, 70, 'left', 'tech',
  ['Vibrato lento em cada nota', 'Slow vibrato on each note', 'Vibrato lento en cada nota'],
  ['Depois de tocar cada nota, balance o dedo com a mão (como girar uma maçaneta) até o próximo clique. O app confere a nota, não a oscilação: ouça se o som ondula.', 'After playing each note, rock the finger with your hand (like turning a door knob) until the next click. The app checks the note, not the wobble: listen for the sound to waver.', 'Después de tocar cada nota, balancea el dedo con la mano (como girar un pomo) hasta el siguiente clic. La app comprueba la nota, no la oscilación: escucha si el sonido ondula.'],
  rep([[3, 7], [4, 8], [4, 10], [5, 8]], 3), { one: 1 });
nx('bend15', 3, 40, 70, 'left', 'tech',
  ['Bend de um tom e meio (casa 7 → som da casa 10)', 'One-and-a-half-step bend (fret 7 → sound of fret 10)', 'Bend de un tono y medio (traste 7 → sonido del traste 10)'],
  ['Três semitons acima: exige a força de toda a mão. Se a nota final ficar baixa, comece com um bend de um tom e suba aos poucos. O app confere a nota final.', 'Three half steps up: it takes the strength of the whole hand. If the final note sounds flat, start with a whole-step bend and work up. The app checks the target note.', 'Tres semitonos arriba: exige la fuerza de toda la mano. Si la nota final suena baja, empieza con un bend de un tono y sube poco a poco. La app comprueba la nota final.'],
  [3, 4].flatMap(s => rep([[s, s === 3 ? 7 : 8], [s, s === 3 ? 10 : 11]], 3)), { one: 1 });
nx('bendVib', 3, 40, 70, 'left', 'tech',
  ['Bend de um tom com vibrato no final', 'Whole-step bend with vibrato at the end', 'Bend de un tono con vibrato al final'],
  ['Faça o bend até a casa 9 e, na nota alta, faça o vibrato antes de soltar. É o gesto do solo expressivo. O app confere as notas, não o vibrato.', 'Bend up to fret 9 and, on the high note, add vibrato before releasing. It is the gesture of an expressive solo. The app checks the notes, not the vibrato.', 'Haz el bend hasta el traste 9 y, en la nota alta, añade vibrato antes de soltar. Es el gesto del solo expresivo. La app comprueba las notas, no el vibrato.'],
  rep([[3, 7], [3, 9], [3, 7]], 6), { one: 1 });
// direita · ritmos
nx('rBlues12', 2, 60, 100, 'right', 'rhythm',
  ['Blues de 12 compassos em Lá (A7 · D7 · E7)', '12-bar blues in A (A7 · D7 · E7)', 'Blues de 12 compases en La (A7 · D7 · E7)'],
  ['A estrutura de milhares de músicas: quatro compassos de A7, dois de D7, dois de A7, depois E7, D7, A7 e E7. Rasgueado simples com a mão sempre em movimento.', 'The structure of thousands of songs: four bars of A7, two of D7, two of A7, then E7, D7, A7 and E7. A simple strum with the hand always moving.', 'La estructura de miles de canciones: cuatro compases de A7, dos de D7, dos de A7, luego E7, D7, A7 y E7. Rasgueo simple con la mano siempre en movimiento.'],
  ['D', '-', 'D', 'U', 'D', '-', 'D', 'U'], { r: 1, chords: ['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'], focus: 'rhythm' });
nx('rFunk3', 3, 70, 100, 'right', 'rhythm',
  ['Funk em semicolcheias com pausas', 'Funk in sixteenth notes with rests', 'Funk en semicorcheas con pausas'],
  ['Mão direita contínua em semicolcheias, com golpes só em alguns pontos e o resto abafado (✕). A pausa dá o balanço do funk.', 'Right hand running in sixteenth notes, with hits only on some beats and the rest muted (✕). The rests give funk its groove.', 'Mano derecha continua en semicorcheas, con golpes solo en algunos puntos y el resto apagado (✕). La pausa da el balanceo del funk.'],
  ['D', 'x', 'U', 'x', '-', 'x', 'U', 'D', 'x', '-', 'U', 'x', 'D', 'x', 'U', 'x'], { r: 1, sub: 4, chords: ['E9'], focus: 'rhythm' });
// direita · palheta
nx('pkRest8', 1, 60, 100, 'right', 'pick',
  ['Palhetada com pausa: colcheias sem o "e" do 2 e do 4', 'Picking with rests: eighth notes without the "and" of 2 and 4', 'Púa con pausa: corcheas sin el "y" del 2 y del 4'],
  ['A mão da palheta continua subindo e descendo, mas deixa de tocar em dois pontos do compasso. O silêncio faz parte do ritmo.', 'The picking hand keeps moving up and down but skips two points of the bar. The silence is part of the rhythm.', 'La mano de la púa sigue subiendo y bajando, pero deja de tocar en dos puntos del compás. El silencio es parte del ritmo.'],
  ['D', 'U', 'D', '-', 'D', 'U', 'D', '-'], { r: 1, chords: ['Em'], focus: 'pick' });
nx('pkOff', 2, 60, 100, 'right', 'pick',
  ['Palhetada com acento no contratempo', 'Picking with the accent on the off-beat', 'Púa con acento en el contratiempo'],
  ['Só as palhetadas para cima soam nos dois primeiros tempos. A mão continua ↓↑ e você precisa sentir o tempo sem tocá-lo.', 'Only the upstrokes sound in the first two beats. The hand keeps going ↓↑ and you have to feel the beat without playing it.', 'Solo suenan las púas hacia arriba en los dos primeros tiempos. La mano sigue ↓↑ y tienes que sentir el tiempo sin tocarlo.'],
  ['-', 'U', '-', 'U', 'D', 'U', 'D', 'U'], { r: 1, chords: ['Em'], focus: 'pick' });
nx('pkRest16', 2, 60, 90, 'right', 'pick',
  ['Semicolcheias com pausas', 'Sixteenth notes with rests', 'Semicorcheas con pausas'],
  ['Quatro palhetadas por tempo, com uma pausa no fim do segundo e do quarto tempo. Não deixe a mão parar na pausa.', 'Four strokes per beat, with a rest at the end of the second and fourth beats. Do not let your hand stop on the rest.', 'Cuatro púas por tiempo, con una pausa al final del segundo y del cuarto tiempo. No dejes que la mano se pare en la pausa.'],
  ['D', 'U', 'D', 'U', 'D', 'U', 'D', '-', 'D', 'U', 'D', 'U', 'D', 'U', 'D', '-'], { r: 1, sub: 4, chords: ['Em'], focus: 'pick' });
nx('pk16Acc', 3, 70, 100, 'right', 'pick',
  ['Semicolcheias com acentos deslocados', 'Sixteenth notes with shifted accents', 'Semicorcheas con acentos desplazados'],
  ['As pausas mudam de lugar a cada tempo, então o acento parece caminhar. Mantenha o pulso solto e a palheta sempre no mesmo caminho.', 'The rests move around every beat, so the accent seems to walk. Keep your wrist loose and the pick always on the same path.', 'Las pausas cambian de lugar en cada tiempo, así que el acento parece caminar. Mantén la muñeca suelta y la púa siempre en el mismo camino.'],
  ['D', 'U', 'D', '-', 'D', 'U', '-', 'U', 'D', '-', 'D', 'U', '-', 'U', 'D', 'U'], { r: 1, sub: 4, chords: ['Em'], focus: 'pick' });
// direita · dedos (p polegar, i indicador, m médio, a anular)
nx('fiThumb', 1, 50, 100, 'right', 'fingers',
  ['Polegar (p) alternando as cordas graves', 'Thumb (p) alternating the bass strings', 'Pulgar (p) alternando las cuerdas graves'],
  ['Só o polegar: toque as cordas Mi, Lá, Ré e Lá soltas, em ciclo. É a base do baixo que vai embaixo do dedilhado.', 'Thumb only: play the open E, A, D and A strings in a loop. It is the foundation of the bass line under fingerstyle.', 'Solo el pulgar: toca las cuerdas Mi, La, Re y La al aire, en ciclo. Es la base del bajo que va debajo del fingerstyle.'],
  rep([[0, 0], [1, 0], [2, 0], [1, 0]], 6), { one: 1 });
nx('fiImA', 1, 50, 100, 'right', 'fingers',
  ['Dedos i-m-a nas cordas agudas soltas', 'Fingers i-m-a on the open treble strings', 'Dedos i-m-a en las cuerdas agudas al aire'],
  ['Indicador na corda Sol, médio na Si e anular na Mi aguda, subindo e descendo. Cada dedo ao seu lugar, sem apoiar a palma.', 'Index on the G string, middle on B and ring on high E, up and down. Each finger on its own string, without resting the palm.', 'Índice en la cuerda Sol, medio en la Si y anular en la Mi aguda, subiendo y bajando. Cada dedo en su cuerda, sin apoyar la palma.'],
  rep([[3, 0], [4, 0], [5, 0], [4, 0]], 6), { one: 1 });
nx('fiPima', 1, 50, 100, 'right', 'fingers',
  ['Padrão p-i-m-a em cordas soltas', 'The p-i-m-a pattern on open strings', 'Patrón p-i-m-a en cuerdas al aire'],
  ['O dedilhado básico de quatro dedos: polegar na Lá, indicador na Sol, médio na Si e anular na Mi aguda. Os dedos tocam e voltam ao lugar.', 'The basic four-finger pattern: thumb on A, index on G, middle on B and ring on high E. Each finger plays and returns to its place.', 'El fingerstyle básico de cuatro dedos: pulgar en la La, índice en la Sol, medio en la Si y anular en la Mi aguda. Los dedos tocan y vuelven a su lugar.'],
  rep([[1, 0], [3, 0], [4, 0], [5, 0]], 6), { one: 1 });
nx('fiPimaAm', 2, 50, 100, 'right', 'fingers',
  ['p-i-m-a sobre o acorde Am', 'p-i-m-a over an Am chord', 'p-i-m-a sobre el acorde Am'],
  ['O mesmo padrão com a mão esquerda no acorde de Lá menor. A mão direita aprende o desenho enquanto a esquerda segura o acorde.', 'The same pattern with the fretting hand on an A minor chord. The right hand learns the shape while the left holds the chord.', 'El mismo patrón con la mano izquierda en el acorde de La menor. La mano derecha aprende el dibujo mientras la izquierda sujeta el acorde.'],
  rep([[1, 0], [3, 2], [4, 1], [5, 0]], 6), { one: 1 });
nx('fiPimaC', 2, 50, 100, 'right', 'fingers',
  ['p-i-m-a sobre o acorde C', 'p-i-m-a over a C chord', 'p-i-m-a sobre el acorde C'],
  ['O polegar toca a corda Lá na casa 3 (a nota Dó) e os outros dedos tocam as cordas agudas do acorde.', 'The thumb plays the A string at fret 3 (the note C) and the other fingers play the treble strings of the chord.', 'El pulgar toca la cuerda La en el traste 3 (la nota Do) y los otros dedos tocan las cuerdas agudas del acorde.'],
  rep([[1, 3], [3, 0], [4, 1], [5, 0]], 6), { one: 1 });
nx('fiTravis', 2, 50, 100, 'right', 'fingers',
  ['Polegar alternado (estilo Travis) em C', 'Alternating thumb (Travis style) on C', 'Pulgar alterno (estilo Travis) en C'],
  ['O polegar alterna entre duas cordas graves sem parar, enquanto os dedos pegam a melodia nas agudas. Primeiro dominado o polegar, depois acrescente os dedos.', 'The thumb alternates between two bass strings without stopping while the fingers pick the melody on the treble strings. Master the thumb first, then add the fingers.', 'El pulgar alterna entre dos cuerdas graves sin parar mientras los dedos tocan la melodía en las agudas. Domina primero el pulgar, luego añade los dedos.'],
  rep([[1, 3], [3, 0], [2, 2], [4, 1], [1, 3], [3, 0], [2, 2], [5, 0]], 3), { one: 1 });
nx('fiRoll', 3, 50, 100, 'right', 'fingers',
  ['Rolo a-m-i-p sobre o acorde C', 'Roll a-m-i-p over a C chord', 'Rodado a-m-i-p sobre el acorde C'],
  ['Os dedos tocam em sequência, do anular ao polegar, como uma onda. O desenho é o inverso do p-i-m-a. Mantenha o intervalo igual entre as notas.', 'The fingers play in sequence, from ring to thumb, like a wave. The shape is the reverse of p-i-m-a. Keep the gap between the notes even.', 'Los dedos tocan en secuencia, del anular al pulgar, como una ola. El dibujo es el inverso del p-i-m-a. Mantén el intervalo igual entre las notas.'],
  rep([[5, 0], [4, 1], [3, 0], [1, 3]], 6), { one: 1 });
nx('fiTravisCG', 3, 50, 100, 'right', 'fingers',
  ['Polegar alternado em C e G', 'Alternating thumb on C and G', 'Pulgar alterno en C y G'],
  ['O mesmo desenho do polegar em dois acordes, trocando da forma de C para a de G sem parar o polegar. A troca é o que torna o exercício difícil.', 'The same thumb pattern over two chords, changing from the C shape to the G shape without stopping the thumb. The change is what makes it hard.', 'El mismo dibujo del pulgar sobre dos acordes, cambiando de la forma de C a la de G sin parar el pulgar. El cambio es lo que lo hace difícil.'],
  rep([[1, 3], [3, 0], [2, 2], [4, 1], [1, 3], [3, 0], [2, 2], [5, 0]], 2).concat(rep([[0, 3], [3, 0], [2, 0], [4, 0], [0, 3], [3, 0], [2, 0], [5, 3]], 2)), { one: 1 });
// direita · arpejos
nx('arp6Am', 1, 50, 100, 'right', 'arp',
  ['Arpejo de seis notas em Am', 'Six-note arpeggio on Am', 'Arpegio de seis notas en Am'],
  ['Sobe pelas quatro cordas do acorde e volta pelas duas do meio. Esse desenho de seis notas serve de base para muitas músicas.', 'Up through the four strings of the chord and back down through the middle two. This six-note shape is the base of many songs.', 'Sube por las cuatro cuerdas del acorde y vuelve por las dos del medio. Este dibujo de seis notas es la base de muchas canciones.'],
  rep([[1, 0], [3, 2], [4, 1], [5, 0], [4, 1], [3, 2]], 5), { one: 1 });
nx('arp6C', 1, 50, 100, 'right', 'arp',
  ['Arpejo de seis notas em C', 'Six-note arpeggio on C', 'Arpegio de seis notas en C'],
  ['O mesmo desenho, agora com a forma de Dó. Sinta que o dedo da mão direita é sempre o mesmo, só muda o acorde.', 'The same shape, now on the C chord. Feel that the right-hand fingers stay the same and only the chord changes.', 'El mismo dibujo, ahora con la forma de Do. Siente que los dedos de la mano derecha son siempre los mismos, solo cambia el acorde.'],
  rep([[1, 3], [3, 0], [4, 1], [5, 0], [4, 1], [3, 0]], 5), { one: 1 });
nx('arpMixEm', 2, 50, 100, 'right', 'arp',
  ['Arpejo cruzado em Em', 'Crossed arpeggio on Em', 'Arpegio cruzado en Em'],
  ['O polegar na corda grave e os dedos pulando as cordas do meio, em sentido contrário. É o tipo de arpejo que aparece em baladas.', 'The thumb on the bass string and the fingers skipping the middle strings, in a different order. It is the kind of arpeggio you hear in ballads.', 'El pulgar en la cuerda grave y los dedos saltando las cuerdas del medio, en orden distinto. Es el tipo de arpegio que aparece en baladas.'],
  rep([[0, 0], [4, 0], [3, 0], [5, 0], [3, 0], [4, 0]], 5), { one: 1 });
nx('arpCanon', 3, 50, 90, 'right', 'arp',
  ['Arpejo D · A · Bm · F#m · G · D · G · A', 'Arpeggio D · A · Bm · F#m · G · D · G · A', 'Arpegio D · A · Bm · F#m · G · D · G · A'],
  ['A progressão de oito acordes mais usada do pop, tocada em arpejo. Dois acordes pedem pestana. Prepare a mão esquerda antes de cada troca.', 'The most used eight-chord progression in pop, played as an arpeggio. Two chords need a barre. Prepare the fretting hand before each change.', 'La progresión de ocho acordes más usada del pop, tocada en arpegio. Dos acordes piden cejilla. Prepara la mano izquierda antes de cada cambio.'],
  [].concat(ARP([[2, 0], [3, 2], [4, 3], [5, 2]]), ARP([[1, 0], [2, 2], [3, 2], [4, 2], [5, 0]]), ARP(BM_SH), ARP([[0, 2], [1, 4], [2, 4], [3, 2], [4, 2], [5, 2]]), ARP([[0, 3], [1, 2], [2, 0], [3, 0], [4, 0], [5, 3]]), ARP([[2, 0], [3, 2], [4, 3], [5, 2]]), ARP([[0, 3], [1, 2], [2, 0], [3, 0], [4, 0], [5, 3]]), ARP([[1, 0], [2, 2], [3, 2], [4, 2], [5, 0]])), { one: 1 });

// ---------- músicas ----------
// Progressões e padrões simplificados para estudo (sem letra nem partitura). A tonalidade e a ordem dos acordes são as da gravação mais conhecida.
const SONGS = [];
const sg = (id, t, a, key, l, ch, note, ex) => SONGS.push({ id, t, a, key, l, ch, note, ex });
sg('knockin', "Knockin' on Heaven's Door", 'Bob Dylan', 'G', 1, 'G · D · Am · C',
  tr3('Quatro acordes abertos em ciclo, com rasgueado folk simples.', 'Four open chords in a loop, with a simple folk strum.', 'Cuatro acordes abiertos en ciclo, con un rasgueo folk simple.'), ['rTransGDAmC', 'rFolk2', 'rBasic']);
sg('zombie', 'Zombie', 'The Cranberries', 'Em', 1, 'Em · C · G · D',
  tr3('Quatro acordes em ciclo, sem pestana. Bom para treinar a troca sem parar a mão direita.', 'Four chords in a loop, no barre. Good for practising changes without stopping the right hand.', 'Cuatro acordes en ciclo, sin cejilla. Bueno para practicar el cambio sin parar la mano derecha.'), ['rTransGDEmC', 'rTransEmCD']);
sg('alabama', 'Sweet Home Alabama', 'Lynyrd Skynyrd', 'D', 1, 'D · C · G',
  tr3('Só três acordes abertos, uma passada por compasso.', 'Just three open chords, one strum per bar.', 'Solo tres acordes abiertos, un rasgueo por compás.'), ['rTransDCG', 'rTransDG']);
sg('brown', 'Brown Eyed Girl', 'Van Morrison', 'G', 1, 'G · C · G · D',
  tr3('Os acordes mais comuns do folk e do pop, com rasgueado alegre.', 'The most common folk and pop chords, with a cheerful strum.', 'Los acordes más comunes del folk y el pop, con un rasgueo alegre.'), ['rTransGC', 'rTransDG', 'rFolk2']);
sg('wildthing', 'Wild Thing', 'The Troggs', 'A', 1, 'A · D · E',
  tr3('Os três acordes do rock em Lá, também tocados como power chords.', 'The three rock chords in A, also played as power chords.', 'Los tres acordes del rock en La, también tocados como power chords.'), ['rTransADE', 'rPwADE']);
sg('highway', 'Highway to Hell', 'AC/DC', 'A', 1, 'A · D · G',
  tr3('Acordes abertos A, D e G com batida de rock. Mão direita firme e constante.', 'Open chords A, D and G with a rock beat. Firm, steady right hand.', 'Acordes abiertos A, D y G con ritmo de rock. Mano derecha firme y constante.'), ['rTransDGA', 'rTransAD']);
sg('sna', 'Seven Nation Army', 'The White Stripes', 'Riff', 1, '',
  tr3('Riff de uma nota por vez na corda Lá (casas 7, 7, 10, 7, 5, 3 e 2).', 'A one-note-at-a-time riff on the A string (frets 7, 7, 10, 7, 5, 3 and 2).', 'Riff de una nota a la vez en la cuerda La (trastes 7, 7, 10, 7, 5, 3 y 2).'), ['riffSNA']);
sg('letitbe', 'Let It Be', 'The Beatles', 'C', 2, 'C · G · Am · F',
  tr3('A progressão mais famosa do pop. O F pede pestana: treine a troca antes da música.', 'The most famous pop progression. F needs a barre: practise the change before the song.', 'La progresión más famosa del pop. El F pide cejilla: practica el cambio antes de la canción.'), ['rBarreCGAmF', 'rBarreCAmFG', 'arpAmC']);
sg('nowoman', 'No Woman, No Cry', 'Bob Marley & The Wailers', 'C', 2, 'C · G · Am · F',
  tr3('Os mesmos acordes de Let It Be, com a batida do reggae: acentue o contratempo.', 'The same chords as Let It Be, with the reggae beat: accent the off-beat.', 'Los mismos acordes de Let It Be, con el ritmo del reggae: acentúa el contratiempo.'), ['rReg', 'rBarreCGAmF']);
sg('standbyme', 'Stand by Me', 'Ben E. King', 'A', 2, 'A · F#m · D · E',
  tr3('A progressão dos anos 50 (I, vi, IV, V), com F#m em pestana.', 'The 1950s progression (I, vi, IV, V), with F#m as a barre chord.', 'La progresión de los años 50 (I, vi, IV, V), con F#m en cejilla.'), ['rBarreF#mDAE', 'rTransADE']);
sg('labamba', 'La Bamba', 'Ritchie Valens', 'C', 2, 'C · F · G',
  tr3('Os três acordes I, IV e V, em andamento rápido, com F em pestana.', 'The I, IV and V chords, at a fast tempo, with F as a barre chord.', 'Los acordes I, IV y V, en tempo rápido, con F en cejilla.'), ['rBarreCFG', 'rBarreFC']);
sg('backinblack', 'Back in Black', 'AC/DC', 'E', 2, 'E5 · D5 · A5',
  tr3('Riff de rock com poucos dedos e palm mute: treine a mão direita firme.', 'A rock riff with few fingers and palm mute: practise a firm right hand.', 'Riff de rock con pocos dedos y palm mute: practica la mano derecha firme.'), ['rPwEDA', 'rPM']);
sg('heyjoe', 'Hey Joe', 'Jimi Hendrix', 'C', 2, 'C · G · D · A · E',
  tr3('Cinco acordes abertos em quintas descendentes, num andamento lento.', 'Five open chords in descending fifths, at a slow tempo.', 'Cinco acordes abiertos en quintas descendentes, a tempo lento.'), ['rTransCGDAE', 'rTransADE']);
sg('nothing', 'Nothing Else Matters', 'Metallica', 'Em', 2, 'Em · D · C · G',
  tr3('A introdução é um arpejo em Mi menor com cordas soltas. Treine o desenho com calma.', 'The intro is an E minor arpeggio with open strings. Practise the shape slowly.', 'La introducción es un arpegio en Mi menor con cuerdas al aire. Practica el dibujo con calma.'), ['arpMixEm', 'arpEmAm']);
sg('trooper', 'The Trooper', 'Iron Maiden', 'Riff', 2, '',
  tr3('O galope (uma colcheia e duas semicolcheias) é a marca do heavy metal clássico.', 'The gallop (one eighth note and two sixteenths) is the hallmark of classic heavy metal.', 'El galope (una corchea y dos semicorcheas) es la marca del heavy metal clásico.'), ['rGallop', 'rPwGal', 'rMetal']);
sg('johnny', 'Johnny B. Goode', 'Chuck Berry', 'B♭', 2, 'I · IV · V',
  tr3('Blues de 12 compassos. A gravação original está em Si bemol, e o exercício usa Lá: é o mesmo desenho.', 'A 12-bar blues. The original recording is in B flat, and the exercise uses A: it is the same shape.', 'Un blues de 12 compases. La grabación original está en Si bemol y el ejercicio usa La: es el mismo dibujo.'), ['rBlues12', 'pent', 'blues']);
sg('dust', 'Dust in the Wind', 'Kansas', 'C', 2, 'C · Am',
  tr3('Arpejos dedilhados sobre acordes de Dó e Lá menor. Treine p-i-m-a até sair sem pensar.', 'Fingerpicked arpeggios over C and A minor chords. Practise p-i-m-a until it comes without thinking.', 'Arpegios con los dedos sobre acordes de Do y La menor. Practica p-i-m-a hasta que salga sin pensar.'), ['fiPimaAm', 'arp6Am', 'fiPimaC']);
sg('hotel', 'Hotel California', 'Eagles', 'Bm', 3, 'Bm · F# · A · E · G · D · Em · F#',
  tr3('Oito acordes, vários com pestana. Comece pelas trocas lentas e só depois use o ritmo.', 'Eight chords, several with a barre. Start with slow changes and add the rhythm only later.', 'Ocho acordes, varios con cejilla. Empieza por los cambios lentos y solo después usa el ritmo.'), ['rBarreHotel', 'rBarreBmGDA', 'arpBm']);
sg('canon', 'Canon em Ré', 'Johann Pachelbel', 'D', 3, 'D · A · Bm · F#m · G · D · G · A',
  tr3('A progressão que se repete em muitas músicas pop. Ótima para treinar arpejos e pestana.', 'The progression that shows up in many pop songs. Great for practising arpeggios and barre chords.', 'La progresión que se repite en muchas canciones pop. Ideal para practicar arpegios y cejilla.'), ['arpCanon', 'rBarreBmGDA']);
sg('blackbird', 'Blackbird', 'The Beatles', 'G', 3, '',
  tr3('Fingerstyle com o polegar nos baixos e os dedos na melodia ao mesmo tempo.', 'Fingerstyle with the thumb on the bass and the fingers on the melody at the same time.', 'Fingerstyle con el pulgar en los bajos y los dedos en la melodía al mismo tiempo.'), ['fiThumb', 'fiTravis', 'fiTravisCG']);
sg('papa', "Papa's Got a Brand New Bag", 'James Brown', 'Funk', 3, '',
  tr3('Referência do funk: mão direita contínua em semicolcheias, com acordes curtos e abafados.', 'A funk landmark: a continuous right hand in sixteenth notes, with short, muted chords.', 'Referencia del funk: mano derecha continua en semicorcheas, con acordes cortos y apagados.'), ['rFunk', 'rFunk2', 'rFunk3']);
sg('stairway', 'Stairway to Heaven (solo)', 'Led Zeppelin', 'Am', 3, '',
  tr3('O solo usa principalmente a pentatônica de Lá menor. Conheça as cinco posições antes de tentar frases.', 'The solo mostly uses the A minor pentatonic. Know the five positions before trying phrases.', 'El solo usa sobre todo la pentatónica de La menor. Conoce las cinco posiciones antes de probar frases.'), ['pent', 'pent2', 'pent3', 'pent4pos', 'licks']);
sg('comfortably', 'Comfortably Numb (solo)', 'Pink Floyd', 'Bm', 3, '',
  tr3('Referência de bends e vibrato expressivos. Treine primeiro as notas, depois o gesto.', 'A reference for expressive bends and vibrato. Practise the notes first, then the gesture.', 'Referencia de bends y vibrato expresivos. Practica primero las notas, luego el gesto.'), ['bend1', 'vib1', 'bendVib']);

// ---------- montagem (só com o interruptor ligado) ----------
const SONG_BY_EX = {};
if (catsOn()) {
  const FOC = { coord: 'mech', chords: 'chords', scales: 'lead', tech: 'legato', rhythm: 'rhythm', pick: 'pick', fingers: 'chords', arp: 'chords' };
  NX.forEach((o, i) => {
    DICT[o.name[0]] = o.name; DICT[o.desc[0]] = o.desc;
    const base = { id: o.id, name: o.name[0], desc: o.desc[0], focus: o.focus || FOC[o.s], lvl: o.l, bpm: o.b, target: o.t, cat: o.c, sc: o.s };
    add(o.r ? Object.assign(base, { type: 'rhythm', pattern: o.data, sub: o.sub || 2, chords: o.chords }, o.kinds ? { kinds: o.kinds } : {}) : Object.assign(base, { type: 'notes', notes: o.data, sub: o.one ? 1 : 2 }));
    const e = EX[EX.length - 1]; e.ord = CURR.length + i; LV_EX[o.l].push(o.id);
  });
  EX.sort((a, b) => a.ord - b.ord);
  EX.forEach(e => { e.len = e.type === 'notes' ? e.notes.length : e.pattern.length; EXMAP[e.id] = e; });
  SONGS.forEach(s => s.ex.forEach(id => { (SONG_BY_EX[id] = SONG_BY_EX[id] || []).push(s); }));
}

// ---------- tela Explore por categorias ----------
[['notas', 'notes', 'notas'], ['exercícios', 'exercises', 'ejercicios'], ['dominados', 'mastered', 'dominados'], ['músicas', 'songs', 'canciones'], ['prontas', 'ready', 'listas'],
 ['Muitos exercícios, pouca teoria: escolha a mão, o assunto e o nível.', 'Lots of exercises, little theory: pick the hand, the topic and the level.', 'Muchos ejercicios, poca teoría: elige la mano, el tema y el nivel.'],
 ['Buscar exercício ou música…', 'Search exercise or song…', 'Buscar ejercicio o canción…'],
 ['Buscar exercício ou música', 'Search exercise or song', 'Buscar ejercicio o canción'],
 ['Nenhuma música encontrada.', 'No songs found.', 'No se encontró ninguna canción.'],
 ['Aparece em:', 'Appears in:', 'Aparece en:'], ['Tom:', 'Key:', 'Tono:'], ['Acordes:', 'Chords:', 'Acordes:'], ['Treina:', 'Trains:', 'Entrena:'],
 ['Exercícios para chegar nesta música', 'Exercises to get to this song', 'Ejercicios para llegar a esta canción'],
 ['Treinar tudo', 'Practice all', 'Practicar todo'], ['Preparação', 'Readiness', 'Preparación'],
 ['Versão simplificada para estudo, sem letra nem partitura. Ouça a gravação original e use os exercícios como ponto de partida.', 'Simplified for study, with no lyrics or sheet music. Listen to the original recording and use the exercises as a starting point.', 'Versión simplificada para estudiar, sin letra ni partitura. Escucha la grabación original y usa los ejercicios como punto de partida.'],
 ['Riff', 'Riff', 'Riff'], ['Funk', 'Funk', 'Funk']].forEach(([a, b, c]) => tr3(a, b, c));

const VC = { cat: 'left', sub: 'all', lvl: 'all', q: '', hl: '' };
const nrmC = x => String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const catEx = (cat, sub) => EX.filter(e => { const c = catOf(e); return c[0] === cat && (sub === 'all' || c[1] === sub); }).sort((a, b) => a.lvl - b.lvl || a.ord - b.ord);
const songTags = s => [...new Set(s.ex.map(id => catOf(EXMAP[id])[1]))];
const songDone = s => s.ex.filter(id => isMastered(id)).length;
function catTabsHTML() {
  return ['left', 'right', 'rep'].map(k => {
    const l = k === 'rep' ? SONGS : catEx(k, 'all'), m = k === 'rep' ? SONGS.filter(s => songDone(s) === s.ex.length).length : l.filter(e => isMastered(e.id)).length;
    return `<button class="catb ${VC.cat === k ? 'on' : ''}" data-act="vcCat" data-k="${k}" aria-pressed="${VC.cat === k}"><b>${CATS[k].n}</b><span class="small mut">${l.length} ${T(k === 'rep' ? 'músicas' : 'exercícios')} · ${m} ${T(k === 'rep' ? 'prontas' : 'dominados')}</span></button>`;
  }).join('');
}
function catChipsHTML() {
  const subs = ['all', ...(VC.cat === 'rep' ? Object.keys(SUBNAME) : Object.keys(CATS[VC.cat].subs))];
  $('#vsubs').innerHTML = (VC.cat === 'rep' ? `<span class="small mut" style="align-self:center">${T('Treina:')}</span>` : '') + subs.map(k => `<span class="chip ${VC.sub === k ? 'on' : ''}" data-act="vcSub" data-k="${k}">${k === 'all' ? T('Todos') : SUBNAME[k]}</span>`).join('');
  $('#vlv').innerHTML = ['all', 1, 2, 3].map(k => `<span class="chip ${VC.lvl === k ? 'on' : ''}" data-act="vcLvl" data-k="${k}">${k === 'all' ? T('Todos os níveis') : LVL[k]}</span>`).join('');
}
function viewVaultCat() {
  view.innerHTML = `<div class="row sp"><h1>Explore</h1><span class="mut small" id="vcount"></span></div>
  <p class="mut small" style="margin:6px 0 0">Muitos exercícios, pouca teoria: escolha a mão, o assunto e o nível.</p>
  <div class="cats" id="vcats">${catTabsHTML()}</div>
  <div class="card" style="padding:12px"><input type="search" id="vq" aria-label="Buscar exercício ou música" placeholder="Buscar exercício ou música…" value="${esc(VC.q)}">
    <div class="row chips" style="margin-top:10px" id="vsubs"></div><div class="row chips" style="margin-top:8px" id="vlv"></div>
    <div class="row" style="margin-top:10px"><label class="small mut vr" for="vact">Adicionar na rotina:</label><select id="vact" style="width:auto" aria-label="Adicionar na rotina" title="Adicionar na rotina">${DB.routines.map(r => `<option value="${r.id}" ${r.id === DB.active ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></div></div>
  <div id="vlist" class="grid g2"></div>`;
  view.classList.add('wide');
  catChipsHTML(); vaultListC();
  $('#vq').oninput = e => { VC.q = e.target.value; vaultListC(); };
  $('#vact').onchange = e => { DB.active = e.target.value; save(); };
}
function exCardC(e) {
  const b = DB.best[e.id], sgs = SONG_BY_EX[e.id] || [], sc = catOf(e)[1];
  return `<div class="card ex" style="margin:0"><div class="meta"><span class="pill" style="background:${FOCUS[e.focus].c}">${SUBNAME[sc]}</span>${lvlTag(e.lvl)}<span class="tag">${e.type === 'rhythm' ? 'ritmo (por ataque)' : e.len + ' ' + T('notas')}</span>${b ? starsHTML(e.id) : ''}</div>
    <h3>${esc(e.name)}</h3><div class="mut small">${esc(e.desc)}</div><div class="small">Sugerido: ${e.bpm}–${e.target} BPM · ${subText(e, e.sub)}${b && b.clean ? ` · seu melhor limpo: <b style="color:var(--ok)">${b.clean}</b>` : ''}</div>
    ${sgs.length ? `<div class="sgrow"><span class="small mut">Aparece em:</span>${sgs.slice(0, 3).map(s => `<button class="chip" data-act="vcSong" data-id="${s.id}" translate="no">${esc(s.t)}</button>`).join('')}</div>` : ''}
    <div class="row"><button class="btn sm pri" data-act="train1" data-id="${e.id}">▶ Treinar</button><button class="btn sm" data-act="addR" data-id="${e.id}">+ Rotina</button><button class="btn sm ${DB.fav.includes(e.id) ? 'on' : ''}" data-act="fav" data-id="${e.id}">${DB.fav.includes(e.id) ? '★' : '☆'}</button><button class="btn sm ghost" data-act="prev" data-id="${e.id}">Ver</button></div><div id="pv-${e.id}"></div></div>`;
}
function songCardHTML(s) {
  const done = songDone(s), n = s.ex.length;
  return `<div class="card song ${VC.hl === s.id ? 'hl' : ''}" id="sg-${s.id}" style="margin:0"><div class="meta">${lvlTag(s.l)}${s.key ? `<span class="tag">${s.key === 'Riff' || s.key === 'Funk' ? T(s.key) : T('Tom:') + ' ' + esc(s.key)}</span>` : ''}</div>
    <h3 translate="no">${esc(s.t)}</h3><div class="small mut" translate="no">${esc(s.a)}</div>
    ${s.ch ? `<div class="small"><span class="mut">Acordes:</span> <b translate="no">${esc(s.ch)}</b></div>` : ''}
    <div class="small">${esc(s.note)}</div>
    <div class="small"><span class="mut">Treina:</span> ${songTags(s).map(k => SUBNAME[k]).join(' · ')}</div>
    <div class="small mut" style="margin-top:6px">Exercícios para chegar nesta música</div>
    <div class="qlist">${s.ex.map(id => { const e = EXMAP[id]; return `<div class="qi"><span style="flex:1">${starsHTML(id)} ${esc(e.name)}</span><button class="btn sm" data-act="train1" data-id="${id}" aria-label="Treinar">▶</button></div>`; }).join('')}</div>
    <div class="row sp" style="margin-top:8px"><span class="small mut">${T('Preparação')} ${done}/${n}</span><div class="meter" style="flex:1;margin:0 10px"><b style="width:${Math.round(100 * done / n)}%"></b></div><button class="btn sm pri" data-act="vcSongAll" data-id="${s.id}">▶ Treinar tudo</button></div>
    <div class="small mut" style="margin-top:8px;font-size:12px">Versão simplificada para estudo, sem letra nem partitura. Ouça a gravação original e use os exercícios como ponto de partida.</div></div>`;
}
function vaultListC() {
  const words = nrmC(VC.q).split(/\s+/).filter(Boolean), rep = VC.cat === 'rep';
  let l;
  if (rep) {
    const hay = s => nrmC([s.t, s.a, s.key, s.ch, s.note, T(s.note)].join(' '));
    l = SONGS.filter(s => (VC.sub === 'all' || songTags(s).includes(VC.sub)) && (VC.lvl === 'all' || s.l === VC.lvl) && words.every(w => hay(s).includes(w)));
    $('#vlist').innerHTML = l.map(songCardHTML).join('') || '<div class="mut">Nenhuma música encontrada.</div>';
  } else {
    const hay = e => nrmC([e.name, e.desc, T(e.name), T(e.desc), SUBNAME[catOf(e)[1]], T(SUBNAME[catOf(e)[1]]), LVL[e.lvl], T(LVL[e.lvl])].join(' '));
    l = catEx(VC.cat, VC.sub).filter(e => (VC.lvl === 'all' || e.lvl === VC.lvl) && (!words.length || words.every(w => hay(e).includes(w))));
    $('#vlist').innerHTML = l.map(exCardC).join('') || '<div class="mut">Nada encontrado.</div>';
  }
  $('#vcount').textContent = l.length + ' ' + T(rep ? 'músicas' : 'exercícios');
}
const catActs = {
  vcCat(d) { VC.cat = d.k; VC.sub = 'all'; VC.hl = ''; viewVaultCat(); },
  vcSub(d) { VC.sub = d.k; catChipsHTML(); vaultListC(); },
  vcLvl(d) { VC.lvl = d.k === 'all' ? 'all' : +d.k; catChipsHTML(); vaultListC(); },
  vcSong(d) { VC.cat = 'rep'; VC.sub = 'all'; VC.lvl = 'all'; VC.q = ''; VC.hl = d.id; viewVaultCat(); const el = document.getElementById('sg-' + d.id); if (el) el.scrollIntoView({ block: 'center' }); },
  vcSongAll(d) { const s = SONGS.find(x => x.id === d.id); if (s) setQueue(s.ex.slice()); },
};

// ---------- categorias em Hoje, Treinar e Progresso ----------
[['Todas', 'All', 'Todas'], ['Por categoria', 'By category', 'Por categoría'], ['Ver no Explore', 'See in Explore', 'Ver en Explore'],
 ['Sessão guiada da categoria', 'Guided session for this category', 'Sesión guiada de la categoría'], ['Nenhum exercício neste filtro.', 'No exercises in this filter.', 'Ningún ejercicio en este filtro.'],
 ['músicas prontas', 'songs ready', 'canciones listas'], ['iniciados', 'started', 'iniciados']].forEach(([a, b, c]) => tr3(a, b, c));
const TC = { cat: 'all', sub: 'all' };
const subStat = (cat, sub) => { const l = catEx(cat, sub); return { n: l.length, m: l.filter(e => isMastered(e.id)).length, s: l.filter(e => DB.best[e.id]).length }; };
const meterC = (m, n, s, color) => `<div class="meter" style="margin:4px 0"><b style="width:${Math.round(100 * m / (n || 1))}%;background:${color || 'var(--acc)'}"></b></div>`;
function catProgHTML(detail) {   // detail: uma linha por subcategoria (Progresso); sem: uma por categoria (Hoje)
  const rows = [];
  ['left', 'right'].forEach(c => {
    if (!detail) { const x = subStat(c, 'all'); rows.push([CATS[c].n, x.m, x.n, x.s, c]); }
    else { rows.push([CATS[c].n, null]); Object.keys(CATS[c].subs).forEach(s => { const x = subStat(c, s); rows.push([CATS[c].subs[s], x.m, x.n, x.s, c]); }); }
  });
  const rd = SONGS.filter(s => songDone(s) === s.ex.length).length, st = SONGS.filter(s => songDone(s) > 0).length;
  rows.push([CATS.rep.n, rd, SONGS.length, st, 'rep', true]);
  return rows.map(([name, m, n, s, c, song]) => m == null ? `<div class="small mut" style="margin:12px 0 2px">${name}</div>` :
    `<a href="#/vault" data-act="vcGo" data-k="${c}" class="small" style="display:block;margin:8px 0;color:inherit"><div class="row sp"><span>${name}</span><span class="mut">${m}/${n} ${song ? T('músicas prontas') : T('dominados')}${s > m ? ' · ' + (s - m) + ' ' + T('iniciados') : ''}</span></div>${meterC(m, n, s)}</a>`).join('');
}
function trRowHTML(id, i) {
  const e = EXMAP[id], b = DB.best[id], m = isMastered(id), clean = (b && b.clean) || 0, color = LEVELS[e.lvl].color;
  return `<div class="qi" style="flex-wrap:wrap"><span style="width:52px;font-size:14px">${starsHTML(id)}</span><div style="flex:1;min-width:160px"><b>${i + 1}. ${esc(e.name)}</b> <span class="pill" style="background:${FOCUS[e.focus].c}">${SUBNAME[catOf(e)[1]]}</span><div class="mut small">${esc(e.desc)}</div><div class="meter" style="margin-top:6px;max-width:260px"><b style="width:${Math.min(100, Math.round(100 * clean / e.target))}%;background:${m ? 'var(--ok)' : color}"></b></div><div class="small mut">${clean ? clean + ' BPM limpos' : 'não iniciado'} · começar em ${e.bpm} · meta ${e.target} BPM · ${subText(e, e.sub)}</div></div><button class="btn sm pri" data-act="train1" data-id="${id}">▶</button></div>`;
}
const tcIds = () => LV_EX[TL].filter(id => { const c = catOf(EXMAP[id]); return TC.cat === 'all' || (c[0] === TC.cat && (TC.sub === 'all' || c[1] === TC.sub)); });
function catHook(w) {
  if (w === 'home') {
    const kg = view.querySelector('.kg'); if (kg) kg.insertAdjacentHTML('beforebegin', `<div class="card"><h2>${T('Por categoria')}</h2>${catProgHTML(false)}</div>`);
  } else if (w === 'stats') {
    const ev = view.querySelector('.sev'); if (ev) ev.insertAdjacentHTML('beforebegin', `<div class="card"><h2>${T('Por categoria')}</h2>${catProgHTML(true)}</div>`);
  } else if (w === 'trilha') {
    const dd = view.querySelector('#lvlDetail .exdd'); if (!dd) return;
    const tabs = ['left', 'right', 'rep', 'all'].map(k => `<button class="catb ${TC.cat === k ? 'on' : ''}" data-act="tcCat" data-k="${k}" aria-pressed="${TC.cat === k}"><b>${k === 'all' ? T('Todas') : CATS[k].n}</b></button>`).join('');
    const chips = (TC.cat === 'left' || TC.cat === 'right') ? `<div class="row chips" style="margin-top:8px;margin-bottom:8px">${['all', ...Object.keys(CATS[TC.cat].subs)].map(k => `<span class="chip ${TC.sub === k ? 'on' : ''}" data-act="tcSub" data-k="${k}">${k === 'all' ? T('Todos') : SUBNAME[k]}</span>`).join('')}</div>` : '';
    const lg = view.querySelector('.g3m');   // categoria vem antes dos níveis
    (lg || dd).insertAdjacentHTML('beforebegin', `<div class="cats c4" style="margin:12px 0">${tabs}</div>${chips}`);
    if (TC.cat === 'all') return;
    // os três quadros de nível mostram só o que é da categoria escolhida
    const lvStat = l => TC.cat === 'rep' ? { n: SONGS.filter(x => x.l === l).length, m: SONGS.filter(x => x.l === l && songDone(x) === x.ex.length).length }
      : (() => { const ids = LV_EX[l].filter(id => { const c = catOf(EXMAP[id]); return c[0] === TC.cat && (TC.sub === 'all' || c[1] === TC.sub); }); return { n: ids.length, m: ids.filter(isMastered).length }; })();
    const unit = TC.cat === 'rep' ? T('músicas prontas') : T('dominados');
    view.querySelectorAll('.g3m .lvl').forEach(c => { const l = +c.dataset.l, x = lvStat(l), sm = c.querySelector('.small'), mt = c.querySelector('.meter b'); if (sm) sm.innerHTML = sm.innerHTML.replace(/^[^·]*/, x.m + '/' + x.n + ' ' + unit + ' '); if (mt) mt.style.width = Math.round(100 * x.m / (x.n || 1)) + '%'; });
    const st = view.querySelector('.lvst'); if (st) { const x = lvStat(TL), b0 = st.querySelector('span b'); if (b0) b0.parentNode.innerHTML = '<b>' + x.m + '/' + x.n + '</b> ' + unit; const mb = st.querySelector('.meter b'); if (mb) mb.style.width = Math.round(100 * x.m / (x.n || 1)) + '%'; }
    if (TC.cat === 'rep') { const gb = view.querySelector('[data-act=guided]'); if (gb) gb.remove(); }
    const ql = dd.querySelector('.qlist'), cnt = dd.querySelector('summary .mut');
    if (TC.cat === 'rep') { const l = SONGS.filter(s => s.l === TL); ql.innerHTML = l.map(songCardHTML).join('') || `<div class="mut">${T('Nenhuma música encontrada.')}</div>`; cnt.textContent = l.length + ' ' + T('músicas'); }
    else {
      const ids = tcIds(); ql.innerHTML = ids.map(trRowHTML).join('') || `<div class="mut">${T('Nenhum exercício neste filtro.')}</div>`; cnt.textContent = ids.length + ' ' + T('exercícios');
      const g = view.querySelector('[data-act=guided]'); if (g && ids.length) g.parentNode.insertAdjacentHTML('beforeend', `<button class="btn" data-act="tcGuided">${T('Sessão guiada da categoria')}</button>`);
    }
  }
}
Object.assign(catActs, {
  vcGo(d) { VC.cat = d.k; VC.sub = 'all'; VC.hl = ''; },   // o link #/vault faz o resto
  tcCat(d) { TC.cat = d.k; TC.sub = 'all'; const y = scrollY; viewTrilha(); scrollTo(0, y); },
  tcSub(d) { TC.sub = d.k; const y = scrollY; viewTrilha(); scrollTo(0, y); },
  tcGuided() { const ids = tcIds(), open = ids.filter(id => !isMastered(id)), pool = open.length ? open : ids; setQueue(pool.filter(id => DB.best[id]).concat(pool.filter(id => !DB.best[id])).slice(0, 4)); },
});
