'use strict';
// Camada de tradução: o app é escrito em português; aqui o texto da tela é traduzido
// para inglês/espanhol depois de cada render (dicionário exato + trechos + regras).
const LANGS = { pt: 'Português', en: 'English', es: 'Español' };
const LANG = (() => { try { const s = localStorage.getItem('fretforge.lang'); if (s && LANGS[s]) return s; } catch (e) {} const n = (navigator.language || 'pt').slice(0, 2); return LANGS[n] ? n : 'pt'; })();
const LI = { pt: 0, en: 1, es: 2 }[LANG];

// pt | en | es
const D_RAW = `
Hoje|Today|Hoy
dia|day|día
dias|days|días
Estado fundamental|Root position|Estado fundamental
1ª inversão|1st inversion|1.ª inversión
2ª inversão|2nd inversion|2.ª inversión
3ª inversão|3rd inversion|3.ª inversión
Com o baixo escolhido|With the chosen bass note|Con el bajo elegido
Toque num acorde para ouvir e adicionar à sequência|Tap a chord to hear it and add it to the sequence|Toca un acorde para escucharlo y añadirlo a la secuencia
Acorde escolhido|Selected chord|Acorde elegido
Adicionado|Added|Añadido
Sequência cheia|Sequence full|Secuencia llena
Tema de cores|Color theme|Tema de color
Braço na vertical no celular, na tela Notas (bolinhas maiores)|Vertical fretboard on phones, in the Notes screen (bigger dots)|Mástil en vertical en el móvil, en la pantalla Notas (puntos más grandes)
Adicionar à sequência|Add to sequence|Añadir a la secuencia
Adicionado à sequência|Added to the sequence|Añadido a la secuencia
Adicionado à sequência (sem o baixo)|Added to the sequence (without the bass note)|Añadido a la secuencia (sin el bajo)
A sequência está cheia (8 acordes)|The sequence is full (8 chords)|La secuencia está llena (8 acordes)
Nomes|Names|Nombres
Sustenidos (#)|Sharps (#)|Sostenidos (#)
Bemóis (b)|Flats (b)|Bemoles (b)
Só naturais|Naturals only|Solo naturales
Descubra seu nível|Find your level|Descubre tu nivel
Bem-vindo|Welcome|Bienvenido
Mudar tom|Transpose|Cambiar tono
Mudar o tom|Change key|Cambiar de tono
Cole a cifra ou abra um arquivo de texto. Ela fica salva só neste aparelho.|Paste your chord sheet or open a text file. It is saved only on this device.|Pega tu cifrado o abre un archivo de texto. Se guarda solo en este dispositivo.
Cole aqui a cifra,|Paste the chord sheet here,|Pega aquí el cifrado,
com os acordes em cima da letra|with the chords above the lyrics|con los acordes encima de la letra
Abrir arquivo|Open file|Abrir archivo
Ver um exemplo|See an example|Ver un ejemplo
Cole uma cifra primeiro.|Paste a chord sheet first.|Primero pega un cifrado.
Não encontrei acordes. Deixe os acordes em uma linha acima da letra.|I found no chords. Put the chords on a line above the lyrics.|No encontré acordes. Pon los acordes en una línea encima de la letra.
Músicas salvas neste aparelho|Songs saved on this device|Canciones guardadas en este dispositivo
Apagar música|Delete song|Borrar canción
Tom|Key|Tono
Tom original|Original key|Tono original
Descer meio tom|Down a semitone|Bajar medio tono
Subir meio tom|Up a semitone|Subir medio tono
Voltar ao original|Back to the original|Volver al original
semitom|semitone|semitono
semitons|semitones|semitonos
Sustenidos ou bemóis|Sharps or flats|Sostenidos o bemoles
Tamanho da letra|Text size|Tamaño de la letra
Letra menor|Smaller text|Letra más pequeña
Letra maior|Larger text|Letra más grande
Editar texto|Edit text|Editar texto
Salvar|Save|Guardar
Copiar|Copy|Copiar
Baixar|Download|Descargar
Acordes fora do lugar? Ajustar posição|Chords out of place? Adjust position|¿Acordes fuera de lugar? Ajustar posición
Posição dos acordes ajustada. Toque de novo para voltar.|Chord position adjusted. Tap again to go back.|Posición de los acordes ajustada. Toca otra vez para volver.
Capotraste na casa|Capo on fret|Cejilla en el traste
Mais fácil com capotraste na casa|Easier with a capo on fret|Más fácil con cejilla en el traste
A cifra mostra as formas; o som é no tom|The sheet shows the shapes; it sounds in|El cifrado muestra las formas; suena en
Formas:|Shapes:|Formas:
Usar capotraste|Use capo|Usar cejilla
Tirar capotraste|Remove capo|Quitar cejilla
Acordes da música|Chords in this song|Acordes de la canción
sem desenho|no diagram|sin diagrama
Praticar as trocas|Practice the changes|Practicar los cambios
Não encontrei acordes nesse texto. Toque em "Editar texto" e deixe os acordes em uma linha acima da letra.|I found no chords in this text. Tap "Edit text" and put the chords on a line above the lyrics.|No encontré acordes en este texto. Toca "Editar texto" y pon los acordes en una línea encima de la letra.
Música sem nome|Untitled song|Canción sin nombre
Música salva neste aparelho|Song saved on this device|Canción guardada en este dispositivo
Não consegui salvar: o aparelho está sem espaço|Could not save: the device is out of space|No pude guardar: el dispositivo no tiene espacio
Não consegui copiar. Use o botão Baixar.|Could not copy. Use the Download button.|No pude copiar. Usa el botón Descargar.
Cifra copiada|Chord sheet copied|Cifrado copiado
PDF e Word ainda não são lidos: copie o texto da música e cole aqui.|PDF and Word files are not read yet: copy the song text and paste it here.|Todavía no leo PDF ni Word: copia el texto de la canción y pégalo aquí.
Arquivo grande demais. Abra uma música por vez.|File too large. Open one song at a time.|Archivo demasiado grande. Abre una canción a la vez.
Esse arquivo não é de texto. Copie o texto da música e cole aqui.|That is not a text file. Copy the song text and paste it here.|Ese archivo no es de texto. Copia el texto de la canción y pégalo aquí.
Não consegui abrir o arquivo.|Could not open the file.|No pude abrir el archivo.
8 perguntas rápidas, cerca de 2 minutos. Responda com sinceridade: o objetivo é começar no ponto certo, não passar num teste.|8 quick questions, about 2 minutes. Answer honestly: the goal is to start at the right place, not to pass a test.|8 preguntas rápidas, unos 2 minutos. Responde con sinceridad: el objetivo es empezar en el punto correcto, no aprobar un examen.
Começar|Start|Empezar
Pular por enquanto|Skip for now|Saltar por ahora
Orientação do diagrama|Diagram orientation|Orientación del diagrama
Diagrama na vertical|Vertical diagram|Diagrama en vertical
Diagrama na horizontal|Horizontal diagram|Diagrama en horizontal
Estamos personalizando sua experiência|We are personalizing your experience|Estamos personalizando tu experiencia
← Voltar|← Back|← Atrás
Há quanto tempo você toca guitarra?|How long have you been playing guitar?|¿Cuánto tiempo llevas tocando guitarra?
Nunca toquei|I have never played|Nunca he tocado
Menos de 6 meses|Less than 6 months|Menos de 6 meses
De 6 meses a 2 anos|6 months to 2 years|De 6 meses a 2 años
Mais de 2 anos|More than 2 years|Más de 2 años
Quais acordes você toca com segurança?|Which chords can you play confidently?|¿Qué acordes tocas con seguridad?
Nenhum ainda|None yet|Ninguno todavía
Alguns abertos (Em, Am, C, G)|Some open chords (Em, Am, C, G)|Algunos abiertos (Em, Am, C, G)
Abertos e alguns com pestana (F, Bm)|Open chords and some barre chords (F, Bm)|Abiertos y algunos con cejilla (F, Bm)
Vários formatos em todo o braço|Many shapes all over the neck|Varias formas en todo el mástil
Você toca um rasgueado no tempo, trocando de acorde?|Can you strum in time while changing chords?|¿Tocas un rasgueo a tiempo cambiando de acorde?
Nunca tentei|I have never tried|Nunca lo he intentado
Com dificuldade, olhando a mão|With difficulty, looking at my hand|Con dificultad, mirando la mano
Sim, em ritmo calmo|Yes, at a calm tempo|Sí, a un ritmo tranquilo
Sim, com variações e abafados|Yes, with variations and muted strums|Sí, con variaciones y apagados
Quais escalas você conhece?|Which scales do you know?|¿Qué escalas conoces?
Nenhuma|None|Ninguna
Pentatônica na posição 1|Pentatonic in position 1|Pentatónica en la posición 1
Pentatônica em várias posições e blues|Pentatonic in several positions and blues|Pentatónica en varias posiciones y blues
Escalas de 3 notas por corda e modos|Scales in 3 notes per string and modes|Escalas de 3 notas por cuerda y modos
Como está a sua palhetada alternada (↓↑)?|How is your alternate picking (↓↑)?|¿Cómo está tu púa alternada (↓↑)?
Ainda não alterno|I do not alternate yet|Todavía no alterno
Alterno devagar, perto de 60 BPM|I alternate slowly, around 60 BPM|Alterno despacio, cerca de 60 BPM
Limpa até uns 100 BPM|Clean up to about 100 BPM|Limpia hasta unos 100 BPM
Rápida e limpa, acima de 120 BPM|Fast and clean, above 120 BPM|Rápida y limpia, por encima de 120 BPM
E o legato (martelinho e puxada)?|And legato (hammer-ons and pull-offs)?|¿Y el legato (hammer-on y pull-off)?
Não conheço|I do not know it|No lo conozco
Conheço, mas sai fraco|I know it, but it sounds weak|Lo conozco, pero suena flojo
Faço limpo em ritmo médio|Clean at a medium tempo|Lo hago limpio a ritmo medio
Uso em frases e escalas rápidas|I use it in fast phrases and scales|Lo uso en frases y escalas rápidas
Você já tocou sweep, tremolo ou tapping?|Have you played sweep, tremolo or tapping?|¿Has tocado sweep, tremolo o tapping?
Nenhum deles|None of them|Ninguno de ellos
Já ouvi falar, mas nunca tentei|Heard of them, never tried|He oído hablar, pero nunca lo he intentado
Tremolo ou arpejos, em ritmo lento|Tremolo or arpeggios, at a slow tempo|Tremolo o arpegios, a ritmo lento
Sweep de várias cordas|Sweep across several strings|Sweep en varias cuerdas
O que você mais quer tocar?|What do you most want to play?|¿Qué es lo que más quieres tocar?
Acompanhar músicas (acordes e ritmo)|Accompany songs (chords and rhythm)|Acompañar canciones (acordes y ritmo)
Solar (escalas e frases)|Play solos (scales and phrases)|Solear (escalas y frases)
Rock e metal (palhetada e power chords)|Rock and metal (picking and power chords)|Rock y metal (púa y power chords)
Técnica geral, um pouco de tudo|General technique, a bit of everything|Técnica general, un poco de todo
Iniciante|Beginner|Principiante
Básico|Basic|Básico
Intermediário|Intermediate|Intermedio
Avançado|Advanced|Avanzado
Seu ponto de partida|Your starting point|Tu punto de partida
Por área|By area|Por área
Primeiro treino sugerido|Suggested first workout|Primer entrenamiento sugerido
▶ Começar este treino|▶ Start this workout|▶ Empezar este entrenamiento
Usar na tela Hoje|Use on the Today screen|Usar en la pantalla Hoy
Refazer|Retake|Repetir
Combina com o seu objetivo|Matches your goal|Encaja con tu objetivo
Ponto a reforçar|Area to strengthen|Punto a reforzar
Base do seu treino|Foundation of your practice|Base de tu práctica
Um quiz de 2 minutos para começar no exercício certo.|A 2-minute quiz to start with the right exercise.|Un quiz de 2 minutos para empezar con el ejercicio correcto.
Fazer o quiz|Take the quiz|Hacer el quiz
Refazer o quiz de nível|Retake the level quiz|Repetir el quiz de nivel
Idioma|Language|Idioma
Alto contraste|High contrast|Alto contraste
Exercício em andamento|Exercise in progress|Ejercicio en curso
▶ Continuar|▶ Resume|▶ Continuar
Ligar o microfone automaticamente ao iniciar o exercício (o botão 🎤 continua disponível para ligar quando quiser)|Turn the microphone on automatically when an exercise starts (the 🎤 button is always available)|Encender el micrófono automáticamente al iniciar el ejercicio (el botón 🎤 siempre está disponible)
Ferramentas|Tools|Herramientas
Não ouvi som nessa nota|I did not hear a sound on this note|No oí sonido en esta nota
Nota certa, mas não detectei uma nova palhetada|Right note, but no new pick was detected|Nota correcta, pero no detecté una nueva púa
Ouvi|I heard|Oí
em vez de|instead of|en vez de
Duração:|Duration:|Duración:
cada passada|each pass|cada pasada
No fim você escolhe: continuar em loop ou concluir.|At the end you choose: keep looping or finish.|Al final eliges: seguir en bucle o terminar.
🔁 Loop ligado: sem tempo fixo. Toque em Concluir e salvar quando terminar.|🔁 Loop on: no fixed time. Tap Finish and save when you are done.|🔁 Bucle activado: sin tiempo fijo. Toca Terminar y guardar cuando termines.
⏱ Tempo concluído!|⏱ Time is up!|⏱ ¡Tiempo cumplido!
🔁 Continuar em loop|🔁 Keep looping|🔁 Seguir en bucle
🔁 Loop|🔁 Loop|🔁 Bucle
Duração de cada exercício|Exercise duration|Duración de cada ejercicio
Cada passada dura|Each pass takes|Cada pasada dura
Para subir o BPM:|To raise the BPM:|Para subir el BPM:
passadas limpas seguidas|clean passes in a row|pasadas limpias seguidas
passadas · limpas seguidas|passes · clean in a row|pasadas · limpias seguidas
Sem tempo fixo: toque em Concluir e salvar quando terminar.|No fixed time: tap Finish and save when you are done.|Sin tiempo fijo: toca Terminar y guardar cuando termines.
Microfone bloqueado: libere nas permissões do site e toque no 🎤.|Microphone blocked: allow it in the site permissions and tap 🎤.|Micrófono bloqueado: permítelo en los permisos del sitio y toca 🎤.
Nenhum microfone encontrado. Dá para treinar com autoavaliação.|No microphone found. You can still train with self-assessment.|No se encontró micrófono. Puedes entrenar con autoevaluación.
Este navegador não permite microfone aqui (use HTTPS).|This browser does not allow the microphone here (use HTTPS).|Este navegador no permite el micrófono aquí (usa HTTPS).
Sobre|About|Acerca de
Novidades|What's new|Novedades
Atualizar app|Update app|Actualizar app
Atualizando…|Updating…|Actualizando…
Sensibilidade|Sensitivity|Sensibilidad
Treinar|Train|Entrenar
Progresso|Progress|Progreso
Metrônomo|Metronome|Metrónomo
Notas|Notes|Notas
Acordes|Chords|Acordes
Acordes abertos|Open chords|Acordes abiertos
Acordes com pestana|Barre chords|Acordes con cejilla
Power chords|Power chords|Power chords
Primeira estrela dourada ★★★|First golden star ★★★|Primera estrella dorada ★★★
10 exercícios dominados|10 exercises mastered|10 ejercicios dominados
5 missões do dia|5 daily missions|5 misiones del día
Rank Músico|Musician rank|Rango Músico
Primeira revisão espaçada|First spaced review|Primer repaso espaciado
Missão do dia|Daily mission|Misión del día
Treine 15 minutos hoje|Practice for 15 minutes today|Practica 15 minutos hoy
Conclua 3 exercícios diferentes hoje|Complete 3 different exercises today|Completa 3 ejercicios diferentes hoy
Bata um recorde: supere seu BPM limpo em um exercício|Set a record: beat your clean BPM in one exercise|Bate un récord: supera tu BPM limpio en un ejercicio
Treine esta área hoje:|Practice this area today:|Practica esta área hoy:
Missão cumprida|Mission complete|Misión cumplida
🎯 Missão do dia cumprida!|🎯 Daily mission complete!|🎯 ¡Misión del día cumplida!
Revisão concluída|Review done|Repaso completado
Novo rank|New rank|Nuevo rango
Próximo rank:|Next rank:|Próximo rango:
Rank máximo!|Max rank!|¡Rango máximo!
revisões pendentes|reviews due|repasos pendientes
Iniciante|Beginner|Principiante
Aprendiz|Apprentice|Aprendiz
Músico|Musician|Músico
Guitarrista|Guitarist|Guitarrista
Virtuoso|Virtuoso|Virtuoso
Lenda|Legend|Leyenda
Palhetada só para baixo em corda solta|Downstrokes only on an open string|Solo púa hacia abajo en cuerda al aire
Repita a corda Si solta só com palhetadas para baixo ↓. Cada batida igual à anterior, com o pulso solto.|Repeat the open B string with downstrokes only ↓. Make every stroke match the last, with a loose wrist.|Repite la cuerda Si al aire solo con púa hacia abajo ↓. Cada golpe igual al anterior, con la muñeca suelta.
Alternada entre duas cordas soltas (Si e Mi agudo)|Alternate picking across two open strings (B and high E)|Púa alterna entre dos cuerdas al aire (Si y Mi agudo)
A palheta troca de corda a cada nota. Mantenha ↓↑ sem parar, mesmo na mudança de corda.|The pick changes string on every note. Keep ↓↑ going, even when you change strings.|La púa cambia de cuerda en cada nota. Mantén ↓↑ sin parar, incluso al cambiar de cuerda.
Alternada em três cordas soltas (Sol, Si e Mi agudo)|Alternate picking across three open strings (G, B and high E)|Púa alterna en tres cuerdas al aire (Sol, Si y Mi agudo)
Suba e desça entre três cordas vizinhas. O movimento da palheta continua ↓↑ em todas as notas.|Go up and down across three neighbouring strings. The pick keeps moving ↓↑ on every note.|Sube y baja entre tres cuerdas vecinas. El movimiento de la púa sigue ↓↑ en todas las notas.
Palhetada em pares por corda (cordas soltas)|Picking in pairs per string (open strings)|Púa en pares por cuerda (cuerdas al aire)
Duas notas em cada corda, depois muda. A segunda nota de cada par é a palhetada para cima ↑.|Two notes on each string, then move on. The second note of each pair is the upstroke ↑.|Dos notas en cada cuerda y luego cambias. La segunda nota de cada par es la púa hacia arriba ↑.
Alternada em todas as cordas soltas, subindo e descendo|Alternate picking across all open strings, up and down|Púa alterna en todas las cuerdas al aire, subiendo y bajando
Percorra as seis cordas soltas e volte. Treine a palheta chegar na corda certa sem olhar.|Run through all six open strings and back. Train the pick to land on the right string without looking.|Recorre las seis cuerdas al aire y vuelve. Entrena la púa para llegar a la cuerda correcta sin mirar.
Alternada com dois dedos na corda Si (casas 1 e 2)|Alternate picking with two fingers on the B string (frets 1 and 2)|Púa alterna con dos dedos en la cuerda Si (trastes 1 y 2)
Primeiro contato entre as duas mãos: dedos 1 e 2 na casa 1 e 2, palheta ↓↑ alternada.|First contact between both hands: fingers 1 and 2 on frets 1 and 2, picking ↓↑ alternately.|Primer contacto entre las dos manos: dedos 1 y 2 en los trastes 1 y 2, púa ↓↑ alterna.
Salto de cordas soltas (Ré, Si, Sol e Mi agudo)|Skipping open strings (D, B, G and high E)|Salto de cuerdas al aire (Re, Si, Sol y Mi agudo)
A palheta pula uma corda e volta. Mantenha o ↓↑ constante enquanto a mão procura a corda certa.|The pick skips a string and comes back. Keep ↓↑ steady while your hand finds the right string.|La púa salta una cuerda y vuelve. Mantén el ↓↑ constante mientras la mano busca la cuerda correcta.
Duas batidas por compasso ↓ no 1 e no 3|Two beats per bar ↓ on 1 and 3|Dos golpes por compás ↓ en el 1 y en el 3
A primeira batida para baixo no tempo 1 e a segunda no tempo 3, com o acorde soando entre elas.|First downstroke on beat 1 and the second on beat 3, letting the chord ring between them.|Primer golpe hacia abajo en el tiempo 1 y el segundo en el 3, dejando sonar el acorde entre ellos.
Dois para baixo e um ↓↑|Two downs and one ↓↑|Dos hacia abajo y uno ↓↑
Tempos 2 e 4 com ↓↑. A mão sobe e desce de forma contínua; só toque nas batidas marcadas.|Beats 2 and 4 with ↓↑. The hand keeps moving up and down; only strike on the marked beats.|Tiempos 2 y 4 con ↓↑. La mano sube y baja de forma continua; solo toca en los golpes marcados.
Três para baixo e dois para cima|Three downs and two ups|Tres hacia abajo y dos hacia arriba
Três batidas fortes e depois ↓↑ ↑ no fim do compasso. Bom para sentir o contratempo.|Three strong beats and then ↓↑ ↑ at the end of the bar. Good for feeling the off-beat.|Tres golpes fuertes y luego ↓↑ ↑ al final del compás. Bueno para sentir el contratiempo.
Folk: ↓ ↓↑ ↓↑ ↓↑|Folk: ↓ ↓↑ ↓↑ ↓↑|Folk: ↓ ↓↑ ↓↑ ↓↑
Um padrão folk muito usado: só o primeiro tempo sem ↑. Alterne G e C a cada compasso.|A very common folk pattern: only the first beat has no ↑. Alternate G and C every bar.|Un patrón folk muy usado: solo el primer tiempo sin ↑. Alterna G y C cada compás.
Contratempo com troca de acorde|Off-beat with chord change|Contratiempo con cambio de acorde
O tempo 1 fica em silêncio e a mão continua se movendo. Troque Am e G a cada compasso.|Beat 1 stays silent and the hand keeps moving. Change Am and G every bar.|El tiempo 1 queda en silencio y la mano sigue moviéndose. Cambia Am y G cada compás.
Country: baixo e contratempo|Country: boom and off-beat|Country: bajo y contratiempo
Batida forte no 1 e no 3, com um ↑ leve depois. Alterne G, C e D, um acorde por compasso.|Strong beat on 1 and 3 with a light ↑ after each. Alternate G, C and D, one chord per bar.|Golpe fuerte en el 1 y en el 3, con un ↑ suave después. Alterna G, C y D, un acorde por compás.
Pop em semicolcheias|Pop in sixteenth notes|Pop en semicorcheas
O padrão pop com quatro divisões por tempo. Fique relaxado e use movimentos pequenos.|The pop pattern with four subdivisions per beat. Stay relaxed and use small movements.|El patrón pop con cuatro subdivisiones por tiempo. Mantente relajado y usa movimientos pequeños.
Balada em semicolcheias|Ballad in sixteenth notes|Balada en semicorcheas
Batida longa no 1 e no 3 seguida de ↓↑ ↑. Deixe o acorde soar bem antes de seguir.|A long beat on 1 and 3 followed by ↓↑ ↑. Let the chord ring well before moving on.|Un golpe largo en el 1 y en el 3 seguido de ↓↑ ↑. Deja sonar bien el acorde antes de seguir.
Pausa no tempo 3 com troca de acorde|Rest on beat 3 with chord change|Pausa en el tiempo 3 con cambio de acorde
O tempo 3 fica em silêncio e a mão continua. Troque Am e F antes do próximo tempo 1.|Beat 3 stays silent and the hand keeps moving. Change Am and F before the next beat 1.|El tiempo 3 queda en silencio y la mano sigue. Cambia Am y F antes del próximo tiempo 1.
Funk em semicolcheias com abafado (E9 e Em)|Sixteenth-note funk with muting (E9 and Em)|Funk en semicorcheas con apagado (E9 y Em)
Abafe com a mão esquerda nos "x" e mantenha a mão direita contínua. Troque entre E9 e Em.|Mute with the left hand on the "x" and keep the right hand continuous. Switch between E9 and Em.|Apaga con la mano izquierda en las "x" y mantén la mano derecha continua. Cambia entre E9 y Em.
Rasgueado de metal em semicolcheias (power chords)|Metal strumming in sixteenth notes (power chords)|Rasgueo de metal en semicorcheas (power chords)
Dois ↓↓, pausa, dois ↓↓, pausa, ↓ e pausa. Palm mute firme e troca de power chord a cada compasso.|Two ↓↓, rest, two ↓↓, rest, ↓ and rest. Firm palm mute and a power chord change every bar.|Dos ↓↓, pausa, dos ↓↓, pausa, ↓ y pausa. Palm mute firme y cambio de power chord cada compás.
Troca mista: G · Em · Bm · C (abertos e pestana)|Mixed change: G · Em · Bm · C (open and barre)|Cambio mixto: G · Em · Bm · C (abiertos y cejilla)
Três acordes abertos e o Bm com pestana. O Bm é a troca difícil: prepare o indicador antes do tempo 1.|Three open chords and a barre Bm. The Bm is the hard change: get your index finger ready before beat 1.|Tres acordes abiertos y el Bm con cejilla. El Bm es el cambio difícil: prepara el índice antes del tiempo 1.
Troca mista: E5 · A5 · C · G (power chords e abertos)|Mixed change: E5 · A5 · C · G (power chords and open)|Cambio mixto: E5 · A5 · C · G (power chords y abiertos)
Dois power chords e dois acordes abertos. Mude a forma da mão esquerda sem perder a batida.|Two power chords and two open chords. Change the left-hand shape without losing the beat.|Dos power chords y dos acordes abiertos. Cambia la forma de la mano izquierda sin perder el pulso.
Troca mista: F · G5 · A5 · Dm (pestana, power chords e aberto)|Mixed change: F · G5 · A5 · Dm (barre, power chords and open)|Cambio mixto: F · G5 · A5 · Dm (cejilla, power chords y abierto)
Os três tipos de acorde na mesma sequência. Solte a pressão da pestana ao ir para os power chords.|All three chord types in one sequence. Release the barre pressure when moving to the power chords.|Los tres tipos de acorde en la misma secuencia. Suelta la presión de la cejilla al ir a los power chords.
Troca mista: Bm · E5 · G · D (pestana, power chord e abertos)|Mixed change: Bm · E5 · G · D (barre, power chord and open)|Cambio mixto: Bm · E5 · G · D (cejilla, power chord y abiertos)
Pestana, power chord e dois abertos. Preste atenção em quais cordas ficam soando em cada acorde.|Barre, power chord and two open chords. Pay attention to which strings ring in each chord.|Cejilla, power chord y dos abiertos. Presta atención a qué cuerdas suenan en cada acorde.
Troca mista: A5 · F#m · D · E (power chord, pestana e abertos)|Mixed change: A5 · F#m · D · E (power chord, barre and open)|Cambio mixto: A5 · F#m · D · E (power chord, cejilla y abiertos)
Do power chord para o F#m com pestana na casa 2, depois dois abertos. Mantenha a mão direita sem parar.|From a power chord to a barre F#m on fret 2, then two open chords. Keep the right hand going.|De un power chord al F#m con cejilla en el traste 2 y luego dos abiertos. Mantén la mano derecha sin parar.
Troca mista: Dm · Bb · G5 · C5 (aberto, pestana e power chords)|Mixed change: Dm · Bb · G5 · C5 (open, barre and power chords)|Cambio mixto: Dm · Bb · G5 · C5 (abierto, cejilla y power chords)
Dm aberto, Bb com pestana e dois power chords. O Bb é a troca mais exigente.|Open Dm, barre Bb and two power chords. The Bb is the most demanding change.|Dm abierto, Bb con cejilla y dos power chords. El Bb es el cambio más exigente.
Power chords: troca E5–A5|Power chords: change E5–A5|Power chords: cambio E5–A5
Dois power chords com a mesma forma: só o dedo 1 e o dedo 3 se movem juntos, uma corda abaixo. Uma passada por compasso.|Two power chords with the same shape: just fingers 1 and 3 move together, one string lower. One strum per bar.|Dos power chords con la misma forma: solo los dedos 1 y 3 se mueven juntos, una cuerda más abajo. Una pasada por compás.
Power chords: troca A5–D5|Power chords: change A5–D5|Power chords: cambio A5–D5
A mesma forma deslizando uma corda. Toque só as duas ou três cordas do acorde, sem encostar nas outras.|The same shape moving one string over. Play only the two or three strings of the chord without touching the others.|La misma forma desplazándose una cuerda. Toca solo las dos o tres cuerdas del acorde sin tocar las otras.
Power chords: troca A5–D5–E5|Power chords: change A5–D5–E5|Power chords: cambio A5–D5–E5
Os três acordes do rock em Lá, em power chords. Deslize a forma sem levantar a mão do braço.|The three rock chords in A, as power chords. Slide the shape without lifting your hand from the neck.|Los tres acordes del rock en La, en power chords. Desliza la forma sin levantar la mano del mástil.
Power chords: troca E5–G5–A5|Power chords: change E5–G5–A5|Power chords: cambio E5–G5–A5
O riff clássico do rock: E5, G5 e A5. Quatro batidas em cada acorde, só para baixo.|The classic rock riff chords: E5, G5 and A5. Four beats on each chord, downstrokes only.|Los acordes del riff clásico del rock: E5, G5 y A5. Cuatro golpes en cada acorde, solo hacia abajo.
Power chords: rasgueado rock E5–G5–A5–C5|Power chords: rock strumming E5–G5–A5–C5|Power chords: rasgueo rock E5–G5–A5–C5
Quatro power chords com um padrão de rock com pausa e batidas para cima. Mantenha a mão direita em movimento contínuo.|Four power chords with a rock pattern with rests and upstrokes. Keep your right hand moving constantly.|Cuatro power chords con un patrón de rock con pausas y golpes hacia arriba. Mantén la mano derecha en movimiento continuo.
Power chords com palm mute: E5–G5–A5|Power chords with palm mute: E5–G5–A5|Power chords con palm mute: E5–G5–A5
Colcheias abafadas com a lateral da mão direita perto da ponte, trocando de power chord a cada compasso.|Muted eighth notes with the side of your right hand near the bridge, changing power chord every bar.|Corcheas apagadas con el lateral de la mano derecha cerca del puente, cambiando de power chord cada compás.
Power chords: galope E5–G5–A5|Power chords: gallop E5–G5–A5|Power chords: galope E5–G5–A5
O galope do heavy metal trocando de power chord a cada compasso. Palm mute leve e mão direita relaxada.|The heavy metal gallop changing power chord every bar. Light palm mute and a relaxed right hand.|El galope del heavy metal cambiando de power chord cada compás. Palm mute ligero y mano derecha relajada.
Power chords G5 · C5 · D5 (nota a nota)|Power chords G5 · C5 · D5 (note by note)|Power chords G5 · C5 · D5 (nota por nota)
Mesma ideia do E5 · A5 · D5, agora com a fundamental na corda Mi grave (G5) e na corda Lá (C5 e D5). Toque cada nota limpa.|The same idea as E5 · A5 · D5, now with the root on the low E string (G5) and on the A string (C5 and D5). Play each note cleanly.|La misma idea que E5 · A5 · D5, ahora con la fundamental en la cuerda Mi grave (G5) y en la cuerda La (C5 y D5). Toca cada nota limpia.
Power chords E5 · G5 · A5 (nota a nota)|Power chords E5 · G5 · A5 (note by note)|Power chords E5 · G5 · A5 (nota por nota)
Os três power chords do riff clássico, uma nota de cada vez. Prepare a forma antes de cada acorde.|The three power chords of the classic riff, one note at a time. Prepare the shape before each chord.|Los tres power chords del riff clásico, una nota cada vez. Prepara la forma antes de cada acorde.
Afinador|Tuner|Afinador
Ajustes|Settings|Ajustes
Bora treinar 🎸|Let's practice 🎸|¡A practicar! 🎸
Treino que escuta você, ajusta a velocidade e mostra onde evoluir.|Practice that listens to you, adjusts the speed and shows where you improve.|Práctica que te escucha, ajusta la velocidad y te muestra dónde mejoras.
Sequência|Streak|Racha
Nível atual|Current level|Nivel actual
Treino de hoje|Today's workout|Entrenamiento de hoy
Escolhido pelos seus pontos fracos e pelo que você não pratica há mais tempo.|Chosen from your weak spots and what you haven't practiced in a while.|Elegido según tus puntos débiles y lo que hace más tiempo no practicas.
↻ Gerar outro|↻ Generate another|↻ Generar otro
Salvar como rotina|Save as routine|Guardar como rutina
Insights|Insights|Observaciones
Minhas rotinas|My routines|Mis rutinas
+ Nova|+ New|+ Nueva
Aquecimento 10 min|10-min warm-up|Calentamiento 10 min
Velocidade e solo|Speed and solo|Velocidad y solo
Ritmo e acordes|Rhythm and chords|Ritmo y acordes
Ainda sem dados. Faça seu primeiro treino para eu começar a analisar seus pontos fortes e fracos.|No data yet. Do your first workout so I can start analyzing your strengths and weaknesses.|Aún sin datos. Haz tu primer entrenamiento para que empiece a analizar tus puntos fuertes y débiles.
Você ainda não treinou hoje. Dez minutos já mantêm o hábito.|You haven't practiced today. Ten minutes already keeps the habit going.|Todavía no has practicado hoy. Diez minutos ya mantienen el hábito.
Meta semanal batida! 🎯|Weekly goal reached! 🎯|¡Meta semanal alcanzada! 🎯
Primeiro treino|First workout|Primer entrenamiento
10 horas de prática|10 hours of practice|10 horas de práctica
Mestre da precisão (≥95%)|Accuracy master (≥95%)|Maestro de la precisión (≥95%)
Explorador: 5 focos|Explorer: 5 focuses|Explorador: 5 enfoques
Meta semanal|Weekly goal|Meta semanal
Novo para você|New for you|Nuevo para ti
Buscar exercício…|Search exercise…|Buscar ejercicio…
Todos|All|Todos
★ Favoritos|★ Favorites|★ Favoritos
Todos os níveis|All levels|Todos los niveles
Nada encontrado.|Nothing found.|No se encontró nada.
Vazia: adicione exercícios em Explore.|Empty: add exercises from Explore.|Vacía: añade ejercicios desde Explore.
Adicionar na rotina:|Add to routine:|Añadir a la rutina:
▶ Treinar|▶ Train|▶ Entrenar
+ Rotina|+ Routine|+ Rutina
precisão da passada|pass accuracy|precisión de la pasada
Como foi a última passada?|How was the last pass?|¿Cómo fue la última pasada?
Autoavaliação|Self-rating|Autoevaluación
✓ Limpa|✓ Clean|✓ Limpia
Concluir e salvar ▸|Finish and save ▸|Terminar y guardar ▸
Pular|Skip|Saltar
Reiniciar|Restart|Reiniciar
■ Parar|■ Stop|■ Parar
▶ Iniciar|▶ Start|▶ Iniciar
■ Parar demo|■ Stop demo|■ Parar demo
🔊 Demo|🔊 Demo|🔊 Demo
Pestana: F segurado, corda por corda|Barre chord: F held, string by string|Cejilla: F sostenido, cuerda por cuerda
Pestana na casa 1 (forma de Mi). Segure o acorde e toque nota a nota, de baixo para cima e de volta. Se alguma corda abafar, ajuste o dedo da pestana.|Barre on fret 1 (E shape). Hold the chord and pick each note, up and back down. If a string is muted, adjust your barre finger.|Cejilla en el traste 1 (forma de Mi). Mantén el acorde y toca nota a nota, hacia arriba y de vuelta. Si alguna cuerda suena apagada, ajusta el dedo de la cejilla.
Pestana: Bm segurado, corda por corda|Barre chord: Bm held, string by string|Cejilla: Bm sostenido, cuerda por cuerda
Pestana na casa 2 (forma de Lá menor). Mesma ideia do F: pressione com a lateral do indicador e deixe cada nota soar inteira.|Barre on fret 2 (A minor shape). Same idea as F: press with the side of your index finger and let every note ring out.|Cejilla en el traste 2 (forma de La menor). La misma idea que con F: presiona con el lateral del índice y deja sonar cada nota.
Troca F · C rasgueada|Strummed F · C change|Cambio F · C rasgueado
Quatro batidas em F (pestana) e quatro em C (aberto), alternando. Prepare o indicador antes do tempo 1 de cada acorde.|Four beats of F (barre), four of C (open), alternating. Get your index finger ready before beat 1 of each chord.|Cuatro golpes en F (cejilla) y cuatro en C (abierto), alternando. Prepara el índice antes del tiempo 1 de cada acorde.
Troca F · Bb · C rasgueada|Strummed F · Bb · C change|Cambio F · Bb · C rasgueado
Três acordes que aparecem juntos em muitas músicas: F e Bb com pestana, C aberto. A pestana desliza uma casa e a forma muda de Mi para Lá.|Three chords that show up together in many songs: F and Bb with a barre, open C. The barre moves and the shape changes from E to A.|Tres acordes que aparecen juntos en muchas canciones: F y Bb con cejilla, C abierto. La cejilla se desplaza y la forma cambia de Mi a La.
Formas móveis: forma de Mi em F · G · A|Moveable shapes: E shape on F · G · A|Formas móviles: forma de Mi en F · G · A
O mesmo desenho de pestana deslizando pelo braço (casas 1, 3 e 5). Quem sabe uma forma sabe todos os acordes maiores.|The same barre shape sliding up the neck (frets 1, 3 and 5). If you know one shape, you know every major chord.|La misma forma de cejilla deslizándose por el mástil (trastes 1, 3 y 5). Quien conoce una forma conoce todos los acordes mayores.
Formas móveis: forma de Lá em Bb · C · D|Moveable shapes: A shape on Bb · C · D|Formas móviles: forma de La en Bb · C · D
A forma de Lá com pestana nas casas 1, 3 e 5. A fundamental fica na corda 5 (Lá): é dela que vem o nome do acorde.|The A shape barred on frets 1, 3 and 5. The root sits on string 5 (A) and gives the chord its name.|La forma de La con cejilla en los trastes 1, 3 y 5. La fundamental está en la cuerda 5 (La) y da nombre al acorde.
Rasgueado pop com pestana (F · Bm)|Pop strum with barre chords (F · Bm)|Rasgueo pop con cejilla (F · Bm)
Padrão de pop com pausa no tempo 2, alternando F e Bm. Solte um pouco a pressão da pestana entre as batidas para descansar a mão.|A pop pattern with a pause on beat 2, alternating F and Bm. Ease the barre pressure a little between strums to rest your hand.|Un patrón pop con pausa en el tiempo 2, alternando F y Bm. Afloja un poco la presión de la cejilla entre golpes para descansar la mano.
Progressão com pestana: F · Bb · Gm · C|Barre chord progression: F · Bb · Gm · C|Progresión con cejilla: F · Bb · Gm · C
Quatro acordes em ciclo, três deles com pestana (Gm usa a forma de Mi menor na casa 3). Troque sem parar o ritmo, mesmo que o acorde saia imperfeito.|Four chords in a loop, three of them barred (Gm uses the E minor shape on fret 3). Change without stopping the rhythm, even if the chord is imperfect.|Cuatro acordes en bucle, tres con cejilla (Gm usa la forma de Mi menor en el traste 3). Cambia sin parar el ritmo, aunque el acorde no salga perfecto.
Escutando|Listening|Escuchando
🎤 Ativar microfone|🎤 Enable microphone|🎤 Activar micrófono
🚀 Auto-velocidade|🚀 Auto speed|🚀 Auto-velocidad
% de precisão|% accuracy|% de precisión
🎉 Treino completo!|🎉 Workout complete!|🎉 ¡Entrenamiento completo!
Dica: use fones para o clique do metrônomo não entrar no microfone. Barra de espaço inicia/para.|Tip: use headphones so the metronome click doesn't reach the microphone. Space bar starts/stops.|Consejo: usa auriculares para que el clic del metrónomo no entre en el micrófono. La barra espaciadora inicia/para.
Fila de hoje|Today's queue|Cola de hoy
divisões por tempo|divisions per beat|divisiones por tiempo
não iniciado|not started|sin empezar
tempo total|total time|tiempo total
sessões|sessions|sesiones
dias seguidos|days in a row|días seguidos
maior BPM limpo|best clean BPM|mejor BPM limpio
Últimos 30 dias|Last 30 days|Últimos 30 días
Foco e precisão|Focus and accuracy|Enfoque y precisión
Evolução por exercício|Progress by exercise|Progreso por ejercicio
Treine para ver a evolução.|Practice to see your progress.|Practica para ver tu progreso.
Conquistas|Achievements|Logros
Carregar dados de exemplo|Load sample data|Cargar datos de ejemplo
Exportar JSON|Export JSON|Exportar JSON
Apagar tudo|Delete everything|Borrar todo
Dados de exemplo carregados|Sample data loaded|Datos de ejemplo cargados
Toque uma corda solta|Play an open string|Toca una cuerda al aire
Tom de referência:|Reference tone:|Tono de referencia:
Meu nível|My level|Mi nivel
Automático (pelo seu domínio dos exercícios)|Automatic (based on your mastery of the exercises)|Automático (según tu dominio de los ejercicios)
Usar o ritmo de aprendizado de cada nível (recomendado). Desmarque para usar os valores manuais abaixo.|Use each level's learning pace (recommended). Uncheck to use the manual values below.|Usar el ritmo de aprendizaje de cada nivel (recomendado). Desmarca para usar los valores manuales de abajo.
Precisão para a passada contar como limpa:|Accuracy for a pass to count as clean:|Precisión para que una pasada cuente como limpia:
Passadas limpas seguidas para subir o BPM:|Clean passes in a row to raise the BPM:|Pasadas limpias seguidas para subir el BPM:
Quanto subir/descer o BPM:|How much to raise/lower the BPM:|Cuánto subir/bajar el BPM:
Latência do dispositivo:|Device latency:|Latencia del dispositivo:
Calibrar automaticamente|Calibrate automatically|Calibrar automáticamente
Precisa de microfone e alto-falante (sem fones). Compensa o atraso entre ouvir o clique e o som voltar.|Needs a microphone and speaker (no headphones). Compensates the delay between hearing the click and the sound coming back.|Necesita micrófono y altavoz (sin auriculares). Compensa el retraso entre oír el clic y que vuelva el sonido.
Contagem regressiva antes de começar|Countdown before starting|Cuenta atrás antes de empezar
Sem contagem|No countdown|Sin cuenta atrás
Cada número aparece junto com um clique do metrônomo; a primeira nota vem logo depois do 1.|Each number appears with a metronome click; the first note comes right after the 1.|Cada número aparece con un clic del metrónomo; la primera nota llega justo después del 1.
Rótulo das bolinhas no braço|Label of the dots on the fretboard|Etiqueta de los puntos en el mástil
Nome da nota|Note name|Nombre de la nota
Número da casa|Fret number|Número de traste
Nomes das notas|Note names|Nombres de las notas
Cifra (C D E F G A B)|Letters (C D E F G A B)|Cifrado (C D E F G A B)
Solfejo (Dó Ré Mi Fá Sol Lá Si)|Solfège (Do Re Mi Fa Sol La Ti)|Solfeo (Do Re Mi Fa Sol La Si)
Acidentes|Accidentals|Alteraciones
Sustenidos (C#, D#…)|Sharps (C#, D#…)|Sostenidos (C#, D#…)
Bemóis (Db, Eb…)|Flats (Db, Eb…)|Bemoles (Db, Eb…)
Modo canhoto (espelha o braço)|Left-handed mode (mirrors the neck)|Modo zurdo (refleja el mástil)
Teste do microfone|Microphone test|Prueba del micrófono
Ligue, toque uma corda solta e veja: o nível deve passar de ~20%, a nota detectada deve bater com a corda e cada palhetada deve contar um ataque.|Turn it on, play an open string and check: the level should pass ~20%, the detected note should match the string and each pick should count one attack.|Actívalo, toca una cuerda al aire y mira: el nivel debe pasar de ~20 %, la nota detectada debe coincidir con la cuerda y cada púa debe contar un ataque.
🎤 Ligar teste|🎤 Start test|🎤 Iniciar prueba
■ Parar teste|■ Stop test|■ Parar prueba
nota detectada|detected note|nota detectada
frequência|frequency|frecuencia
ataques (últimos 6 s)|attacks (last 6 s)|ataques (últimos 6 s)
Sinal fraco: aproxime o microfone, aumente o ganho/volume de entrada do sistema ou toque mais forte.|Weak signal: move the microphone closer, raise the system input gain/volume or play harder.|Señal débil: acerca el micrófono, sube la ganancia/volumen de entrada del sistema o toca más fuerte.
Sinal alto demais (pode saturar): afaste um pouco ou reduza o ganho de entrada.|Signal too loud (may clip): move away a bit or lower the input gain.|Señal demasiado alta (puede saturar): aléjate un poco o reduce la ganancia de entrada.
Nível bom.|Good level.|Buen nivel.
Nome da rotina:|Routine name:|Nombre de la rutina:
Rotina salva|Routine saved|Rutina guardada
Apagar esta rotina?|Delete this routine?|¿Borrar esta rutina?
Novo nome:|New name:|Nuevo nombre:
Renomear|Rename|Renombrar
Crie uma rotina primeiro|Create a routine first|Crea una rutina primero
Microfone ligado. Use fones para o clique não ser captado.|Microphone on. Use headphones so the click isn't picked up.|Micrófono activado. Usa auriculares para que no se capte el clic.
Não consegui acessar o microfone. Dá para treinar com autoavaliação.|Couldn't access the microphone. You can still practice with self-rating.|No pude acceder al micrófono. Puedes practicar con autoevaluación.
Sem acesso ao microfone|No microphone access|Sin acceso al micrófono
Esse é o último exercício|That is the last exercise|Es el último ejercicio
Calibrando… fique em silêncio, sem fones|Calibrating… stay quiet, no headphones|Calibrando… permanece en silencio, sin auriculares
Não ouvi os cliques. Aumente o volume e tente de novo.|I didn't hear the clicks. Raise the volume and try again.|No oí los clics. Sube el volumen e inténtalo de nuevo.
Os cliques chegaram irregulares. Fique em silêncio e tente de novo.|The clicks came back uneven. Stay quiet and try again.|Los clics llegaron irregulares. Quédate en silencio e inténtalo de nuevo.
Calibrando…|Calibrating…|Calibrando…
O microfone está ligado, mas não chega nenhum som. Feche o app, abra de novo e confira a permissão do microfone.|The microphone is on, but no sound arrives. Close the app, open it again and check the microphone permission.|El micrófono está encendido, pero no llega ningún sonido. Cierra la app, ábrela de nuevo y revisa el permiso del micrófono.
Não ouvi a guitarra: toque uma corda com o celular mais perto.|I can't hear the guitar: play a string with the phone closer.|No oigo la guitarra: toca una cuerda con el móvil más cerca.
Manter a tela ligada enquanto uso o app|Keep the screen on while I use the app|Mantener la pantalla encendida mientras uso la app
Depois de 10 minutos sem toque nem som, a tela volta a apagar normalmente. Se ela apagar antes, aumente o bloqueio automático nas configurações do celular.|After 10 minutes with no touch or sound, the screen turns off as usual. If it turns off sooner, increase auto-lock in your phone settings.|Después de 10 minutos sin toques ni sonido, la pantalla vuelve a apagarse como siempre. Si se apaga antes, aumenta el bloqueo automático en los ajustes del móvil.
Este aparelho não deixa o app manter a tela ligada. Aumente o bloqueio automático nas configurações do celular.|This device does not let the app keep the screen on. Increase auto-lock in your phone settings.|Este dispositivo no permite que la app mantenga la pantalla encendida. Aumenta el bloqueo automático en los ajustes del móvil.
O áudio do celular parou. Toque em Iniciar de novo.|The phone audio stopped. Tap Start again.|El audio del móvil se ha parado. Toca Iniciar de nuevo.
Dados para suporte (mande uma captura desta tela):|Support details (send a screenshot of this screen):|Datos para soporte (envía una captura de esta pantalla):
Apagar todos os seus dados? Isso não pode ser desfeito.|Delete all your data? This cannot be undone.|¿Borrar todos tus datos? Esto no se puede deshacer.
permissão negada (libere o microfone no navegador).|permission denied (allow the microphone in the browser).|permiso denegado (permite el micrófono en el navegador).
nenhum microfone encontrado.|no microphone found.|no se encontró ningún micrófono.
use localhost ou HTTPS.|use localhost or HTTPS.|usa localhost o HTTPS.
Mecânica|Mechanics|Mecánica
Palhetada|Picking|Púa
Solo|Solo|Solo
Legato|Legato|Legato
Sweep|Sweep|Sweep
Ritmo|Rhythm|Ritmo
10–20 min por dia, 5×/semana|10–20 min a day, 5×/week|10–20 min al día, 5×/semana
20–35 min por dia, 5×/semana|20–35 min a day, 5×/week|20–35 min al día, 5×/semana
40–60 min por dia, 6×/semana|40–60 min a day, 6×/week|40–60 min al día, 6×/semana
Coordenação das duas mãos, palhetada alternada, primeiros acordes, trocas, rasgueados e arpejos abertos. O objetivo é soar limpo, não rápido.|Two-hand coordination, alternate picking, first chords, chord changes, strumming and open-chord arpeggios. The goal is to sound clean, not fast.|Coordinación de las dos manos, púa alterna, primeros acordes, cambios, rasgueos y arpegios abiertos. El objetivo es sonar limpio, no rápido.
Troca de cordas com palhetada alternada, legato, acordes com pestana, síncopa e contratempo, saltos de corda, tremolo e o primeiro sweep.|String crossing with alternate picking, legato, barre chords, syncopation and offbeats, string skipping, tremolo and your first sweep.|Cambios de cuerda con púa alterna, legato, acordes con cejilla, síncopa y contratiempo, saltos de cuerda, trémolo y el primer sweep.
Sweep de várias cordas, economy picking, sequências longas, outras posições do braço, trocas com pestana e funk em semicolcheias. Pede precisão de 90% ou mais.|Multi-string sweeps, economy picking, long sequences, other positions on the neck, barre chord changes and sixteenth-note funk. Calls for 90% accuracy or more.|Sweeps de varias cuerdas, economy picking, secuencias largas, otras posiciones del mástil, cambios con cejilla y funk en semicorcheas. Pide una precisión del 90 % o más.
Último resultado:|Last result:|Último resultado:
Um dedo por casa, subindo corda por corda. Mantenha a mão relaxada e as notas limpas.|One finger per fret, climbing string by string. Keep your hand relaxed and the notes clean.|Un dedo por traste, subiendo cuerda por cuerda. Mantén la mano relajada y las notas limpias.
Cromático ida e volta|Chromatic there and back|Cromático ida y vuelta
Quatro casas, quatro dedos, em todas as cordas.|Four frets, four fingers, on every string.|Cuatro trastes, cuatro dedos, en todas las cuerdas.
Palhetada alternada – cordas A/D/G/B|Alternate picking – A/D/G/B strings|Púa alterna – cuerdas A/D/G/B
Pra baixo e pra cima, sempre alternando. Palheta relaxada.|Down and up, always alternating. Relaxed pick.|Hacia abajo y hacia arriba, siempre alternando. Púa relajada.
Tremolo picking|Tremolo picking|Tremolo picking
Oito palhetadas na mesma nota. Cada palhetada precisa soar (usa detecção de ataque).|Eight picks on the same note. Every pick has to sound (uses attack detection).|Ocho púas en la misma nota. Cada púa tiene que sonar (usa detección de ataque).
Salto de cordas|String skipping|Salto de cuerdas
Pule uma corda mantendo a palhetada alternada.|Skip a string while keeping alternate picking.|Salta una cuerda manteniendo la púa alterna.
Economy em 3 notas por corda (Mi menor, casa 12)|Economy with 3 notes per string (E minor, 12th fret)|Economy con 3 notas por cuerda (Mi menor, traste 12)
Mesma escala em 3 notas por corda, agora na região da casa 12 (Mi menor). Varra a palheta ao trocar de corda na mesma direção.|Same scale in 3 notes per string, now around the 12th fret (E minor). Sweep the pick when changing strings in the same direction.|Misma escala en 3 notas por cuerda, ahora en la zona del traste 12 (Mi menor). Barre la púa al cambiar de cuerda en la misma dirección.
Pentatônica menor – posição 1|Minor pentatonic – position 1|Pentatónica menor – posición 1
Subir e descer a escala de Lá menor pentatônica.|Go up and down the A minor pentatonic scale.|Sube y baja la escala pentatónica de La menor.
Pentatônica em grupos de 4|Pentatonic in groups of 4|Pentatónica en grupos de 4
Sequência 1-2-3-4, 2-3-4-5... na escala.|Sequence 1-2-3-4, 2-3-4-5... on the scale.|Secuencia 1-2-3-4, 2-3-4-5... en la escala.
Pentatônica menor – posição 2|Minor pentatonic – position 2|Pentatónica menor – posición 2
A mesma escala de Lá menor pentatônica, agora na casa 7. Aprenda a forma nova sem olhar a anterior.|The same A minor pentatonic scale, now at fret 7. Learn the new shape without looking at the previous one.|La misma escala de La menor pentatónica, ahora en el traste 7. Aprende la forma nueva sin mirar la anterior.
Pentatônica menor – posição 3|Minor pentatonic – position 3|Pentatónica menor – posición 3
Terceira forma da pentatônica, na casa 10. Note onde ela se encaixa entre as outras posições.|Third pentatonic shape, at fret 10. Notice where it fits between the other positions.|Tercera forma de la pentatónica, en el traste 10. Fíjate dónde encaja entre las otras posiciones.
Escala blues menor – Lá|A minor blues scale|Escala blues menor – La
Pentatônica com a "blue note" (Mib) na corda Lá. Passe por ela sem parar: é a nota do blues.|Pentatonic with the "blue note" (Eb) on the A string. Pass through it without stopping: it is the blues note.|Pentatónica con la "blue note" (Mib) en la cuerda La. Pasa por ella sin detenerte: es la nota del blues.
Pentatônica em grupos de 3|Pentatonic in groups of 3|Pentatónica en grupos de 3
Sequências de 3 notas deslizando pela pentatônica, no mesmo estilo dos grupos de 4.|Sequences of 3 notes sliding along the pentatonic, in the same style as the groups of 4.|Secuencias de 3 notas deslizándose por la pentatónica, igual que los grupos de 4.
Pentatônica maior – Lá|Major pentatonic – A|Pentatónica mayor – La
Escala de som aberto e alegre (country, rock clássico). Fica na casa 4 a 7.|Open, cheerful sounding scale (country, classic rock). Sits at frets 4 to 7.|Escala de sonido abierto y alegre (country, rock clásico). Está en los trastes 4 a 7.
3 notas por corda em terças|3 notes per string in thirds|3 notas por cuerda en terceras
Saltos de uma nota na escala de Lá menor em 3 notas por corda. Boa base para frases melódicas.|One-note skips on the A minor scale in 3 notes per string. A good base for melodic phrases.|Saltos de una nota en la escala de La menor en 3 notas por cuerda. Buena base para frases melódicas.
3 licks clássicos na pentatônica|3 classic pentatonic licks|3 licks clásicos en la pentatónica
Três frases curtas de 8 notas, repetidas duas vezes cada. Toque como frase, não como escala.|Three short 8-note phrases, each repeated twice. Play it as a phrase, not as a scale.|Tres frases cortas de 8 notas, repetidas dos veces cada una. Tócalo como frase, no como escala.
Pentatônica ligando posições 1 e 2|Pentatonic linking positions 1 and 2|Pentatónica uniendo posiciones 1 y 2
Sobe pela diagonal, saindo da posição 1 e chegando à posição 2. É assim que o solo anda pelo braço.|Climbs diagonally, leaving position 1 and arriving at position 2. This is how a solo travels along the neck.|Sube en diagonal, saliendo de la posición 1 y llegando a la posición 2. Así es como el solo recorre el mástil.
Mi dórico – 3 notas por corda (casa 7)|E dorian – 3 notes per string (fret 7)|Mi dórico – 3 notas por cuerda (traste 7)
Modo dórico: som menor com a 6ª maior (Dó#). Muito usado em rock, funk e fusion.|Dorian mode: minor sound with a major 6th (C#). Widely used in rock, funk and fusion.|Modo dórico: sonido menor con la 6ª mayor (Do#). Muy usado en rock, funk y fusión.
Lá menor harmônica – casa 5|A harmonic minor – fret 5|La menor armónica – traste 5
Menor com sétima maior (Sol#). Cuidado com o salto entre Fá e Sol#, que dá o som neoclássico.|Minor with a major seventh (G#). Watch the jump between F and G#, which gives the neoclassical sound.|Menor con séptima mayor (Sol#). Cuidado con el salto entre Fa y Sol#, que da el sonido neoclásico.
Slide 5-7-9 por corda|Slide 5-7-9 per string|Slide 5-7-9 por cuerda
Palhete só a primeira nota e deslize o dedo para as casas seguintes sem soltar a corda.|Pick only the first note and slide your finger to the next frets without lifting off the string.|Puntea solo la primera nota y desliza el dedo hacia los trastes siguientes sin soltar la cuerda.
Pentatônica em legato|Pentatonic in legato|Pentatónica en legato
Palhete só a primeira nota de cada corda; a segunda sai com martelinho ou puxada.|Pick only the first note on each string; the second comes from a hammer-on or pull-off.|Puntea solo la primera nota de cada cuerda; la segunda sale con hammer-on o pull-off.
Legato em 3 notas por corda|Legato with 3 notes per string|Legato con 3 notas por cuerda
Martelinho e puxada com três dedos em cada corda. Só a primeira nota de cada corda é palhetada.|Hammer-ons and pull-offs with three fingers on each string. Only the first note of each string is picked.|Hammer-on y pull-off con tres dedos en cada cuerda. Solo se puntea la primera nota de cada cuerda.
Legato cromático 1-2-3-4|Chromatic legato 1-2-3-4|Legato cromático 1-2-3-4
Os quatro dedos em casas vizinhas, só com martelinho e puxada. Cuide da força do dedo mínimo.|All four fingers on neighbouring frets, using only hammer-ons and pull-offs. Watch the strength of your pinky.|Los cuatro dedos en trastes vecinos, solo con hammer-on y pull-off. Cuida la fuerza del meñique.
Legato em sequências de 6 notas|Legato in 6-note sequences|Legato en secuencias de 6 notas
Três notas em cada corda, trocando de corda sem perder o ritmo. Palhete só a primeira de cada corda.|Three notes on each string, changing strings without losing the beat. Pick only the first note of each string.|Tres notas en cada cuerda, cambiando de cuerda sin perder el ritmo. Puntea solo la primera de cada cuerda.
Sweep de 3 cordas – Am|Sweep on 3 strings – Am|Sweep de 3 cuerdas – Am
Arpejo de Lá menor nas três cordas agudas. Um único movimento de palheta, sem bloquear a nota anterior.|A minor arpeggio on the three high strings. One continuous pick motion, without cutting the previous note.|Arpegio de La menor en las tres cuerdas agudas. Un único movimiento de púa, sin cortar la nota anterior.
Sweep de 4 cordas – Am|Sweep on 4 strings – Am|Sweep de 4 cuerdas – Am
Arpejo de Lá menor em quatro cordas. Cada nota soa limpa e sem se misturar com a seguinte.|A minor arpeggio on four strings. Each note sounds clean without blending into the next.|Arpegio de La menor en cuatro cuerdas. Cada nota suena limpia y sin mezclarse con la siguiente.
Sweep de 5 cordas – Am|Sweep on 5 strings – Am|Sweep de 5 cuerdas – Am
Arpejo de Lá menor em cinco cordas, na casa 5 a 7. Prepare o próximo dedo antes da palheta chegar.|A minor arpeggio on five strings, at frets 5 to 7. Prepare the next finger before the pick arrives.|Arpegio de La menor en cinco cuerdas, en los trastes 5 a 7. Prepara el siguiente dedo antes de que llegue la púa.
Arpejo C maior (6 cordas)|C major arpeggio (6 strings)|Arpegio de Do mayor (6 cuerdas)
O sweep de seis cordas em Dó maior. Compare o som maior com o arpejo de Lá menor.|The six-string sweep in C major. Compare the major sound with the A minor arpeggio.|El sweep de seis cuerdas en Do mayor. Compara el sonido mayor con el arpegio de La menor.
Palhetada só para baixo|Downstroke-only picking|Púa solo hacia abajo
Toque todas as notas com palhetadas para baixo, sem alternar. Cria um som firme e constante.|Play every note with a downstroke, without alternating. It builds a firm and steady sound.|Toca todas las notas con púa hacia abajo, sin alternar. Crea un sonido firme y constante.
Palhetada inside e outside|Inside and outside picking|Púa inside y outside
Alterne entre duas cordas vizinhas em padrões que fazem a palheta passar por dentro ou por fora.|Alternate between two neighbouring strings in patterns where the pick moves inside or outside.|Alterna entre dos cuerdas vecinas en patrones donde la púa pasa por dentro o por fuera.
Pedal point com corda solta|Pedal point with open string|Pedal point con cuerda al aire
A corda Lá solta serve de base e alterna com notas na corda Ré. Mantenha a palhetada alternada.|The open A string is the base and alternates with notes on the D string. Keep your picking alternate.|La cuerda La al aire sirve de base y alterna con notas en la cuerda Re. Mantén la púa alternada.
Arpejo Em · Am dedilhado|Fingerpicked Em · Am arpeggio|Arpegio Em · Am con los dedos
Dois acordes abertos, tocados nota a nota de baixo para cima e de volta. Deixe as notas soarem.|Two open chords played one note at a time, up and back down. Let the notes ring.|Dos acordes abiertos tocados nota a nota, hacia arriba y de vuelta. Deja que las notas suenen.
Arpejo G · Em · C · D dedilhado|Fingerpicked G · Em · C · D arpeggio|Arpegio G · Em · C · D con los dedos
A sequência mais comum do pop em quatro acordes abertos. Prepare o próximo acorde antes de trocar.|The most common pop sequence in four open chords. Prepare the next chord before changing.|La secuencia más común del pop en cuatro acordes abiertos. Prepara el siguiente acorde antes de cambiar.
Arpejo Am · Dm · E dedilhado|Fingerpicked Am · Dm · E arpeggio|Arpegio Am · Dm · E con los dedos
A progressão menor clássica (i, iv, V). Observe como o acorde E resolve para o Am.|The classic minor progression (i, iv, V). Notice how the E chord resolves back to Am.|La progresión menor clásica (i, iv, V). Observa cómo el acorde E resuelve en Am.
Power chords E5 · A5 · D5 (nota a nota)|Power chords E5 · A5 · D5 (note by note)|Power chords E5 · A5 · D5 (nota a nota)
Duas notas por acorde (fundamental e quinta). Base do rock: toque limpo, sem encostar nas outras cordas.|Two notes per chord (root and fifth). The base of rock: play cleanly without touching the other strings.|Dos notas por acorde (fundamental y quinta). La base del rock: toca limpio, sin rozar las otras cuerdas.
Arpejo F (pestana) · C|F (barre) · C arpeggio|Arpegio F (cejilla) · C
O primeiro acorde com pestana. Pressione com a lateral do indicador e deixe todas as notas soarem.|The first barre chord. Press with the side of your index finger and let every note ring.|El primer acorde con cejilla. Presiona con el lateral del índice y deja que todas las notas suenen.
Arpejo Bm (pestana) · G · D|Bm (barre) · G · D arpeggio|Arpegio Bm (cejilla) · G · D
Pestana na casa 2 com a forma de Lá menor. Depois volte para acordes abertos sem perder o tempo.|Barre at fret 2 with the A minor shape. Then return to open chords without losing the beat.|Cejilla en el traste 2 con la forma de La menor. Luego vuelve a acordes abiertos sin perder el tiempo.
C maior em duas formas (aberto e casa 3)|C major in two shapes (open and fret 3)|Do mayor en dos formas (abierto y traste 3)
O mesmo acorde de Dó maior, primeiro aberto e depois com a forma de Lá na casa 3. É a ideia do sistema CAGED.|The same C major chord, first open and then with the A shape at fret 3. This is the idea behind the CAGED system.|El mismo acorde de Do mayor, primero abierto y luego con la forma de La en el traste 3. Es la idea del sistema CAGED.
Rasgueado em semínimas ↓ ↓ ↓ ↓|Quarter-note strumming ↓ ↓ ↓ ↓|Rasgueo en negras ↓ ↓ ↓ ↓
Uma batida para baixo por tempo, em um único acorde. O primeiro passo antes de usar a mão para cima.|One downstroke per beat on a single chord. The first step before using the upstroke.|Un golpe hacia abajo por tiempo sobre un solo acorde. El primer paso antes de usar el golpe hacia arriba.
Palm mute em colcheias (power chord)|Palm mute in eighth notes (power chord)|Palm mute en corcheas (power chord)
Apoie a lateral da mão direita perto da ponte para abafar. Colcheias constantes, todas para baixo.|Rest the side of your picking hand near the bridge to mute. Steady eighth notes, all downstrokes.|Apoya el lateral de la mano derecha cerca del puente para apagar. Corcheas constantes, todas hacia abajo.
Síncopa pop (pausa no 2)|Pop syncopation (rest on 2)|Síncopa pop (pausa en el 2)
O tempo 2 fica em silêncio e a mão continua se movendo. Esse é o ritmo de muitas músicas pop.|Beat 2 stays silent while your hand keeps moving. This is the rhythm of many pop songs.|El tiempo 2 queda en silencio y la mano sigue moviéndose. Es el ritmo de muchas canciones pop.
Semicolcheias contínuas|Continuous sixteenth notes|Semicorcheas continuas
Quatro batidas por tempo, alternando baixo e cima. Mão relaxada e movimento pequeno.|Four strums per beat, alternating down and up. Relaxed hand and small motion.|Cuatro golpes por tiempo, alternando abajo y arriba. Mano relajada y movimiento pequeño.
Galope (colcheia + 2 semicolcheias)|Gallop (eighth + two sixteenths)|Galope (corchea + 2 semicorcheas)
Uma batida longa e duas curtas em cada tempo. O ritmo clássico do heavy metal.|One long strum and two short ones on every beat. The classic heavy metal rhythm.|Un golpe largo y dos cortos en cada tiempo. El ritmo clásico del heavy metal.
Pentatônica em terças|Pentatonic in thirds|Pentatónica en terceras
Saltos de uma nota sobre a escala, ótimo para frases.|Skipping a note over the scale, great for phrases.|Saltos de una nota sobre la escala, ideal para frases.
3 notas por corda – Lá menor|3 notes per string – A minor|3 notas por cuerda – La menor
A escala natural em 3 notas por corda, subindo e descendo.|The natural scale in 3 notes per string, up and down.|La escala natural en 3 notas por cuerda, subiendo y bajando.
3nps em grupos de 3|3nps in groups of 3|3nps en grupos de 3
Sequências de 3 notas deslizando pela escala.|Sequences of 3 notes sliding along the scale.|Secuencias de 3 notas deslizándose por la escala.
Hammer-on e pull-off 5-7-8|Hammer-on and pull-off 5-7-8|Hammer-on y pull-off 5-7-8
Só a primeira nota é palhetada; o resto vem dos dedos.|Only the first note is picked; the rest comes from the fingers.|Solo se puntea la primera nota; el resto sale de los dedos.
Alterne rápido entre duas casas só com martelinho e puxada.|Alternate quickly between two frets using only hammer-ons and pull-offs.|Alterna rápido entre dos trastes solo con hammer-on y pull-off.
Arpejo Am (6 cordas, subir e descer)|Am arpeggio (6 strings, up and down)|Arpegio Am (6 cuerdas, subir y bajar)
Deslize a palheta de forma contínua pelas cordas, uma nota por corda.|Glide the pick continuously across the strings, one note per string.|Desliza la púa de forma continua por las cuerdas, una nota por cuerda.
Arpejo Am repetido|Repeated Am arpeggio|Arpegio Am repetido
Duas voltas seguidas, com ênfase na limpeza.|Two rounds in a row, focusing on clean notes.|Dos vueltas seguidas, con énfasis en la limpieza.
Dois acordes, um padrão de dedilhado. Deixe as notas soarem.|Two chords, one fingerpicking pattern. Let the notes ring.|Dos acordes, un patrón de punteo. Deja que las notas suenen.
Rasgueado básico ↓ ↓↑ ↑↓↑|Basic strumming ↓ ↓↑ ↑↓↑|Rasgueo básico ↓ ↓↑ ↑↓↑
O padrão clássico do pop/folk.|The classic pop/folk pattern.|El patrón clásico del pop/folk.
Colcheias contínuas|Continuous eighth notes|Corcheas continuas
Mão constante pra baixo e pra cima.|Constant hand motion down and up.|Mano constante hacia abajo y hacia arriba.
Contratempo (reggae)|Offbeat (reggae)|Contratiempo (reggae)
Acentue o "e" de cada tempo.|Accent the "and" of each beat.|Acentúa el "y" de cada tiempo.
Funk 16 com abafado|Sixteenth-note funk with muting|Funk a 16 con apagado
Abafe com a mão esquerda nos "x" e mantenha a mão direita contínua.|Mute with the left hand on the "x" and keep the right hand going.|Apaga con la mano izquierda en las "x" y mantén la mano derecha continua.
Troca de acordes Em–Am|Chord change Em–Am|Cambio de acordes Em–Am
Troca de acordes Am–E|Chord change Am–E|Cambio de acordes Am–E
Os dois acordes têm a mesma forma, só que o E sobe uma corda. Leve os dedos 2 e 3 juntos.|The two chords share a shape, with E one string lower. Move fingers 2 and 3 together.|Los dos acordes comparten forma, con el E una cuerda más abajo. Lleva los dedos 2 y 3 juntos.
Troca de acordes G–Em|Chord change G–Em|Cambio de acordes G–Em
Dois acordes com dedos em comum: dois dedos quase não saem do lugar.|Two chords with shared fingers: two fingers barely leave their place.|Dos acordes con dedos en común: dos dedos casi no se mueven.
Troca de acordes D–G|Chord change D–G|Cambio de acordes D–G
Um par muito usado em Ré. Prepare o dedo 3 do G antes do tempo 1.|A very common pair in D. Get finger 3 for the G ready before beat 1.|Un par muy usado en Re. Prepara el dedo 3 del G antes del tiempo 1.
Troca de acordes A–D|Chord change A–D|Cambio de acordes A–D
Dois acordes de três dedos que ficam na mesma região do braço. Troque sem olhar a mão.|Two three-finger chords in the same area of the neck. Change without looking at your hand.|Dos acordes de tres dedos en la misma zona del mástil. Cambia sin mirar la mano.
Troca de acordes C–G|Chord change C–G|Cambio de acordes C–G
Troca de dois acordes grandes: o dedo 3 do C vai para a corda grave do G. Vá devagar.|A change between two big chords: finger 3 of C goes to the low string of G. Go slowly.|Un cambio entre dos acordes grandes: el dedo 3 del C va a la cuerda grave del G. Ve despacio.
Troca de acordes Em–D|Chord change Em–D|Cambio de acordes Em–D
Do Em para o D só os dedos mudam de corda; mantenha o punho relaxado.|From Em to D the fingers only change strings; keep your wrist relaxed.|Del Em al D los dedos solo cambian de cuerda; mantén la muñeca relajada.
Troca de acordes C–Am|Chord change C–Am|Cambio de acordes C–Am
Dois acordes que dividem dedos: o dedo 3 fica quase parado e só os outros se movem.|Two chords that share fingers: finger 3 barely moves and only the others change.|Dos acordes que comparten dedos: el dedo 3 casi no se mueve y solo cambian los otros.
Troca de acordes E–A|Chord change E–A|Cambio de acordes E–A
Dois acordes de rock com a mesma forma, uma corda abaixo. Leve os três dedos juntos.|Two rock chords with the same shape, one string apart. Move all three fingers together.|Dos acordes de rock con la misma forma, una cuerda más abajo. Lleva los tres dedos juntos.
Troca de acordes D–G–A|Chord change D–G–A|Cambio de acordes D–G–A
Os três acordes de muitas músicas folk e country em Ré. Mantenha o andamento firme.|The three chords of many folk and country songs in D. Keep the tempo steady.|Los tres acordes de muchas canciones folk y country en Re. Mantén el tempo firme.
Troca de acordes Em–C–D|Chord change Em–C–D|Cambio de acordes Em–C–D
Três acordes abertos com o Em como base. O dedo 2 do Em é guia para o C.|Three open chords with Em as the base. Finger 2 of Em guides you to C.|Tres acordes abiertos con el Em como base. El dedo 2 del Em te guía al C.
Troca de acordes C–Am–Dm–G|Chord change C–Am–Dm–G|Cambio de acordes C–Am–Dm–G
A progressão dos anos 50 em quatro acordes abertos. Pense no próximo acorde durante o compasso.|The 1950s progression in four open chords. Think of the next chord during the bar.|La progresión de los años 50 en cuatro acordes abiertos. Piensa en el próximo acorde durante el compás.
Troca com pestana Bm–A|Barre change Bm–A|Cambio con cejilla Bm–A
Bm com pestana na casa 2 e A aberto. Solte a pressão do indicador ao trocar.|Barre Bm on fret 2 and open A. Release index-finger pressure as you change.|Bm con cejilla en el traste 2 y A abierto. Suelta la presión del índice al cambiar.
Troca de acordes G–Em–C–D com rasgueado pop|Chord change G–Em–C–D with pop strumming|Cambio de acordes G–Em–C–D con rasgueo pop
A sequência pop com o padrão de pausa no tempo 2. Não pare a mão direita na troca.|The pop sequence with the rest-on-beat-2 pattern. Don't stop your right hand during the change.|La secuencia pop con el patrón de pausa en el tiempo 2. No pares la mano derecha en el cambio.
Troca de acordes D–A–Em–G com rasgueado pop|Chord change D–A–Em–G with pop strumming|Cambio de acordes D–A–Em–G con rasgueo pop
Outra progressão de pop e folk, agora em Ré. Troque antes do tempo 1.|Another pop and folk progression, now in D. Change before beat 1.|Otra progresión de pop y folk, ahora en Re. Cambia antes del tiempo 1.
Troca com pestana C · Am · F · G|Barre change C · Am · F · G|Cambio con cejilla C · Am · F · G
A progressão clássica (I, vi, IV, V) com F em pestana. O F é a troca mais difícil; prepare antes.|The classic progression (I, vi, IV, V) with a barre F. The F is the hardest change; prepare it early.|La progresión clásica (I, vi, IV, V) con F en cejilla. El F es el cambio más difícil; prepáralo antes.
Troca com pestana Dm · Bb · F · C|Barre change Dm · Bb · F · C|Cambio con cejilla Dm · Bb · F · C
Dois acordes com pestana seguidos (Bb e F) entre Dm e C. Mantenha o ritmo mesmo se a pestana falhar.|Two barre chords in a row (Bb and F) between Dm and C. Keep the rhythm even if the barre buzzes.|Dos acordes con cejilla seguidos (Bb y F) entre Dm y C. Mantén el ritmo aunque la cejilla falle.
Troca com pestana F#m · D · A · E|Barre change F#m · D · A · E|Cambio con cejilla F#m · D · A · E
F#m com pestana na casa 2 e três acordes abertos. Uma progressão comum de pop e rock.|Barre F#m on fret 2 and three open chords. A common pop and rock progression.|F#m con cejilla en el traste 2 y tres acordes abiertos. Una progresión común de pop y rock.
Troca com pestana Am–F|Barre change Am–F|Cambio con cejilla Am–F
Primeira troca com pestana: só dois acordes, uma passada por compasso. Prepare o indicador na casa 1 antes do tempo 1 e solte a pressão ao voltar para o Am.|First barre change: just two chords, one strum per bar. Get your index finger ready on fret 1 before beat 1 and release the pressure when going back to Am.|Primer cambio con cejilla: solo dos acordes, una pasada por compás. Prepara el índice en el traste 1 antes del tiempo 1 y suelta la presión al volver al Am.
Troca de acordes G–C|Chord change G–C|Cambio de acordes G–C
Uma passada por compasso entre dois acordes abertos. Prepare o próximo acorde antes do tempo 1.|One strum per bar between two open chords. Get the next chord ready before beat 1.|Una pasada por compás entre dos acordes abiertos. Prepara el próximo acorde antes del tiempo 1.
Troca de acordes D–A|Chord change D–A|Cambio de acordes D–A
Dois acordes de três dedos que ficam próximos. Troque sem olhar a mão, se puder.|Two three-finger chords that sit close together. Change without looking at your hand if you can.|Dos acordes de tres dedos que quedan cerca. Cambia sin mirar la mano, si puedes.
Troca de acordes G–D–Em–C|Chord change G–D–Em–C|Cambio de acordes G–D–Em–C
A sequência mais comum do pop, em quatro acordes abertos, uma passada por compasso.|The most common pop sequence, in four open chords, one strum per bar.|La secuencia más común del pop, en cuatro acordes abiertos, una pasada por compás.
Troca de acordes A–D–E|Chord change A–D–E|Cambio de acordes A–D–E
Os três acordes do rock e do blues em Lá. Mantenha o andamento mesmo que o acorde saia imperfeito.|The three chords of rock and blues in A. Keep the tempo even if a chord comes out imperfect.|Los tres acordes del rock y el blues en La. Mantén el tempo aunque el acorde salga imperfecto.
Troca de acordes Am–Dm–E|Chord change Am–Dm–E|Cambio de acordes Am–Dm–E
A progressão menor clássica (i, iv, V). O E resolve de volta no Am.|The classic minor progression (i, iv, V). The E resolves back to Am.|La progresión menor clásica (i, iv, V). El E resuelve de vuelta al Am.
Troca de acordes C–G–Am–Em com rasgueado pop|Chord change C–G–Am–Em with pop strumming|Cambio de acordes C–G–Am–Em con rasgueo pop
Quatro acordes abertos com o padrão pop (pausa no tempo 2). Troque sem parar a mão direita.|Four open chords with the pop pattern (rest on beat 2). Change chords without stopping your strumming hand.|Cuatro acordes abiertos con el patrón pop (pausa en el tiempo 2). Cambia sin parar la mano derecha.
Troca com pestana F · Am · Dm · C|Barre change F · Am · Dm · C|Cambio con cejilla F · Am · Dm · C
O F com pestana entre acordes abertos. Solte a pressão do indicador ao trocar e prepare o dedo antes do tempo 1.|The barre F among open chords. Release index-finger pressure as you change and prepare it before beat 1.|El F con cejilla entre acordes abiertos. Suelta la presión del índice al cambiar y prepáralo antes del tiempo 1.
Troca com pestana Bm · G · D · A|Barre change Bm · G · D · A|Cambio con cejilla Bm · G · D · A
Bm com pestana na casa 2 seguido de três acordes abertos. Uma progressão de muitas músicas.|Barre Bm on fret 2 followed by three open chords. A progression from many songs.|Bm con cejilla en el traste 2 seguido de tres acordes abiertos. Una progresión de muchas canciones.
Troca com pestana Gm · Cm · D|Barre change Gm · Cm · D|Cambio con cejilla Gm · Cm · D
Dois acordes menores com pestana (formas de Mi e Lá menores) e um aberto. Mantenha o ritmo na troca.|Two barre minor chords (Em and Am shapes) and one open chord. Keep the rhythm through the change.|Dos acordes menores con cejilla (formas de Mi y La menor) y uno abierto. Mantén el ritmo en el cambio.
Uma passada por compasso, só dois acordes. Troque de acorde antes do próximo tempo 1.|One strum per bar, just two chords. Change chord before the next beat 1.|Una pasada por compás, solo dos acordes. Cambia de acorde antes del próximo tiempo 1.
Troca de acordes Am–C–G–Em|Chord change Am–C–G–Em|Cambio de acordes Am–C–G–Em
Uma passada por compasso, agora com quatro acordes. Troque antes do próximo tempo 1.|One strum per bar, now with four chords. Change before the next beat 1.|Una pasada por compás, ahora con cuatro acordes. Cambia antes del próximo tiempo 1.
Palhetada alternada em corda solta|Alternate picking on an open string|Púa alterna en cuerda al aire
Repita a corda Si solta com palhetadas ↓↑ constantes. Só a mão da palheta trabalha: pulso relaxado, movimento pequeno.|Repeat the open B string with constant ↓↑ picks. Only the picking hand works: relaxed wrist, small movement.|Repite la cuerda Si al aire con púas ↓↑ constantes. Solo trabaja la mano de la púa: muñeca relajada, movimiento pequeño.
Spider Walk misto (1-3-2-4 + 4-2-3-1)|Mixed Spider Walk (1-3-2-4 + 4-2-3-1)|Spider Walk mixto (1-3-2-4 + 4-2-3-1)
Duas digitações alternadas na mesma passada, sem perder o tempo.|Two fingerings alternating in the same pass, without losing the beat.|Dos digitaciones alternadas en la misma pasada, sin perder el tiempo.
Economy em grupos de 4|Economy in groups of 4|Economy en grupos de 4
Sequências de 4 notas pela escala, varrendo a palheta nas trocas de corda.|Sequences of 4 notes along the scale, sweeping the pick on string changes.|Secuencias de 4 notas por la escala, barriendo la púa en los cambios de cuerda.
Dó|Do|Do
Dó#|Do#|Do#
Ré|Re|Re
Ré#|Re#|Re#
Mi|Mi|Mi
Fá|Fa|Fa
Fá#|Fa#|Fa#
Sol|Sol|Sol
Sol#|Sol#|Sol#
Lá|La|La
Lá#|La#|La#
Si|Ti|Si
Réb|Reb|Reb
Mib|Mib|Mib
Solb|Solb|Solb
Láb|Lab|Lab
Sib|Tib|Sib
Só os tempos|Beats only|Solo los tiempos
Colcheias (2 por tempo)|Eighth notes (2 per beat)|Corcheas (2 por tiempo)
Tercinas (3 por tempo)|Triplets (3 per beat)|Tresillos (3 por tiempo)
Semicolcheias (4 por tempo)|Sixteenth notes (4 per beat)|Semicorcheas (4 por tiempo)
Tempos por compasso|Beats per bar|Tiempos por compás
Subdivisão|Subdivision|Subdivisión
Volume:|Volume:|Volumen:
Acentuar o primeiro tempo do compasso|Accent the first beat of the bar|Acentuar el primer tiempo del compás
Treino de velocidade (acelera sozinho)|Speed trainer (speeds up by itself)|Entrenador de velocidad (acelera solo)
Subir|Raise by|Subir
BPM a cada|BPM every|BPM cada
compassos, até|bars, up to|compases, hasta
BPM|BPM|BPM
Tap tempo|Tap tempo|Tap tempo
▶ Iniciar|▶ Start|▶ Iniciar
Barra de espaço inicia/para. Toque em "Tap tempo" no ritmo que quiser para descobrir o BPM.|Space bar starts/stops. Tap "Tap tempo" at any rhythm you like to find the BPM.|La barra espaciadora inicia/para. Toca "Tap tempo" al ritmo que quieras para descubrir el BPM.
Notas da Guitarra|Guitar Notes|Notas de la Guitarra
Toque em uma nota para ouvir e ver todas as posições dela no braço.|Tap a note to hear it and see all its positions on the neck.|Toca una nota para oírla y ver todas sus posiciones en el mástil.
Todas|All|Todas
Mostrar|Show|Mostrar
Todas as notas|All notes|Todas las notas
Só naturais (sem #/b)|Naturals only (no #/b)|Solo naturales (sin #/b)
Casas|Frets|Trastes
Rótulo|Label|Etiqueta
Cordas soltas|Open strings|Cuerdas al aire
Da mais fina (1ª) para a mais grossa (6ª). Nomes em cifra e, ao lado, no seu estilo de nomes.|From the thinnest (1st) to the thickest (6th). Names in letters and, next to them, in your chosen naming style.|De la más fina (1ª) a la más gruesa (6ª). Nombres en cifrado y, al lado, en tu estilo de nombres.
Regras rápidas|Quick rules|Reglas rápidas
A casa 12 repete a nota da corda solta (uma oitava acima).|The 12th fret repeats the open-string note (one octave higher).|El traste 12 repite la nota de la cuerda al aire (una octava más arriba).
Entre notas naturais há 2 casas (1 tom), exceto entre|Between natural notes there are 2 frets (1 whole tone), except between|Entre notas naturales hay 2 trastes (1 tono), excepto entre
Mi–Fá|Mi–Fa|Mi–Fa
Si–Dó|Ti–Do|Si–Do
, que têm 1 casa (meio tom).|, which are 1 fret apart (a semitone).|, que están a 1 traste (un semitono).
A mesma nota aparece em várias cordas: use as chips acima para ver onde.|The same note appears on several strings: use the chips above to see where.|La misma nota aparece en varias cuerdas: usa los botones de arriba para ver dónde.
Buscador de Acordes|Chord Finder|Buscador de Acordes
Digite o nome (Am, F#m7, Bb, C7, G/B, Dsus4…) ou escolha a nota e o tipo.|Type the name (Am, F#m7, Bb, C7, G/B, Dsus4…) or pick the note and type.|Escribe el nombre (Am, F#m7, Bb, C7, G/B, Dsus4…) o elige la nota y el tipo.
Digite um acorde: Am7, C#dim, G/B…|Type a chord: Am7, C#dim, G/B…|Escribe un acorde: Am7, C#dim, G/B…
Não reconheci esse acorde. Exemplos: Am, F#m7, Bb, C7, G/B, Dsus4.|I didn't recognize that chord. Examples: Am, F#m7, Bb, C7, G/B, Dsus4.|No reconocí ese acorde. Ejemplos: Am, F#m7, Bb, C7, G/B, Dsus4.
Não encontrei uma digitação simples (até 4 dedos) para esse acorde com essa nota no baixo.|I couldn't find a simple fingering (up to 4 fingers) for this chord with that bass note.|No encontré una digitación sencilla (hasta 4 dedos) para este acorde con esa nota en el bajo.
▶ Ouvir acorde|▶ Hear chord|▶ Escuchar acorde
▶ Ouvir|▶ Hear|▶ Escuchar
Ouvir|Listen|Escuchar
Notas:|Notes:|Notas:
Fórmula:|Formula:|Fórmula:
Posição aberta|Open position|Posición abierta
Maior|Major|Mayor
Menor|Minor|Menor
Dominante com sétima|Dominant seventh|Dominante con séptima
Maior com sétima maior|Major seventh|Mayor con séptima mayor
Menor com sétima|Minor seventh|Menor con séptima
Menor com sétima maior|Minor-major seventh|Menor con séptima mayor
Maior com sexta|Major sixth|Mayor con sexta
Menor com sexta|Minor sixth|Menor con sexta
Suspenso 2|Suspended 2|Suspendido 2
Suspenso 4|Suspended 4|Suspendido 4
Sétima suspensa|Suspended seventh|Séptima suspendida
Maior com nona|Major with ninth|Mayor con novena
✗ Com erros|✗ With errors|✗ Con errores
Com erros|With errors|Con errores
Dominante com nona|Dominant ninth|Dominante con novena
Menor com nona|Minor ninth|Menor con novena
Diminuto|Diminished|Disminuido
Diminuto com sétima|Diminished seventh|Disminuido con séptima
Meio-diminuto|Half-diminished|Semidisminuido
Aumentado|Augmented|Aumentado
Power chord (quinta)|Power chord (fifth)|Power chord (quinta)
Conta|Account|Cuenta
Em breve|Coming soon|Próximamente
O login ainda não está ativado neste app. Enquanto isso, tudo funciona normalmente e seu progresso fica salvo neste aparelho.|Login is not enabled in this app yet. Meanwhile everything works as usual and your progress is saved on this device.|El inicio de sesión aún no está activado en esta app. Mientras tanto todo funciona con normalidad y tu progreso se guarda en este dispositivo.
Nova senha|New password|Nueva contraseña
Crie uma nova senha para a conta|Create a new password for the account|Crea una nueva contraseña para la cuenta
Repita a nova senha|Repeat the new password|Repite la nueva contraseña
Salvar nova senha|Save new password|Guardar nueva contraseña
Recuperar senha|Recover password|Recuperar contraseña
Criar conta|Create account|Crear cuenta
Entrar|Sign in|Iniciar sesión
Informe seu e-mail e enviaremos um link para criar uma nova senha.|Enter your email and we will send you a link to create a new password.|Indica tu correo y te enviaremos un enlace para crear una nueva contraseña.
Com uma conta, seu progresso (XP, estrelas, rotinas e histórico) acompanha você em qualquer aparelho. O app continua funcionando sem conta.|With an account, your progress (XP, stars, routines and history) follows you on any device. The app keeps working without an account.|Con una cuenta, tu progreso (XP, estrellas, rutinas e historial) te acompaña en cualquier dispositivo. La app sigue funcionando sin cuenta.
Nome|Name|Nombre
E-mail|Email|Correo electrónico
Senha|Password|Contraseña
Mínimo de 6 caracteres.|At least 6 characters.|Mínimo 6 caracteres.
Enviar link|Send link|Enviar enlace
Já tem conta?|Already have an account?|¿Ya tienes cuenta?
Esqueci a senha|Forgot my password|Olvidé mi contraseña
Novo por aqui?|New here?|¿Nuevo por aquí?
Voltar|Back|Volver
Mostrar senha|Show password|Mostrar contraseña
Perfil|Profile|Perfil
treinos|workouts|entrenamientos
Sincronizar agora|Sync now|Sincronizar ahora
Editar perfil|Edit profile|Editar perfil
Avatar|Avatar|Avatar
Salvar perfil|Save profile|Guardar perfil
Alterar senha|Change password|Cambiar contraseña
Sair da conta|Sign out|Cerrar sesión
Seus dados continuam neste aparelho e na nuvem.|Your data stays on this device and in the cloud.|Tus datos siguen en este dispositivo y en la nube.
Perfil salvo|Profile saved|Perfil guardado
Senha alterada|Password changed|Contraseña cambiada
Você saiu da conta|You signed out|Cerraste sesión
Progresso sincronizado|Progress synced|Progreso sincronizado
Sem conexão|No connection|Sin conexión
Sincronizando…|Syncing…|Sincronizando…
Sem conexão: seu progresso fica salvo no aparelho e sobe quando voltar.|No connection: your progress is saved on the device and uploads when you are back online.|Sin conexión: tu progreso queda guardado en el dispositivo y se sube al volver.
Sem conexão. Tente de novo.|No connection. Try again.|Sin conexión. Inténtalo de nuevo.
E-mail ou senha incorretos.|Wrong email or password.|Correo o contraseña incorrectos.
Este e-mail já tem conta. Use "Entrar".|This email already has an account. Use "Sign in".|Este correo ya tiene cuenta. Usa "Iniciar sesión".
Confirme seu e-mail: enviamos um link para a sua caixa de entrada.|Confirm your email: we sent a link to your inbox.|Confirma tu correo: enviamos un enlace a tu bandeja de entrada.
A senha precisa ter pelo menos 6 caracteres.|The password must have at least 6 characters.|La contraseña debe tener al menos 6 caracteres.
Muitas tentativas. Aguarde um minuto e tente de novo.|Too many attempts. Wait a minute and try again.|Demasiados intentos. Espera un minuto e inténtalo de nuevo.
E-mail inválido.|Invalid email.|Correo no válido.
A nova senha precisa ser diferente da atual.|The new password must be different from the current one.|La nueva contraseña debe ser distinta de la actual.
Novas contas estão desativadas no momento.|New accounts are disabled at the moment.|Las cuentas nuevas están desactivadas por ahora.
As senhas não são iguais.|The passwords do not match.|Las contraseñas no coinciden.
Pronto! Se este e-mail tiver conta, você receberá um link para criar uma nova senha.|Done! If this email has an account, you will receive a link to create a new password.|¡Listo! Si este correo tiene cuenta, recibirás un enlace para crear una nueva contraseña.
Conta criada! Enviamos um link de confirmação para o seu e-mail. Confirme e depois use "Entrar".|Account created! We sent a confirmation link to your email. Confirm it and then use "Sign in".|¡Cuenta creada! Enviamos un enlace de confirmación a tu correo. Confírmalo y luego usa "Iniciar sesión".
Lembrete de treino|Practice reminder|Recordatorio de práctica
Lembrar de treinar todo dia|Remind me to practice every day|Recordarme practicar todos los días
Horário|Time|Hora
O lembrete só avisa se você ainda não treinou no dia. A notificação aparece quando o app está aberto ou em segundo plano; com o app fechado, o aviso aparece na tela inicial na próxima vez que você abrir.|The reminder only alerts you if you have not practiced that day. The notification appears while the app is open or in the background; with the app closed, the alert shows on the home screen the next time you open it.|El recordatorio solo avisa si aún no practicaste ese día. La notificación aparece con la app abierta o en segundo plano; con la app cerrada, el aviso aparece en la pantalla de inicio la próxima vez que la abras.
Hora de treinar!|Time to practice!|¡Hora de practicar!
Treinar agora|Practice now|Practicar ahora
Hora de treinar 🎸|Time to practice 🎸|Hora de practicar 🎸
Sua missão do dia está esperando. Leva poucos minutos.|Your daily mission is waiting. It only takes a few minutes.|Tu misión del día te espera. Lleva pocos minutos.
Este navegador não suporta notificações. O aviso aparece na tela inicial do app.|This browser does not support notifications. The alert shows on the app home screen.|Este navegador no admite notificaciones. El aviso aparece en la pantalla de inicio de la app.
Notificações bloqueadas: libere nas permissões do site. Enquanto isso, o aviso aparece na tela inicial.|Notifications blocked: allow them in the site permissions. Meanwhile the alert shows on the home screen.|Notificaciones bloqueadas: permítelas en los permisos del sitio. Mientras tanto el aviso aparece en la pantalla de inicio.
Trecho|Section|Tramo
até|to|hasta
Tudo|All|Todo
Início do trecho|Section start|Inicio del tramo
Fim do trecho|Section end|Fin del tramo
Metrônomo|Metronome|Metrónomo
Clique durante o exercício|Click during the exercise|Clic durante el ejercicio
Sempre ligado|Always on|Siempre activado
Só na contagem inicial|Only during the count-in|Solo en la cuenta inicial
Mudo (só visual)|Muted (visual only)|Silenciado (solo visual)
Volume do clique:|Click volume:|Volumen del clic:
Acentuar o tempo 1 de cada compasso|Accent beat 1 of every bar|Acentuar el tiempo 1 de cada compás
Escolha início e fim para repetir só uma parte difícil do exercício.|Choose a start and an end to repeat just a hard part of the exercise.|Elige inicio y fin para repetir solo una parte difícil del ejercicio.
Treinando só o trecho|Practicing only section|Practicando solo el tramo
em loop. Não conta para o BPM limpo nem para as estrelas.|on loop. It does not count toward clean BPM or stars.|en bucle. No cuenta para el BPM limpio ni para las estrellas.
Correção: a tela inicial podia ficar em branco ao abrir o app|Fix: the home screen could be blank when opening the app|Corrección: la pantalla de inicio podía quedar en blanco al abrir la app
Opções do exercício|Exercise options|Opciones del ejercicio
Nível|Level|Nivel
Diminuir 5 BPM|Decrease 5 BPM|Disminuir 5 BPM
Diminuir 1 BPM|Decrease 1 BPM|Disminuir 1 BPM
Aumentar 1 BPM|Increase 1 BPM|Aumentar 1 BPM
Aumentar 5 BPM|Increase 5 BPM|Aumentar 5 BPM
Buscar exercício|Search exercise|Buscar ejercicio
A corda da nota da vez vibra no braço dos exercícios de notas|The string of the current note vibrates on the fretboard in note exercises|La cuerda de la nota actual vibra en el mástil de los ejercicios de notas
Nova versão disponível|New version available|Nueva versión disponible
Atualize para ver as novidades.|Update to see what's new.|Actualiza para ver las novedades.
Atualizar|Update|Actualizar
Depois|Later|Después
Termine ou pare o exercício para atualizar|Finish or stop the exercise to update|Termina o detén el ejercicio para actualizar
Aviso de versão nova com botão de atualização|Notice for new versions with an update button|Aviso de versión nueva con botón de actualización
Vibração da corda 30% mais suave|String vibration 30% gentler|Vibración de la cuerda un 30% más suave
Vibração da corda pela metade|String vibration halved|Vibración de la cuerda a la mitad
Reconhecimento do microfone mais estável (análise fora da thread principal)|More stable microphone recognition (analysis off the main thread)|Reconocimiento del micrófono más estable (análisis fuera del hilo principal)
Calibrar o microfone|Calibrate the microphone|Calibrar el micrófono
Leva 6 segundos. Fique em silêncio e sem fones. Só pedimos de novo se o aparelho mudar.|Takes 6 seconds. Stay quiet and without headphones. We only ask again if your device changes.|Dura 6 segundos. Quédate en silencio y sin auriculares. Solo lo pedimos de nuevo si cambia el dispositivo.
Calibrar|Calibrate|Calibrar
Aviso para calibrar o microfone (guardado; só repete se o aparelho mudar)|Prompt to calibrate the microphone (saved; repeats only if your device changes)|Aviso para calibrar el micrófono (se guarda; solo se repite si cambia el dispositivo)
Correção: o microfone não ligava em alguns iPhones (InvalidStateError)|Fix: the microphone would not turn on on some iPhones (InvalidStateError)|Corrección: el micrófono no se encendía en algunos iPhone (InvalidStateError)
Calibração mostra o motivo real quando o microfone falha|Calibration shows the real reason when the microphone fails|La calibración muestra el motivo real cuando falla el micrófono
Versão para computador: Hoje e exercício em painel de duas colunas e atalhos de teclado (↑↓ BPM, M microfone, D demo)|Desktop version: Today and exercise screens as a two-column panel, with keyboard shortcuts (↑↓ BPM, M mic, D demo)|Versión de escritorio: Hoy y ejercicio en panel de dos columnas y atajos de teclado (↑↓ BPM, M micrófono, D demo)
Versão para computador: Treinar, Biblioteca, Progresso, Metrônomo, Notas e Acordes aproveitam a tela larga|Desktop version: Train, Library, Progress, Metronome, Notes and Chords make use of wide screens|Versión de escritorio: Entrenar, Biblioteca, Progreso, Metrónomo, Notas y Acordes aprovechan la pantalla ancha
Versão para computador: Ajustes em duas colunas e Afinador maior|Desktop version: Settings in two columns and a larger Tuner|Versión de escritorio: Ajustes en dos columnas y Afinador más grande
Barra de reprodução dos acordes mais compacta: BPM junto dos controles e botão de tempos identificado|More compact chord playback bar: BPM next to the controls and a labeled beats button|Barra de reproducción de acordes más compacta: BPM junto a los controles y botón de tiempos con etiqueta
Acordes: a sequência de prática aceita até 12 acordes no computador e 9 no celular|Chords: the practice sequence accepts up to 12 chords on desktop and 9 on mobile|Acordes: la secuencia de práctica admite hasta 12 acordes en escritorio y 9 en móvil
Treinar no computador: ao escolher um nível a tela não rola mais sozinha|Train on desktop: choosing a level no longer scrolls the page|Entrenar en escritorio: al elegir un nivel la pantalla ya no se desplaza sola
Sequência de acordes|Chord sequence|Secuencia de acordes
Escreva vários acordes e veja as posições mais próximas entre si|Write several chords and see the shapes closest to each other|Escribe varios acordes y mira las posiciones más cercanas entre sí
Ligue para escrever até 6 acordes|Turn on to type up to 6 chords|Actívalo para escribir hasta 6 acordes
Digite de 1 a 6 acordes: Am F C G…|Type 1 to 6 chords: Am F C G…|Escribe de 1 a 6 acordes: Am F C G…
Não reconheci:|I did not recognize:|No reconocí:
Máximo de 6 acordes: usei os 6 primeiros.|Maximum of 6 chords: I used the first 6.|Máximo de 6 acordes: usé los 6 primeros.
Escreva de 1 a 6 acordes separados por espaço, por exemplo: Am F C G. Eu mostro as posições mais próximas entre si, abertas ou com pestana, para a troca ficar mais fácil.|Write 1 to 6 chords separated by spaces, for example: Am F C G. I show the shapes closest to each other, open or barre, so the changes are easier.|Escribe de 1 a 6 acordes separados por espacio, por ejemplo: Am F C G. Muestro las posiciones más cercanas entre sí, abiertas o con cejilla, para que el cambio sea más fácil.
ponto de partida|starting point|punto de partida
mesma região|same area|misma zona
mão sobe|hand moves up|la mano sube
mão desce|hand moves down|la mano baja
casa|fret|traste
casas|frets|trastes
dedo fica no lugar|finger stays put|dedo se queda en su sitio
dedos ficam no lugar|fingers stay put|dedos se quedan en su sitio
Posições escolhidas para a mão andar o mínimo possível entre os acordes.|Shapes chosen so your hand moves as little as possible between chords.|Posiciones elegidas para que la mano se mueva lo mínimo entre los acordes.
Movimento da mão:|Hand movement:|Movimiento de la mano:
sem otimizar:|without optimizing:|sin optimizar:
Ouvir sequência|Play sequence|Escuchar secuencia
Tudo para a prática|All to practice|Todo a la práctica
pestana|barre|cejilla
aberto|open|abierto
Tocando a sequência…|Playing the sequence…|Reproduciendo la secuencia…
A sequência está cheia|The sequence is full|La secuencia está llena
Acordes: escreva uma sequência de 1 a 6 acordes e veja as posições mais próximas entre si|Chords: type a sequence of 1 to 6 chords and see the shapes closest to each other|Acordes: escribe una secuencia de 1 a 6 acordes y mira las posiciones más cercanas entre sí
Modo sequência ligado|Sequence mode on|Modo secuencia activado
Acordes: ao digitar vários acordes no buscador, o modo sequência liga sozinho|Chords: typing several chords in the finder turns sequence mode on by itself|Acordes: al escribir varios acordes en el buscador, el modo secuencia se activa solo
Tipo do acorde|Chord type|Tipo de acorde
Toque numa nota para adicionar o acorde ao fim da sequência|Tap a note to add the chord to the end of the sequence|Toca una nota para añadir el acorde al final de la secuencia
Remover último|Remove last|Quitar el último
Limpar|Clear|Borrar
A sequência já tem 6 acordes|The sequence already has 6 chords|La secuencia ya tiene 6 acordes
Acordes: na sequência, escolha o tipo (inclusive suspensos) e toque na nota (com # ou bemol) para montar a lista|Chords: in the sequence, pick the type (including suspended) and tap the note (sharp or flat) to build the list|Acordes: en la secuencia, elige el tipo (incluidos suspendidos) y toca la nota (con # o bemol) para armar la lista
Acordes: a dica do botão de sequência some quando ele está ligado|Chords: the sequence button hint is hidden while it is on|Acordes: la indicación del botón de secuencia se oculta cuando está activado
Automático|Automatic|Automático
Corda por corda|String by string|Cuerda por cuerda
As 6 cordas estão afinadas ✓|All 6 strings are in tune ✓|Las 6 cuerdas están afinadas ✓
Ativar microfone|Enable microphone|Activar micrófono
Parar|Stop|Parar
Recomeçar|Start over|Reiniciar
Escuta pausada enquanto o tom toca|Listening is paused while the tone plays|La escucha está en pausa mientras suena el tono
Afinação|Tuning|Afinación
Padrão (E A D G B E)|Standard (E A D G B E)|Estándar (E A D G B E)
Meio tom abaixo (Eb Ab Db Gb Bb Eb)|Half step down (Eb Ab Db Gb Bb Eb)|Medio tono abajo (Eb Ab Db Gb Bb Eb)
Um tom abaixo (D G C F A D)|Whole step down (D G C F A D)|Un tono abajo (D G C F A D)
Calibração do Lá|A4 calibration|Calibración del La
Voltar para 440 Hz|Back to 440 Hz|Volver a 440 Hz
Tom de referência|Reference tone|Tono de referencia
Tom contínuo (toque de novo na nota para parar)|Continuous tone (tap the note again to stop)|Tono continuo (toca la nota otra vez para parar)
Sinal sonoro quando a corda afinar|Sound signal when a string is in tune|Señal sonora cuando la cuerda quede afinada
Toque a corda selecionada|Play the selected string|Toca la cuerda seleccionada
✓ afinado|✓ in tune|✓ afinado
alto demais: afrouxe|too high: loosen|demasiado alta: afloja
baixo demais: aperte|too low: tighten|demasiado baja: aprieta
1ª|1st|1ª
2ª|2nd|2ª
3ª|3rd|3ª
4ª|4th|4ª
5ª|5th|5ª
6ª|6th|6ª
Afinador: corda por corda com ✓ nas 6, afinações alternativas, calibração do Lá, tom contínuo e sinal de afinado|Tuner: string by string with a ✓ on all 6, alternate tunings, A4 calibration, continuous tone and in tune signal|Afinador: cuerda por cuerda con ✓ en las 6, afinaciones alternativas, calibración del La, tono continuo y señal de afinado
Notas: no computador, os nomes das cordas ficam mais perto da pestana|Notes: on desktop, the string names sit closer to the nut|Notas: en el ordenador, los nombres de las cuerdas quedan más cerca de la cejuela
iPhone: nova barra de abas no estilo do iOS, flutuante e translúcida|iPhone: new iOS style tab bar, floating and translucent|iPhone: nueva barra de pestañas al estilo iOS, flotante y translúcida
Nova abertura animada: a palheta toca e o logo vibra como cordas|New animated opening: the pick strums and the logo vibrates like strings|Nueva apertura animada: la púa rasguea y el logo vibra como cuerdas
Toque em Compartilhar no Safari (em alguns iPhones, primeiro em •••)|Tap Share in Safari (on some iPhones, tap ••• first)|Toca Compartir en Safari (en algunos iPhone, primero en •••)
Escolha Adicionar à Tela de Início|Choose Add to Home Screen|Elige Añadir a pantalla de inicio
Toque em Adicionar|Tap Add|Toca Añadir
O app instalado pode começar sem o progresso salvo no navegador.|The installed app may start without the progress saved in the browser.|La app instalada puede empezar sin el progreso guardado en el navegador.
Instale o SuperPick na tela de início|Install SuperPick on your Home Screen|Instala SuperPick en tu pantalla de inicio
Abre em tela cheia, com ícone próprio, e funciona sem internet.|Opens full screen, with its own icon, and works offline.|Se abre a pantalla completa, con su propio icono, y funciona sin internet.
Entendi|Got it|Entendido
Sem conexão: o app continua como está. Atualize quando a internet voltar.|No connection: the app stays as it is. Update when you are back online.|Sin conexión: la app sigue como está. Actualiza cuando vuelva internet.
App instalável (ícone no iPhone e guia de instalação), uso sem internet mais seguro e abertura mais longa|Installable app (iPhone icon and install guide), safer offline use and a longer opening animation|App instalable (icono en iPhone y guía de instalación), uso sin internet más seguro y animación de apertura más larga
Seu plano está pronto|Your plan is ready|Tu plan está listo
Montado com as suas respostas, não é genérico.|Built from your answers, not generic.|Armado con tus respuestas, no genérico.
Objetivo|Goal|Objetivo
Primeiro exercício|First exercise|Primer ejercicio
Sua rota|Your path|Tu ruta
Desbloquear meu plano|Unlock my plan|Desbloquear mi plan
Teste grátis por|Free trial for|Prueba gratis por
Hoje nada é cobrado.|Nothing is charged today.|Hoy no se cobra nada.
Todos os exercícios, sem limite por dia|All exercises, no daily limit|Todos los ejercicios, sin límite diario
Beginner, Intermediate e Advanced|Beginner, Intermediate and Advanced|Beginner, Intermediate y Advanced
Mão esquerda, mão direita e repertório, com 3 níveis cada|Left hand, right hand and repertoire, 3 levels each|Mano izquierda, mano derecha y repertorio, con 3 niveles cada una
Afinador, metrônomo, acordes e escalas|Tuner, metronome, chords and scales|Afinador, metrónomo, acordes y escalas
Acesso completo|Full access|Acceso completo
Dia|Day|Día
Aviso antes de cobrar|Reminder before charging|Aviso antes de cobrar
Começa o plano escolhido|Your chosen plan starts|Empieza el plan elegido
Economize 41%|Save 41%|Ahorras 41%
Anual|Yearly|Anual
Mensal|Monthly|Mensual
5,83 € por mês|5.83 € per month|5,83 € al mes
depois do teste|after the trial|después de la prueba
por ano|per year|al año
por mês|per month|al mes
Começar teste|Start trial|Empezar prueba
Teste começou|Trial started|La prueba empezó
Seu acesso terminou|Your access has ended|Tu acceso terminó
Seu progresso continua guardado.|Your progress is still saved.|Tu progreso sigue guardado.
Sessões de treino|Practice sessions|Sesiones de práctica
Tempo total|Total time|Tiempo total
Dias seguidos|Days in a row|Días seguidos
Reativar meu plano|Reactivate my plan|Reactivar mi plan
Ver meu progresso|See my progress|Ver mi progreso
Qual é a sua idade?|How old are you?|¿Qué edad tienes?
Menos de 18 anos|Under 18|Menos de 18 años
18 a 24 anos|18 to 24|18 a 24 años
25 a 34 anos|25 to 34|25 a 34 años
35 a 44 anos|35 to 44|35 a 44 años
45 a 54 anos|45 to 54|45 a 54 años
55 anos ou mais|55 or older|55 años o más
Qual é o seu objetivo principal com a guitarra?|What is your main goal with the guitar?|¿Cuál es tu objetivo principal con la guitarra?
Tocar por prazer|Play for fun|Tocar por placer
Compor as minhas músicas|Write my own music|Componer mis canciones
Tocar em uma banda|Play in a band|Tocar en una banda
Tocar profissionalmente|Play professionally|Tocar profesionalmente
Outro|Something else|Otro
Você já sentiu que travou na guitarra?|Have you ever felt stuck on guitar?|¿Alguna vez sentiste que te estancaste con la guitarra?
Sim, várias vezes|Yes, many times|Sí, muchas veces
Às vezes|Sometimes|A veces
Ainda não|Not yet|Todavía no
Você sabe se está praticando as coisas certas, na ordem certa?|Do you know if you are practicing the right things, in the right order?|¿Sabes si estás practicando lo correcto, en el orden correcto?
Não tenho certeza|I am not sure|No estoy seguro
Mais ou menos|Sort of|Más o menos
Sim, tenho um plano|Yes, I have a plan|Sí, tengo un plan
Quais destes hábitos são seus?|Which of these habits are yours?|¿Cuáles de estos hábitos son tuyos?
Pratico sem metrônomo|I practice without a metronome|Practico sin metrónomo
Não me gravo nem me escuto|I never record or listen back to myself|No me grabo ni me escucho
Pulo o básico para tocar músicas|I skip the basics to play songs|Me salto lo básico para tocar canciones
Repito sempre as mesmas coisas|I always repeat the same things|Repito siempre lo mismo
Não sei o que praticar hoje|I do not know what to practice today|No sé qué practicar hoy
Quais estilos você quer tocar?|Which styles do you want to play?|¿Qué estilos quieres tocar?
Folk e acústico|Folk and acoustic|Folk y acústico
Funk|Funk|Funk
Rock|Rock|Rock
Blues|Blues|Blues
Metal|Metal|Metal
Pop|Pop|Pop
Jazz|Jazz|Jazz
Country|Country|Country
O que mais atrapalha o seu som hoje?|What gets in the way of your sound most today?|¿Qué más estorba tu sonido hoy?
Acordes com pestana|Barre chords|Acordes con cejilla
Tensão na mão ou no pulso|Tension in the hand or wrist|Tensión en la mano o la muñeca
Cordas abafadas ou com ruído|Muted or noisy strings|Cuerdas apagadas o con ruido
Dedos lentos|Slow fingers|Dedos lentos
Bends e vibrato|Bends and vibrato|Bends y vibrato
Troca de acordes lenta|Slow chord changes|Cambios de acorde lentos
Quantos dias por semana você pode praticar?|How many days a week can you practice?|¿Cuántos días a la semana puedes practicar?
1 ou 2 dias|1 or 2 days|1 o 2 días
3 ou 4 dias|3 or 4 days|3 o 4 días
5 ou 6 dias|5 or 6 days|5 o 6 días
Todos os dias|Every day|Todos los días
Quanto tempo por dia?|How much time per day?|¿Cuánto tiempo al día?
10 minutos|10 minutes|10 minutos
20 minutos|20 minutes|20 minutos
30 minutos|30 minutes|30 minutos
45 minutos ou mais|45 minutes or more|45 minutos o más
Quando você perde a constância?|When do you lose consistency?|¿Cuándo pierdes la constancia?
Quando não sei o que treinar|When I do not know what to practice|Cuando no sé qué entrenar
Quando não vejo progresso|When I do not see progress|Cuando no veo progreso
Quando falta tempo|When I run out of time|Cuando me falta tiempo
Eu mantenho a rotina|I keep my routine|Mantengo mi rutina
Escolha até 3|Choose up to 3|Elige hasta 3
Pode marcar mais de um|You can pick more than one|Puedes marcar más de uno
A forma mais eficaz de praticar guitarra todos os dias|The most effective way to practice guitar every day|La forma más eficaz de practicar guitarra todos los días
O SuperPick escuta você tocar, ajusta a velocidade e mostra onde você melhora.|SuperPick listens to you play, adjusts the speed and shows where you improve.|SuperPick te escucha tocar, ajusta la velocidad y te muestra dónde mejoras.
Começar|Start|Empezar
Continuar|Continue|Continuar
Praticar sem direção dá resultados aleatórios|Practicing without direction gives random results|Practicar sin dirección da resultados aleatorios
Quem toca de tudo um pouco, sem ordem, costuma ficar parado no mesmo ponto. Com um plano, cada minuto leva ao próximo passo.|People who play a bit of everything, in no order, tend to stay stuck at the same point. With a plan, every minute leads to the next step.|Quien toca de todo un poco, sin orden, suele quedarse en el mismo punto. Con un plan, cada minuto lleva al siguiente paso.
Com um plano, cada sessão tem um motivo|With a plan, every session has a purpose|Con un plan, cada sesión tiene un motivo
O SuperPick escolhe o próximo exercício, escuta a sua execução e só recomenda o nível seguinte quando você domina o atual.|SuperPick picks the next exercise, listens to your playing and only recommends the next level when you have mastered the current one.|SuperPick elige el próximo ejercicio, escucha tu ejecución y solo recomienda el siguiente nivel cuando dominas el actual.
Como o SuperPick ajuda você|How SuperPick helps you|Cómo te ayuda SuperPick
Escuta você tocar|Listens to you play|Te escucha tocar
Detecta as notas pelo microfone e mostra onde você errou.|Detects the notes through the microphone and shows where you slipped.|Detecta las notas con el micrófono y te muestra dónde fallaste.
Ajusta a velocidade|Adjusts the speed|Ajusta la velocidad
No modo de velocidade, o andamento sobe conforme você acerta.|In speed mode, the tempo goes up as you get it right.|En el modo velocidad, el tempo sube a medida que aciertas.
Mostra o seu progresso|Shows your progress|Muestra tu progreso
Níveis, sequência de dias e missões do dia.|Levels, day streak and daily missions.|Niveles, racha de días y misiones del día.
Feito por um professor de guitarra do curso YOU ROCK|Made by a guitar teacher from the YOU ROCK course|Hecho por un profesor de guitarra del curso YOU ROCK
Treino solto ou treino guiado|Loose practice or guided practice|Práctica suelta o práctica guiada
Sem plano|No plan|Sin plan
Com o SuperPick|With SuperPick|Con SuperPick
Exercícios aleatórios|Random exercises|Ejercicios aleatorios
Sem saber se melhorou|Never knowing if you improved|Sin saber si mejoraste
Parar no primeiro obstáculo|Stopping at the first obstacle|Parar en el primer obstáculo
Exercícios na ordem certa|Exercises in the right order|Ejercicios en el orden correcto
Feedback a cada tentativa|Feedback on every attempt|Feedback en cada intento
Próximo passo sempre claro|The next step is always clear|El siguiente paso siempre está claro
Vamos montar o seu plano|Let us build your plan|Vamos a armar tu plan
Com base nas suas respostas.|Based on your answers.|Según tus respuestas.
Estilos|Styles|Estilos
Dias por semana|Days per week|Días por semana
Minutos por dia|Minutes per day|Minutos por día
Meta semanal|Weekly goal|Meta semanal
Montar meu plano|Build my plan|Armar mi plan
Analisando as suas respostas|Analyzing your answers|Analizando tus respuestas
Seu nível|Your level|Tu nivel
Pontos fortes e pontos a reforçar|Strengths and areas to improve|Puntos fuertes y puntos a reforzar
Primeiros exercícios|First exercises|Primeros ejercicios
Ver meu plano|See my plan|Ver mi plan
Sair da prévia|Leave preview|Salir de la vista previa
Voltar|Back|Volver
`;
const DICT = {};
D_RAW.trim().split('\n').forEach(l => { const p = l.split('|'); if (p.length >= 3) { const k = p[0]; DICT[k] = [k, p[p.length - 2], p[p.length - 1]]; } });

// trechos (aplicados em textos dinâmicos, do mais longo ao mais curto)
const F_RAW = `
Este nível é mais avançado que o seu momento. Recomendo dominar antes|This level is more advanced than where you are now. I recommend mastering first|Este nivel es más avanzado que tu momento actual. Recomiendo dominar antes
(hoje:|(today:|(hoy:
Você pode treinar mesmo assim.|You can still practice it.|Aun así puedes practicarlo.
notas por clique (colcheias)|notes per click (eighth notes)|notas por clic (corcheas)
nota por clique|note per click|nota por clic
notas por clique|notes per click|notas por clic
divisões por|divisions per|divisiones por
começar em|start at|empezar en
não iniciado|not started|sin empezar
precisão|accuracy|precisión
clique|click|clic
exerc.|ex.|ej.
Mecânica|Mechanics|Mecánica
Palhetada|Picking|Púa
Ritmo|Rhythm|Ritmo
Você dominou|You mastered|Has dominado
Adicionado a|Added to|Añadido a
Latência:|Latency:|Latencia:
Falhou:|Failed:|Falló:
permissão negada (libere o microfone no navegador).|permission denied (allow the microphone in the browser).|permiso denegado (permite el micrófono en el navegador).
nenhum microfone encontrado.|no microphone found.|no se encontró ningún micrófono.
use localhost ou HTTPS.|use localhost or HTTPS.|usa localhost o HTTPS.
exercícios dominados. Faltam|exercises mastered. Still needed:|ejercicios dominados. Faltan
para liberar o próximo nível.|to unlock the next level.|para desbloquear el siguiente nivel.
% do nível|% of level|% del nivel
recomendado depois|recommended later|recomendado después
dominados|mastered|dominados
Sequência de|Streak of|Racha de
dias seguidos. Consistência vale mais que sessões longas e raras.|days in a row. Consistency beats long, rare sessions.|días seguidos. La constancia vale más que sesiones largas y raras.
Ponto fraco:|Weak spot:|Punto débil:
% de precisão). Vou priorizar isso no treino do dia.|% accuracy). I'll prioritize this in today's workout.|% de precisión). Lo priorizaré en el entrenamiento del día.
% de precisão)|% accuracy)|% de precisión)
Pouca prática em:|Little practice in:|Poca práctica en:
. Um treino equilibrado evita lacunas.|. A balanced workout avoids gaps.|. Un entrenamiento equilibrado evita lagunas.
Platô em|Plateau in|Meseta en
": sem evolução há 3 sessões em|": no progress for 3 sessions at|": sin progreso en 3 sesiones en
BPM. Tente baixar 10%, mudar a subdivisão ou treinar em blocos de 30 s.|BPM. Try lowering by 10%, changing the subdivision or practicing in 30 s blocks.|BPM. Prueba a bajar un 10 %, cambiar la subdivisión o practicar en bloques de 30 s.
Evolução em|Progress in|Progreso en
BPM limpos desde a primeira sessão.|clean BPM since the first session.|BPM limpios desde la primera sesión.
Meta semanal:|Weekly goal:|Meta semanal:
Não treinado há|Not practiced for|Sin practicar desde hace
Revisão espaçada: dominado, sem treino há|Spaced review: mastered, not practiced for|Repaso espaciado: dominado, sin practicar desde hace
dia(s)|day(s)|día(s)
Autoavaliação: libera ao fim de cada passada|Self-rating: unlocks at the end of each pass|Autoevaluación: se habilita al final de cada pasada
notas ≈|notes ≈|notas ≈
% – voltando para|% – going back to|% – volviendo a
% limpo ×|% clean ×|% limpio ×
Salvo:|Saved:|Guardado:
% de precisão|% accuracy|% de precisión
BPM limpos|clean BPM|BPM limpios
Exercício dominado|Exercise mastered|Ejercicio dominado
liberado!|unlocked!|desbloqueado!
Começar treino|Start workout|Empezar entrenamiento
Sessão guiada|Guided session|Sesión guiada
exercícios|exercises|ejercicios
Sugerido:|Suggested:|Sugerido:
seu melhor limpo:|your best clean:|tu mejor limpio:
Notas por clique:|Notes per click:|Notas por clic:
(padrão do nível)|(level default)|(predeterminado del nivel)
Treino de|Workout of|Entrenamiento del
Siga a trilha em ordem. Um nível é recomendado como concluído quando você domina|Follow the path in order. A level is recommended as complete when you master|Sigue la ruta en orden. Se recomienda dar un nivel por completado cuando dominas
% dos exercícios (BPM limpo ≥|% of the exercises (clean BPM ≥|% de los ejercicios (BPM limpio ≥
% da meta).|% of the target).|% de la meta).
precisão ≥|accuracy ≥|precisión ≥
passadas limpas para subir|clean passes to level up|pasadas limpias para subir
↑ passo de|↑ step of|↑ paso de
você está aqui|you are here|estás aquí
Nível|Level|Nivel
tempo|beat|tiempo
tempos|beats|tiempos
min por dia|min a day|min al día
Casa|Fret|Traste
pestana|barre|cejilla
baixo em|bass on|bajo en
dedos|fingers|dedos
dedo|finger|dedo
`;
const FRAG = F_RAW.trim().split('\n').map(l => { const p = l.split('|'); return [p[0], p[1], p[2]]; }).sort((a, b) => b[0].length - a[0].length);

const RULES = [
  [/^Trinados (.+)$/, 'Trills $1', 'Trinos $1'],
  [/^Sequência: (\d+) de (\d+)$/, 'Sequence: $1 of $2', 'Secuencia: $1 de $2'],
  [/^meta (\d+) BPM$/, 'target $1 BPM', 'meta $1 BPM'],  [/^Arpejo Am \| C dedilhado$/, 'Fingerpicked Am | C arpeggio', 'Arpegio Am | C con los dedos'],
  [/^Meta semanal: (\d+) de (\d+) min \((\d+)%\)\.$/, 'Weekly goal: $1 of $2 min ($3%).', 'Meta semanal: $1 de $2 min ($3 %).'],
  [/^Você dominou (\d+\/\d+) do nível (\w+)\. Pronto para avançar para o nível (\w+)\.$/, 'You mastered $1 of $2. Ready to move on to $3.', 'Has dominado $1 de $2. Listo para avanzar a $3.'],
  [/^Nível (\w+): (\d+\/\d+) exercícios dominados\. Faltam (\d+) para liberar o próximo nível\.$/, '$1: $2 exercises mastered. $3 more to unlock the next level.', '$1: $2 ejercicios dominados. Faltan $3 para desbloquear el siguiente nivel.'],
  [/^Nível (\w+): (\d+\/\d+) exercícios dominados\.$/, '$1: $2 exercises mastered.', '$1: $2 ejercicios dominados.'],
  [/^(\d+) exercícios$/, '$1 exercises', '$1 ejercicios'],
  [/^Pergunta (\d+) de (\d+)$/, 'Question $1 of $2', 'Pregunta $1 de $2'],
  [/^Pontuação: (\d+) de (\d+)\. Você pode mudar o nível quando quiser em Ajustes\.$/, 'Score: $1 of $2. You can change your level whenever you want in Settings.', 'Puntuación: $1 de $2. Puedes cambiar el nivel cuando quieras en Ajustes.'],
  [/^1 tempo \((.+)\)$/, '1 beat ($1)', '1 tiempo ($1)'],
  [/^(\d+) tempos \((.+)\)$/, '$1 beats ($2)', '$1 tiempos ($2)'],
  [/^0 a (\d+)$/, '0 to $1', '0 a $1'],
  [/^✓ Sincronizado às (.+)$/, '✓ Synced at $1', '✓ Sincronizado a las $1'],
  [/^Bem-vindo, (.+)!$/, 'Welcome, $1!', '¡Bienvenido, $1!'],
  [/^Não foi possível concluir: (.+)$/, 'Could not complete: $1', 'No se pudo completar: $1'],
  [/^Você ainda não treinou hoje\. Seu lembrete era às (.+)\.$/, 'You have not practiced yet today. Your reminder was set for $1.', 'Aún no practicaste hoy. Tu recordatorio era a las $1.'],
];
const DEF_FOCUS = null;

function trCore(c) {
  if (LI === 0) return c;
  const d = DICT[c]; if (d) return d[LI];
  for (const r of RULES) { if (r[0].test(c)) return c.replace(r[0], r[LI]); }
  // "A · B · C": traduz cada parte
  if (c.includes(' · ')) { const o = c.split(' · ').map(trCore).join(' · '); if (o !== c) return o; }
  // prefixo de número/emoji/símbolo: "1. ", "🏆 ", "✗ "
  const pm = /^((?:\d+\.\s)|[^A-Za-zÀ-ú0-9"]+)(.+)$/s.exec(c);
  if (pm && pm[1].trim()) { const o = trCore(pm[2]); if (o !== pm[2]) return pm[1] + o; }
  // "Nome (detalhe)"
  const sm = /^(.+?) \(([^()]*)\)$/.exec(c);
  if (sm && DICT[sm[1]] && DICT[sm[1]][LI] !== sm[1]) return DICT[sm[1]][LI] + ' (' + trCore(sm[2]) + ')';
  let o = c, hit = false;
  for (const f of FRAG) { if (o.includes(f[0])) { o = o.split(f[0]).join(f[LI]); hit = true; } }
  o = o.replace(/"([^"]+)"/g, (m, x) => { const t = trCore(x); if (t !== x) hit = true; return '"' + t + '"'; });
  if (!hit) return c;
  return o.replace(/\s+/g, ' ');
}
function tr(s) {
  if (LI === 0 || s == null) return s;
  s = String(s); const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); if (!m[2]) return s;
  return m[1] + trCore(m[2]) + m[3];
}

// ---- DOM ----
const DONE = new WeakMap();
const ATTRS = ['placeholder', 'title', 'aria-label'];
function trNode(n) {
  if (n.nodeType === 3) { if (DONE.get(n) === n.data || (n.parentElement && n.parentElement.closest('[translate="no"]'))) return; const t = tr(n.data); if (t !== n.data) n.data = t; DONE.set(n, n.data); return; }
  if (n.nodeType !== 1) return;
  if (n.tagName === 'SCRIPT' || n.tagName === 'STYLE' || n.closest('[translate="no"]')) return;
  for (const a of ATTRS) { if (n.hasAttribute(a)) { const v = n.getAttribute(a), t = tr(v); if (t !== v) n.setAttribute(a, t); } }
  for (const c of n.childNodes) trNode(c);
}
function trAll() { trNode(document.body); document.title = tr(document.title); }

if (LI !== 0) {
  document.documentElement.lang = LANG;
  const mo = new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') trNode(m.target); else m.addedNodes.forEach(trNode); } });
  const start = () => { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); trAll(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  const _p = window.prompt.bind(window), _c = window.confirm.bind(window), _a = window.alert.bind(window);
  window.prompt = (m, d) => _p(tr(m), d); window.confirm = m => _c(tr(m)); window.alert = m => _a(tr(m));
}
document.addEventListener('DOMContentLoaded', () => { const s = document.getElementById('langSel'); if (s) s.value = LANG; });
if (document.readyState !== 'loading') { const s = document.getElementById('langSel'); if (s) s.value = LANG; }
function setLang(l) { try { localStorage.setItem('fretforge.lang', l); } catch (e) {} location.reload(); }
document.addEventListener('change', e => { if (e.target && e.target.id === 'langSel') setLang(e.target.value); });
