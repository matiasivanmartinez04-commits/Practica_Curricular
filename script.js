/* ============================================
   PRÁCTICA CURRICULAR — script.js
   Interactividad: acordeones, flashcards,
   preguntas abiertas y quiz con puntaje
   ============================================ */

/* ---------- Barra de progreso de scroll ---------- */
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progreso = (window.scrollY / total) * 100;
  document.getElementById('progress-bar').style.width = progreso + '%';
});

/* ---------- Acordeones (teoría) ---------- */
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    const abierto = btn.classList.contains('open');
    if (abierto) {
      body.style.maxHeight = null;
      btn.classList.remove('open');
    } else {
      body.style.maxHeight = body.scrollHeight + 'px';
      btn.classList.add('open');
    }
  });
});

/* ---------- Preguntas de coloquio (toggle) ---------- */
document.querySelectorAll('.pregunta .q').forEach(q => {
  q.addEventListener('click', () => {
    const a = q.nextElementSibling;
    if (a.style.maxHeight) {
      a.style.maxHeight = null;
    } else {
      a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});

/* ============================================
   FLASHCARDS
   ============================================ */
const flashcards = [
  { frente: '⚖️ DUBET<br>¿Las 2 concepciones de justicia social?', atras: '1) Igualdad de <strong>posiciones/lugares</strong> (resultado: que no queden tan separados). 2) Igualdad de <strong>oportunidades</strong> (al empezar, meritocracia, acepta diferencias al final). Ambas buscan reducir la tensión entre igualdad e inequidades, pero se enfrentan.' },
  { frente: '💔 SEGATO<br>¿Qué son las pedagogías de la crueldad?', atras: 'Actos y prácticas que <strong>enseñan, habitúan y programan a transmutar lo vivo en cosas</strong>: lo vuelven mensurable, vendible y desechable. Se aprenden de la vida cotidiana y la crueldad se reproduce sola: quien la aprende, la ejerce.' },
  { frente: '💔 SEGATO<br>¿Las 4 contra-pedagogías?', atras: '1) Contra-pedagogía del <strong>patriarcado</strong> (primera lección de jerarquía). 2) <strong>Politicidad en clave femenina</strong> (arraigo, proceso, cuidado de la vida). 3) Hablar de la <strong>victimización de los hombres</strong> (violencia intra-género). 4) Proyecto histórico de los <strong>vínculos</strong> vs. proyecto de las <strong>cosas</strong>.' },
  { frente: '🏫 CONNELL<br>¿Los 3 principios de justicia curricular?', atras: '1) <strong>Intereses de los menos favorecidos</strong> (currículum contrahegemónico). 2) <strong>Participación y escolarización común</strong> (mismo currículum para todos, cooperativo). 3) <strong>Producción histórica de la igualdad</strong> (la igualdad se hace día a día, combinando ambos).' },
  { frente: '🌸 MAFFÍA<br>¿Qué son las dicotomías?', atras: 'Pares opuestos que se presentan como <strong>exhaustivos</strong> (no hay nada por fuera) y <strong>excluyentes</strong> (uno o el otro). Están <strong>sexualizadas y jerarquizadas</strong>: lo masculino (objetivo, racional, público) vale más que lo femenino (subjetivo, emocional, privado).' },
  { frente: '🌸 MAFFÍA<br>¿Los 3 principios del feminismo?', atras: '1) <strong>Descriptivo:</strong> las mujeres están sistemáticamente peor (70% de personas pobres son mujeres). 2) <strong>Prescriptivo:</strong> eso es injusto y debe cambiar. 3) <strong>Práctico:</strong> comprometerse a cambiarlo, cada quien en lo que pueda. Varones y mujeres pueden ser feministas.' },
  { frente: '✊ GENTILI<br>¿Qué es educar contra la humillación?', atras: 'Recuperar la <strong>dignidad negada</strong> por la injusticia y la exclusión (historia de Doña Felicidad, que firmó su nombre por primera vez). La educación no es para competir en el mercado: es lo que nos <strong>iguala, une y humaniza</strong>.' },
  { frente: '🌍 MIGNOLO<br>¿Qué es el desprendimiento?', atras: 'El <strong>activo abandono</strong> de las formas de conocer que nos sujetan según las ficciones de la modernidad. Es <strong>aprender a desaprender para reaprender de otra manera</strong>, reorientando la vida hacia el con-vivir y sanando heridas coloniales, patriarcales y racistas.' },
  { frente: '🌍 MIGNOLO<br>¿Los 4 niveles de la matriz colonial de poder?', atras: '1) Control de la <strong>economía</strong>. 2) Control de la <strong>autoridad</strong>. 3) Control del <strong>género y la sexualidad</strong>. 4) Control del <strong>conocimiento y la subjetividad</strong>. Actúan conectados e invisibilizados: no se puede transformar uno sin abordar los demás.' },
  { frente: '🧠 JURJO TORRES<br>¿Qué es el currículum oculto?', atras: 'Es <strong>implícito</strong>: moldea nuestra personalidad, nos vuelve previsibles y enseña lo que sí y lo que no hay que hacer. Es un <strong>paraguas que recubre al currículum real</strong> (prescrito + cultura pedagógica + materiales).' },
  { frente: '🧠 JURJO TORRES<br>¿Los 3 momentos de Gramsci y las 3 cuestiones de la ideología hegemónica?', atras: '<strong>Gramsci:</strong> momento económico → político/económico → la población toma como propias las ideas dominantes. <strong>Las 3 cuestiones:</strong> negar la realidad social, responsabilizar a personas particulares y naturalizar ("siempre fue así").' },
  { frente: '🗣️ BUTLER<br>¿Los 3 actos de habla de Austin?', atras: '<strong>Constatativos</strong> ("llueve": algo que pasa), <strong>descriptivos</strong> ("la computadora es nueva": cómo son las cosas) y <strong>performativos</strong> ("los declaro marido y mujer": el lenguaje <strong>crea realidad</strong>). El género se construye performativamente, por repetición de actos y normas.' },
  { frente: '📚 DA SILVA<br>¿Currículo como territorio colonizado?', atras: 'El currículo transmite el <strong>conocimiento oficial</strong> de los grupos dominantes: no es neutral. <strong>Descolonizarlo</strong> = cuestionar saberes dominantes e incorporar voces excluidas (materiales desde grupos subordinados, revisar fechas conmemorativas, abordar racismo y machismo).' },
  { frente: '🏛️ LEYES<br>¿26.150, 27.610 y 26.485?', atras: '<strong>26.150:</strong> ESI (5 dimensiones). <strong>27.610:</strong> IVE, sancionada en 2020, de orden público (obligatoria en todo el país), paradigma de derechos humanos y salud pública. <strong>26.485:</strong> prevenir, sancionar y erradicar la violencia contra las mujeres (2009).' },
  { frente: '📊 ESI<br>¿Los 5 ejes?', atras: '1) Valorar la <strong>afectividad</strong>. 2) <strong>Ejercer nuestros derechos</strong>. 3) <strong>Cuidar el cuerpo y la salud</strong>. 4) <strong>Respetar la diversidad</strong>. 5) <strong>Garantizar la equidad de género</strong>.' },
  { frente: '🎓 TU TRABAJO<br>¿Desde qué puerta y qué ejes de la ESI?', atras: 'Desde la <strong>puerta número dos</strong> (enseñanza de la ESI: desarrollo curricular y vida institucional). Se relacionan con <strong>los 5 ejes</strong>. Contenidos: Ley 27.610 (IVE) e intersexualidad, con past simple y past continuous en 5.º año.' },
];

const flashGrid = document.getElementById('flash-grid');
flashcards.forEach(fc => {
  const card = document.createElement('div');
  card.className = 'flashcard';
  card.innerHTML = `
    <div class="flash-inner">
      <div class="flash-face flash-front">${fc.frente}<span class="hint-flip">👆 tocá para girar</span></div>
      <div class="flash-face flash-back">${fc.atras}</div>
    </div>`;
  card.addEventListener('click', () => card.classList.toggle('flipped'));
  flashGrid.appendChild(card);
});

/* ============================================
   PREGUNTAS ABIERTAS
   ============================================ */
const abiertas = [
  {
    enunciado: '🎤 Si el tribunal te pregunta: "¿Por qué eligieron la intersexualidad y la IVE para 5.º año?"',
    respuesta: 'Porque son contenidos de ESI vinculados con el marco legal vigente (Ley 27.610) y con realidades que las instituciones intentan ocultar o normalizar (las cirugías sobre cuerpos intersex). Además se integran naturalmente con el currículum prescripto de inglés: lectura (Eje 2) y producción escrita (Eje 4) usando past simple y past continuous. Y trabajan la empatía: entender y trabajar desde otras perspectivas y situaciones de vida.'
  },
  {
    enunciado: '🎤 "¿Qué es una pedagogía? ¿Todas las pedagogías son escolares?"',
    respuesta: 'No. Para Segato, las pedagogías de la crueldad son lo que aprendemos de la vida misma y de lo que vemos todos los días: nos habitúan a ver personas como cosas. La escuela es solo una de las instancias donde se aprende; la familia, los medios y la calle también "enseñan". Por eso existen contra-pedagogías: formas de actuar y pensar que recuperan la sensibilidad, la empatía y los vínculos.'
  },
  {
    enunciado: '🎤 "Explicá con un ejemplo cómo el currículum oculto aparece en la escuela."',
    respuesta: 'Ejemplo del resumen: en los actos escolares de fechas patrias, a las mujeres se les asigna el rol de damas antiguas o vendedoras de empanadas y a los varones el de próceres o vendedores de velas (con una perspectiva racista en ambos casos). Nadie lo "enseña" explícitamente: es implícito, moldea la personalidad y nos vuelve previsibles, reforzando roles de género.'
  },
  {
    enunciado: '🎤 "¿Cómo relacionarías la matriz colonial de Mignolo con tu actividad sobre intersexualidad?"',
    respuesta: 'La matriz colonial incluye el control del género y la sexualidad: la invención del concepto mismo de "mujer" como categoría uniforme y la imposición de la heterosexualidad como norma única. La medicina patriarcal que opera sobre cuerpos intersex (como la vaginoplastia infantil de Mauro Cabral) es un ejemplo de ese control: se intenta "corregir" los cuerpos para que encajen en la dicotomía y en la norma. Concientizar sobre la intersexualidad ayuda a desprenderse de esas ficciones modernas.'
  },
  {
    enunciado: '🎤 "Si una ministra dice que el fracaso escolar \'siempre estuvo y va a seguir estando\', ¿qué mecanismo de la ideología hegemónica se pone en juego?"',
    respuesta: 'La <strong>naturalización</strong>, el tercer momento de las 3 cuestiones que establecen las ideologías hegemónicas: primero se niega la realidad social, luego se responsabiliza a personas particulares (alumnos, docentes) y finalmente se naturaliza ("siempre fue así", "no se puede modificar"). Es el mismo mecanismo de la frase "Pobres hubo siempre, y lamentablemente va a seguir habiendo", que además estigmatiza a las personas de bajos recursos.'
  },
  {
    enunciado: '🎤 "¿Qué diferencia hay entre los actos constatativos y los performativos? ¿Por qué importa esto para el género?"',
    respuesta: 'Los constatativos describen algo que ya está pasando ("llueve"); los performativos crean realidad al enunciar ("los declaro marido y mujer"). Butler (retomando a Austin) muestra que el lenguaje siempre construye realidad: el discurso produce los objetos que nombra. Por eso ser varón o ser mujer no es una esencia natural, sino algo construido performativamente mediante la repetición de actos, gestos, discursos y normas sociales.'
  },
];

const abiertasLista = document.getElementById('abiertas-lista');
abiertas.forEach(item => {
  const div = document.createElement('div');
  div.className = 'abierta';
  div.innerHTML = `
    <div class="enunciado">${item.enunciado}</div>
    <button class="btn-revelar">💡 Ver respuesta modelo</button>
    <div class="respuesta"><div class="r-inner">${item.respuesta}</div></div>`;
  div.querySelector('.btn-revelar').addEventListener('click', e => {
    const resp = div.querySelector('.respuesta');
    if (resp.style.maxHeight) {
      resp.style.maxHeight = null;
      e.target.textContent = '💡 Ver respuesta modelo';
    } else {
      resp.style.maxHeight = resp.scrollHeight + 'px';
      e.target.textContent = '🙈 Ocultar respuesta';
    }
  });
  abiertasLista.appendChild(div);
});

/* ============================================
   MULTIPLE CHOICE
   Opciones mezcladas en cada intento.
   La respuesta correcta viaja por todas las
   posiciones (índices fuente distintos) y el
   shuffle del runtime evita patrones fijos.
   ============================================ */
const preguntasMCQ = [
  { correcta: 2, feedback: 'La meritocracia acepta las diferencias finales: el problema serían las discriminaciones, no la brecha entre posiciones.', opciones: [
    'Busca reducir la brecha de condiciones de vida entre las distintas posiciones sociales',
    'Es la concepción minoritaria en la actualidad',
    'Acepta las diferencias al final si el punto de partida es igual para todos',
    'Fue propuesta por Connell para el currículum escolar'
  ]},
  { correcta: 1, feedback: 'Según Segato, la crueldad se reproduce sola: quien la aprende, la ejerce, y perdemos la empatía.', opciones: [
    'Que la vida sea predecible, medible y rentable',
    'Que nos acostumbremos a la crueldad y dejemos de reaccionar ante ella',
    'Que la escuela enseñe contenidos violentos con libros',
    'Que las personas no puedan elegir su trabajo'
  ]},
  { correcta: 3, feedback: 'Connell propone: intereses de los menos favorecidos, participación y escolarización común, y producción histórica de la igualdad.', opciones: [
    'Mérito, esfuerzo y compensación',
    'Igualdad de resultados, meritocracia y competencia',
    'Libertad, igualdad y fraternidad',
    'Intereses de los menos favorecidos, escolarización común y producción histórica de la igualdad'
  ]},
  { correcta: 0, feedback: 'Maffía: las dicotomías son exhaustivas (no hay nada por fuera), excluyentes (uno o el otro), sexualizadas y jerarquizadas.', opciones: [
    'Pares opuestos presentados como exhaustivos y excluyentes, y jerarquizados',
    'Divisiones naturales que describen la biología de los sexos',
    'Pares equivalentes que valoran igual lo masculino y lo femenino',
    'Ideas que solo aparecen en el ámbito jurídico y científico'
  ]},
  { correcta: 2, feedback: 'El 70% de las personas pobres son mujeres: la pobreza y el género no se pueden separar; las políticas "neutras" discriminan.', opciones: [
    'Que las mujeres deben esforzarse más para superar la pobreza',
    'Que la pobreza no tiene relación con el género',
    'Que en todas las sociedades las mujeres están sistemáticamente peor, y las políticas "neutras" discriminan',
    'Que solo las mujeres pueden ser feministas'
  ]},
  { correcta: 1, feedback: 'Doña Felicidad (75 años) firmó su propio nombre por primera vez: educar contra la humillación es recuperar la dignidad negada por la exclusión.', opciones: [
    'Un método para enseñar a leer más rápido a las personas adultas',
    'La historia de Doña Felicidad, que al escribir su nombre recuperó su dignidad',
    'Una campaña del gobierno brasileño para combatir el desempleo',
    'Una crítica al analfabetismo en el nordeste argentino'
  ]},
  { correcta: 3, feedback: 'Los 4 niveles de la matriz colonial de Mignolo son: economía, autoridad, género/sexualidad, y conocimiento/subjetividad.', opciones: [
    'Economía, educación, religión y familia',
    'Trabajo, cultura, política y ciencia',
    'Escuela, iglesia, Estado y mercado',
    'Economía, autoridad, género y sexualidad, y conocimiento y subjetividad'
  ]},
  { correcta: 0, feedback: 'Gramsci: momento económico → momento político/económico → la población toma como propias las ideas dominantes.', opciones: [
    'Momento económico, momento político/económico y la población toma como propias las ideas dominantes',
    'Negación, responsabilización y naturalización',
    'Constatativo, descriptivo y performativo',
    'Descriptivo, prescriptivo y práctico'
  ]},
  { correcta: 2, feedback: 'Austin distinguió constatativos ("llueve"), descriptivos ("la computadora es nueva") y performativos ("los declaro marido y mujer").', opciones: [
    '"La computadora es nueva"',
    '"Llueve"',
    '"Los declaro marido y mujer"',
    '"La escuela está abierta"'
  ]},
  { correcta: 1, feedback: 'Para Butler el género se construye mediante la repetición de actos, gestos y discursos; las normas sociales preceden a los individuos.', opciones: [
    'Que cada persona elige libremente representar cualquier papel',
    'Que el género se construye mediante la repetición de actos, gestos, discursos y normas',
    'Que el género es una esencia natural que nace fija en cada persona',
    'Que el género solo se aprende en la escuela'
  ]},
  { correcta: 3, feedback: 'Da Silva (retomando a Apple y Marx) entiende el currículo como un territorio de lucha por el poder y los significados.', opciones: [
    'Un espacio neutro donde se transmite conocimiento científico objetivo',
    'Un programa oficial sin relación con el poder',
    'Una lista de contenidos que no afecta a las identidades',
    'Un territorio de lucha por el poder y los significados, que puede invisibilizar a los grupos subordinados'
  ]},
  { correcta: 2, feedback: 'Las actividades se desarrollan desde la puerta número dos: la enseñanza de la ESI (desarrollo curricular, vida institucional y episodios que irrumpen en la escuela).', opciones: [
    'La puerta uno',
    'La puerta tres',
    'La puerta número dos',
    'La puerta cuatro'
  ]},
  { correcta: 0, feedback: 'Para la IVE eligieron la politicidad en clave femenina; para la intersexualidad, la tercera contra-pedagogía (hablar del dolor).', opciones: [
    'La politicidad en clave femenina',
    'La contra-pedagogía del patriarcado',
    'El proyecto histórico de las cosas',
    'La contra-pedagogía de la tecnocracia'
  ]},
  { correcta: 1, feedback: 'Las actividades permiten ver que las personas intersex no se encasillan en uno de los dos grupos dicotómicos: la división no es natural.', opciones: [
    'Que las personas intersex deben elegir un sexo para encajar en la dicotomía',
    'Que las personas intersex no se encasillan en uno u otro grupo dicotómico',
    'Que las dicotomías solo afectan al ámbito médico',
    'Que la intersexualidad confirma la división binaria de los sexos'
  ]},
  { correcta: 2, feedback: 'La Ley 26.485 se sancionó el 11 de marzo de 2009: previene, sanciona y erradica la violencia contra las mujeres.', opciones: [
    'La Ley de ESI, sancionada en 2006',
    'La Ley 27.610 de IVE, sancionada en 2020',
    'La Ley de violencia contra las mujeres, sancionada en 2009',
    'La Ley de intersexualidad, sancionada en 2021'
  ]},
  { correcta: 1, feedback: 'Los 5 ejes: valorar la afectividad, ejercer nuestros derechos, cuidar el cuerpo y la salud, respetar la diversidad y garantizar la equidad de género.', opciones: [
    'Biología, química, física, historia y geografía',
    'Afectividad, derechos, cuerpo y salud, diversidad y equidad de género',
    'Lectura, escritura, oralidad, escucha y vocabulario',
    'Familia, escuela, comunidad, cultura y Estado'
  ]},
];

/* --- Construcción del quiz con mezcla --- */
const quizLista = document.getElementById('quiz-lista');
const scoreEl = document.getElementById('quiz-score');
let score = 0, respondidas = 0;

function construirQuiz() {
  quizLista.innerHTML = '';
  score = 0; respondidas = 0;
  scoreEl.textContent = `0 / ${preguntasMCQ.length}`;

  preguntasMCQ.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'mcq';

    // Mezclar opciones manteniendo el índice correcto
    const indice = p.opciones.map((_, idx) => idx);
    for (let j = indice.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [indice[j], indice[k]] = [indice[k], indice[j]];
    }
    const opcionesMezcladas = indice.map(idx => p.opciones[idx]);
    const posCorrecta = indice.indexOf(p.correcta);
    const letras = ['A', 'B', 'C', 'D'];

    div.innerHTML = `
      <div class="pregunta-mcq"><span>${letras[0] ? '❓' : ''} ${i + 1}.</span><span>${preguntasEnunciados[i]}</span></div>
      <div class="opciones">
        ${opcionesMezcladas.map((op, j) => `
          <button class="opcion" data-pos="${j}"><span class="letra">${letras[j]})</span><span>${op}</span></button>
        `).join('')}
      </div>
      <div class="feedback"></div>`;

    div.querySelectorAll('.opcion').forEach(btn => {
      btn.addEventListener('click', () => {
        if (div.dataset.done) return;
        div.dataset.done = '1';
        respondidas++;
        const pos = parseInt(btn.dataset.pos);
        const fb = div.querySelector('.feedback');
        div.querySelectorAll('.opcion').forEach(o => o.classList.add('disabled'));
        if (pos === posCorrecta) {
          btn.classList.add('correcta');
          fb.classList.add('ok');
          fb.innerHTML = `✅ ¡Correcto! ${p.feedback}`;
          score++;
        } else {
          btn.classList.add('incorrecta');
          div.querySelectorAll('.opcion')[posCorrecta].classList.add('correcta');
          fb.classList.add('mal');
          fb.innerHTML = `❌ La correcta era la ${letras[posCorrecta]}. ${p.feedback}`;
        }
        scoreEl.textContent = `${score} / ${respondidas < preguntasMCQ.length ? preguntasMCQ.length : respondidas}`;
        if (respondidas === preguntasMCQ.length) {
          scoreEl.textContent = `${score} / ${preguntasMCQ.length}`;
          if (score === preguntasMCQ.length) {
            fb.insertAdjacentHTML('afterend', '<div class="feedback ok">🏆 ¡Puntaje perfecto! Estás lista para el coloquio 🎉</div>');
          }
        }
      });
    });

    quizLista.appendChild(div);
  });
}

/* Enunciados del quiz (mismas posiciones que preguntasMCQ) */
const preguntasEnunciados = [
  '¿Qué caracteriza a la igualdad de oportunidades según Dubet?',
  'Según Segato, ¿cuál es una de las consecuencias de la normalización de la crueldad?',
  '¿Cuáles son los tres principios de la justicia curricular según Connell?',
  'Según Maffía, ¿qué son las dicotomías?',
  '¿Cuál es el principio descriptivo del feminismo según Maffía?',
  '¿De dónde nace "educar contra la humillación" de Gentili?',
  '¿Cuáles son los cuatro niveles de la matriz colonial de poder según Mignolo?',
  'Según Gramsci (en Jurjo Torres), ¿cuáles son los 3 momentos en que se naturaliza una idea?',
  '¿Cuál de las siguientes frases es un acto de habla performativo?',
  '¿Qué sostiene Butler sobre el género?',
  'Según Da Silva, ¿cómo entiende el currículo?',
  '¿Desde qué "puerta" de la ESI se desarrollan las actividades del trabajo?',
  '¿Qué contra-pedagogía de Segato se usó para la actividad sobre la IVE?',
  '¿Qué problematiza la intersexualidad respecto de las dicotomías de Maffía?',
  '¿Cuál de estas leyes es la Ley 26.485?',
  '¿Cuáles son los 5 ejes de la ESI?'
];

document.getElementById('btn-reiniciar-quiz').addEventListener('click', construirQuiz);
construirQuiz();
