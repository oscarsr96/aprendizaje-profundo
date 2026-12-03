// === REFERENCE_TEXT (orientación, sin respuestas directas) ===
var REFERENCE_TEXT = [
  "===================================",
  "  ARCHIVO DE REFERENCIA · TEMA 1",
  "===================================",
  "",
  "1. ¿POR QUÉ AHORA?",
  "  - Una larga historia: de máquinas mecánicas y",
  "    electrónicas a la teoría (Turing, Rosenblatt).",
  "  - Las ideas ya existían hace décadas. Lo que cambió",
  "    fueron tres motores: datos, cómputo y software.",
  "  - Cómputo: de los microprocesadores a las tarjetas",
  "    gráficas, miles de veces más rápidas.",
  "  - Datos y comunidad: buscadores, redes sociales,",
  "    plataformas colaborativas y toolkits libres.",
  "  - Alguien tiene que etiquetar los datos: personas",
  "    pagadas, plataformas y... también tú.",
  "",
  "2. CAPAS Y APRENDIZAJE",
  "  - Cada nodo combina lo que recibe, aplica una regla",
  "    simple y lo pasa a la capa siguiente.",
  "  - Más capas = representaciones más abstractas:",
  "    de lo más simple a lo más completo.",
  "  - Muchísimos parámetros: no se prueban todas las",
  "    combinaciones; se corrige el error poco a poco.",
  "  - Lo que abunda en los datos puede sesgar a la red.",
  "",
  "3. TAREAS",
  "  - Clasificar: decir qué hay (una etiqueta).",
  "    Versión múltiple: por partes o por píxel.",
  "  - Regresión: la salida es un número; versión",
  "    múltiple: transformar datos (imágenes...).",
  "  - Un gran reto de imágenes mostró un progreso",
  "    enorme al añadir capas.",
  "  - Fiabilidad: se puede ver qué mira la red, pero",
  "    también engañarla con perturbaciones.",
  "",
  "4. REPRESENTACIÓN Y GENERACIÓN",
  "  - El espacio interno de la red es útil por sí",
  "    mismo: lo parecido queda cerca.",
  "  - Dos redes enfrentadas pueden aprender a crear",
  "    datos nuevos muy realistas.",
  "  - Sin etiquetas: predecir lo que falta; lo aprendido",
  "    sirve para otras tareas.",
  "  - En el mundo real, la IA asiste a los expertos.",
  "",
].join("\n");

// === QUESTION BANK: 4 temas x 12 (4 fácil + 4 medio + 4 difícil) ===
var QUESTION_BANK = [
  // ---------------- Historia ----------------
  {
    topic: "Historia",
    tier: 1,
    title: "El gran cambio",
    type: "mc",
    question:
      "Según el tema, ¿qué cambió para que el deep learning despegara en la última década?",
    options: [
      "A) Llegaron datos, cómputo y software a gran escala",
      "B) Se inventaron unas ecuaciones completamente nuevas",
      "C) Se prohibió usar ordenadores para otras tareas",
      "D) Las redes dejaron de necesitar datos para aprender",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "Las ideas llevaban décadas inventadas. ¿Qué les faltaba para funcionar?",
    feedback: {
      correct:
        "Datos + cómputo + software: las ideas ya estaban, faltaba la escala para hacerlas funcionar.",
      incorrect:
        "No cambiaron las ecuaciones: llegaron los datos, el cómputo (GPUs) y el software libre.",
    },
  },
  {
    topic: "Historia",
    tier: 1,
    title: "Una idea antigua",
    type: "tf",
    question:
      "El perceptrón de Rosenblatt es de finales de los años cincuenta, décadas antes del auge actual del deep learning.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Fíjate en la etapa «Teoría» de la línea temporal del tema.",
    feedback: {
      correct:
        "Rosenblatt presentó el perceptrón en 1957: la teoría llegó mucho antes que la potencia para aprovecharla.",
      incorrect:
        "Es verdadero: el perceptrón es de 1957, muy anterior al despegue de la última década.",
    },
  },
  {
    topic: "Historia",
    tier: 1,
    title: "Software libre",
    type: "fill",
    question:
      "Dos grandes toolkits de software libre de los años 2010 que impulsaron el deep learning son TensorFlow y ___.",
    options: null,
    correctAnswer: "PyTorch",
    acceptedAnswers: ["pytorch", "py torch", "py-torch", "torch"],
    hint: "Es la otra gran librería de redes; su nombre empieza como el lenguaje Python.",
    feedback: {
      correct:
        "TensorFlow y PyTorch: software libre que puso las redes al alcance de todos.",
      incorrect: "Es PyTorch.",
    },
  },
  {
    topic: "Historia",
    tier: 1,
    title: "El chip de los videojuegos",
    type: "short",
    question:
      "¿Qué tipo de procesador, pensado en origen para gráficos y videojuegos, disparó el cómputo disponible para entrenar redes? (siglas)",
    options: null,
    correctAnswer: "GPU",
    acceptedAnswers: [
      "gpu",
      "gpus",
      "tarjeta grafica",
      "tarjetas graficas",
      "unidad de procesamiento grafico",
    ],
    hint: "Son las siglas de «unidad de procesamiento gráfico» en inglés.",
    feedback: {
      correct:
        "Las GPU: la era de las tarjetas gráficas multiplicó el cómputo disponible.",
      incorrect: "Son las GPU (tarjetas gráficas).",
    },
  },
  {
    topic: "Historia",
    tier: 2,
    title: "Una operación cada tres segundos",
    type: "mc",
    question:
      "En la línea temporal del tema, ¿qué fue el Harvard Mark I (1944)?",
    options: [
      "A) Un mecanismo de engranajes para predecir los astros",
      "B) Una máquina de la etapa electrónica, muy lenta aún",
      "C) La primera tarjeta gráfica para videojuegos",
      "D) Un gran conjunto de imágenes etiquetadas",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "Está en la etapa intermedia: después de la mecánica y antes de la teoría.",
    feedback: {
      correct:
        "El Harvard Mark I representa la etapa electrónica: hacía una operación cada 3 segundos.",
      incorrect:
        "Es la máquina de la etapa electrónica (1944), capaz de una operación cada 3 segundos.",
    },
  },
  {
    topic: "Historia",
    tier: 2,
    title: "¿Ecuaciones nuevas?",
    type: "tf",
    question:
      "Según el tema, el deep learning despegó porque en la última década se descubrieron por fin las ecuaciones para entrenar redes.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "Recuerda la frase de entrada del bloque «¿Por qué ahora?».",
    feedback: {
      correct:
        "Falso: las ideas existían hace décadas; lo que cambió fueron los datos, el cómputo y el software.",
      incorrect:
        "Es falso: no cambiaron las ecuaciones, sino los datos, el cómputo y el software.",
    },
  },
  {
    topic: "Historia",
    tier: 2,
    title: "Engranajes antiguos",
    type: "fill",
    question:
      "El ___ de Anticitera, de hace más de dos mil años, usaba engranajes para predecir la posición de los astros.",
    options: null,
    correctAnswer: "mecanismo",
    acceptedAnswers: [
      "mecanismo",
      "mecanismo de anticitera",
      "maquina",
      "artefacto",
    ],
    hint: "Es el primer hito de la línea temporal, en la etapa «Mecánico».",
    feedback: {
      correct: "El mecanismo de Anticitera: cálculo mecánico con engranajes.",
      incorrect: "Es el mecanismo de Anticitera.",
    },
  },
  {
    topic: "Historia",
    tier: 2,
    title: "Etiquetadores sin saberlo",
    type: "short",
    question:
      "Además de freelances y «granjas» de datos, todos ayudamos a etiquetar datos cuando resolvemos un… ¿qué? (una palabra)",
    options: null,
    correctAnswer: "captcha",
    acceptedAnswers: ["captcha", "captchas", "recaptcha", "un captcha"],
    hint: "Es la prueba de «¿eres humano?» de muchas webs: semáforos, pasos de cebra…",
    feedback: {
      correct: "Cada captcha resuelto etiqueta datos para alguien.",
      incorrect: "Es el captcha: al resolverlo, etiquetamos datos.",
    },
  },
  {
    topic: "Historia",
    tier: 3,
    title: "Para qué tanto cómputo",
    type: "mc",
    question:
      "¿Por qué más cómputo y más memoria fueron tan importantes para el deep learning?",
    options: [
      "A) Porque eliminan la necesidad de etiquetar datos",
      "B) Porque permiten crear redes sin programar nada",
      "C) Permiten redes más grandes y profundas, en tiempo razonable",
      "D) Porque garantizan que la red nunca se equivoque",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "Piensa en el tamaño de las redes y en lo que tarda entrenarlas.",
    feedback: {
      correct:
        "Más cómputo y memoria = redes más grandes y profundas, entrenadas en un tiempo razonable.",
      incorrect:
        "La clave es poder usar redes más grandes y profundas y entrenarlas en un tiempo razonable.",
    },
  },
  {
    topic: "Historia",
    tier: 3,
    title: "GPU contra CPU",
    type: "tf",
    question:
      "Según el tema, una GPU como la RTX 3090 da del orden de mil veces más operaciones por segundo que un procesador i5.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Revisa la comparación de la diapositiva «La era de las GPUs».",
    feedback: {
      correct: "Unos 35 TFlops: aproximadamente 1400 veces un i5.",
      incorrect: "Es verdadero: la RTX 3090 ronda las 1400 veces un i5.",
    },
  },
  {
    topic: "Historia",
    tier: 3,
    title: "Quién etiqueta",
    type: "fill",
    question:
      "Entre quienes etiquetan los datos, el tema cita a freelances, «granjas» de datos y la plataforma Mechanical ___.",
    options: null,
    correctAnswer: "Turk",
    acceptedAnswers: [
      "turk",
      "mechanical turk",
      "amazon mechanical turk",
      "turco",
    ],
    hint: "Es una plataforma de Amazon; su nombre recuerda a un famoso autómata «turco» que jugaba al ajedrez.",
    feedback: {
      correct:
        "Mechanical Turk: microtareas de etiquetado hechas por personas.",
      incorrect: "Es Mechanical Turk.",
    },
  },
  {
    topic: "Historia",
    tier: 3,
    title: "Código compartido",
    type: "mc",
    question:
      "¿Qué papel tuvieron plataformas colaborativas como GitHub (2008) en la historia del deep learning, según el tema?",
    options: [
      "A) Fueron los primeros ordenadores con GPU",
      "B) Eran el gran concurso de clasificación de imágenes",
      "C) Sustituyeron a los datos etiquetados por personas",
      "D) Ayudaron a compartir código y a crear comunidad",
    ],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "Están en la diapositiva «Datos, software y comunidad».",
    feedback: {
      correct:
        "Compartir código y conocimiento aceleró todo: comunidad + software libre.",
      incorrect:
        "Su papel fue facilitar compartir código y construir comunidad, uno de los motores del despegue.",
    },
  },

  // ---------------- Capas y aprendizaje ----------------
  {
    topic: "Capas y aprendizaje",
    tier: 1,
    title: "Por qué «profundo»",
    type: "mc",
    question:
      "¿Qué se gana, sobre todo, al hacer una red más profunda (con más capas)?",
    options: [
      "A) Necesitar muchos menos datos de entrenamiento",
      "B) Más abstracción: de bordes a partes y a objetos",
      "C) Un entrenamiento siempre más rápido y barato",
      "D) Que la red deje de tener parámetros que ajustar",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "Piensa en qué detecta una capa del principio y qué detecta una del final.",
    feedback: {
      correct: "Profundidad = abstracción: bordes → partes → objeto completo.",
      incorrect:
        "La profundidad da abstracción creciente: de bordes a partes y a objetos.",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 1,
    title: "Las primeras capas",
    type: "tf",
    question:
      "En una red que reconoce imágenes, las primeras capas suelen detectar rasgos simples, como bordes y texturas.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Lo simple va primero; lo complejo, al final.",
    feedback: {
      correct: "Capas 1–2: bordes y texturas. Lo complejo llega después.",
      incorrect: "Es verdadero: las primeras capas ven bordes y texturas.",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 1,
    title: "La regla de oro",
    type: "fill",
    question:
      "En las redes profundas, a mayor profundidad, mayor ___: de bordes a partes y de partes a objetos.",
    options: null,
    correctAnswer: "abstracción",
    acceptedAnswers: [
      "abstraccion",
      "nivel de abstraccion",
      "la abstraccion",
      "abstracciones",
    ],
    hint: "Es lo contrario de «concreción».",
    feedback: {
      correct: "Profundidad → abstracción.",
      incorrect: "Es abstracción.",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 1,
    title: "Las primeras profundas",
    type: "short",
    question:
      "Según el tema, ¿cuántas capas tenían las primeras redes profundas? (un número)",
    options: null,
    correctAnswer: "7",
    acceptedAnswers: ["7", "siete", "7 capas", "siete capas"],
    hint: "Es menos de diez; hoy hay redes de más de cien.",
    feedback: {
      correct:
        "7 capas; hoy tenemos en minutos redes de más de 100 capas ya entrenadas.",
      incorrect: "Eran 7 capas.",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 2,
    title: "El trabajo de un nodo",
    type: "mc",
    question: "En la intuición del procesado por capas, ¿qué hace cada nodo?",
    options: [
      "A) Guarda la entrada tal cual, sin cambiarla",
      "B) Decide él solo la respuesta final de la red",
      "C) Combina lo que recibe, aplica una regla y lo pasa",
      "D) Busca en internet la etiqueta correcta",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "Recibe, transforma de forma sencilla y entrega a la capa siguiente.",
    feedback: {
      correct:
        "Cada nodo combina la información, aplica una regla simple (p. ej. máximo o mínimo) y la pasa adelante.",
      incorrect:
        "Cada nodo combina lo que recibe, aplica una regla simple y lo pasa a la siguiente capa.",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 2,
    title: "¿Fuerza bruta?",
    type: "tf",
    question:
      "Para ajustar los millones de parámetros de una red, lo habitual es probar todas las combinaciones posibles y quedarse con la mejor.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "¿Cuánto tardarías en probar todas las combinaciones de millones de valores?",
    feedback: {
      correct:
        "Falso: tardaría demasiado. Se corrige el error de forma iterativa, miles o millones de veces.",
      incorrect:
        "Es falso: probarlo todo tardaría demasiado; se corrige el error poco a poco.",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 2,
    title: "Capas intermedias",
    type: "fill",
    question:
      "En una red que reconoce objetos, las capas intermedias detectan ___ del objeto, como un ojo o una rueda.",
    options: null,
    correctAnswer: "partes",
    acceptedAnswers: ["partes", "parte", "piezas", "componentes"],
    hint: "Está entre «bordes» y «objeto completo».",
    feedback: {
      correct: "Partes: ojos, ruedas… a medio camino entre bordes y objetos.",
      incorrect: "Son partes (un ojo, una rueda).",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 2,
    title: "Osos sobre nieve",
    type: "short",
    question:
      "Si en los datos de entrenamiento casi todos los osos polares aparecen sobre nieve, la red puede aprender algo equivocado. ¿Cómo se llama ese problema de los datos? (una palabra)",
    options: null,
    correctAnswer: "sesgo",
    acceptedAnswers: ["sesgo", "sesgos", "bias", "sesgo de datos", "un sesgo"],
    hint: "Ocurre cuando un caso aparece demasiado en los datos.",
    feedback: {
      correct:
        "Sesgo: si un caso aparece mucho, la red se fija en lo que no debe.",
      incorrect: "Es un sesgo en los datos.",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 3,
    title: "Oso fantasma",
    type: "mc",
    question:
      "Una red dice «oso polar 99,9 %» ante la foto de un paisaje nevado en el que no hay ningún oso. ¿Qué es lo más probable?",
    options: [
      "A) La red tiene demasiadas pocas capas",
      "B) La foto tiene una resolución demasiado alta",
      "C) La GPU se quedó sin memoria al predecir",
      "D) Aprendió a mirar el fondo por un sesgo de los datos",
    ],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "¿Qué tenían en común casi todas las fotos de osos polares del entrenamiento?",
    feedback: {
      correct:
        "La red asoció «nieve» con «oso polar» porque así aparecían en los datos: un sesgo.",
      incorrect:
        "Es un sesgo: casi todos los osos polares salían sobre nieve y la red aprendió a mirar el fondo.",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 3,
    title: "Todos lo ven todo",
    type: "tf",
    question:
      "En el procesado por capas, todos los nodos ven siempre toda la información de entrada, sin ninguna especialización.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "El tema destaca que algunos nodos ven solo una parte… y que eso es bueno.",
    feedback: {
      correct:
        "Falso: algunos nodos ven solo una parte, y esa especialización es justo lo que interesa.",
      incorrect:
        "Es falso: hay nodos que ven solo una parte de la información; esa especialización es útil.",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 3,
    title: "Millones de mandos",
    type: "fill",
    question:
      "Un modelo actual tiene desde unos pocos millones hasta miles de millones de ___, los valores que se ajustan al entrenar.",
    options: null,
    correctAnswer: "parámetros",
    acceptedAnswers: [
      "parametros",
      "parametro",
      "pesos",
      "parametros entrenables",
    ],
    hint: "Son los «mandos» internos de la red que el entrenamiento va ajustando.",
    feedback: {
      correct: "Parámetros: de millones a miles de millones.",
      incorrect: "Son parámetros (pesos).",
    },
  },
  {
    topic: "Capas y aprendizaje",
    tier: 3,
    title: "Cómo aprende",
    type: "mc",
    question: "¿Qué frase resume mejor cómo aprende una red según el tema?",
    options: [
      "A) Corrige su error poco a poco, muchísimas veces",
      "B) Prueba al azar valores hasta acertar una vez",
      "C) Un experto fija a mano el valor de cada peso",
      "D) Copia las respuestas de otra red ya entrenada",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "Aprender por corrección: equivocarse, medir el error y ajustar.",
    feedback: {
      correct:
        "Aprender por corrección: el error se corrige de forma iterativa, miles o millones de veces.",
      incorrect:
        "La red corrige su error de forma iterativa, miles o millones de veces.",
    },
  },

  // ---------------- Tareas ----------------
  {
    topic: "Tareas",
    tier: 1,
    title: "Decir qué hay",
    type: "mc",
    question: "¿En qué consiste una tarea de clasificación?",
    options: [
      "A) En predecir un número, como una edad",
      "B) En crear imágenes que nunca existieron",
      "C) En decir qué concepto hay en una imagen, texto o audio",
      "D) En comprimir los datos para que ocupen menos",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "Es el «problema estrella» del deep learning: decir qué hay.",
    feedback: {
      correct:
        "Clasificar = decir qué concepto hay: una salida para toda la entrada.",
      incorrect:
        "Clasificar es decir qué concepto hay en una imagen, un texto o un audio.",
    },
  },
  {
    topic: "Tareas",
    tier: 1,
    title: "¿Cuántos años tiene?",
    type: "tf",
    question:
      "Estimar la edad de una persona a partir de su foto es un problema de regresión.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "¿La salida es una etiqueta o un número?",
    feedback: {
      correct: "La salida es un número de años: regresión.",
      incorrect: "Es verdadero: la edad es un número, así que es regresión.",
    },
  },
  {
    topic: "Tareas",
    tier: 1,
    title: "Salida numérica",
    type: "fill",
    question:
      "Cuando la salida de la red es un número (una edad, unas coordenadas), el problema se llama ___.",
    options: null,
    correctAnswer: "regresión",
    acceptedAnswers: [
      "regresion",
      "una regresion",
      "regresion numerica",
      "prediccion numerica",
    ],
    hint: "Es la otra gran familia, junto a la clasificación.",
    feedback: {
      correct: "Regresión: predecir un número.",
      incorrect: "Es regresión.",
    },
  },
  {
    topic: "Tareas",
    tier: 1,
    title: "El gran reto",
    type: "short",
    question:
      "¿Cómo se llama el gran reto de clasificación de imágenes cuyo error bajó de un 25 % a un 3 %?",
    options: null,
    correctAnswer: "ImageNet",
    acceptedAnswers: ["imagenet", "image net", "reto imagenet", "ilsvrc"],
    hint: "Su nombre junta «imagen» (en inglés) y «red».",
    feedback: {
      correct: "ImageNet: el reto que mostró el salto del deep learning.",
      incorrect: "Es ImageNet.",
    },
  },
  {
    topic: "Tareas",
    tier: 2,
    title: "El salto de 2012",
    type: "mc",
    question:
      "En 2012, con una red de 7 capas, Hinton y Krizhevsky bajaron el error de ImageNet del 25 % hasta…",
    options: ["A) … el 3 %", "B) … el 0 %", "C) … el 50 %", "D) … el 15 %"],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "El ~3 % llegó después, con decenas o cientos de capas.",
    feedback: {
      correct: "Del 25 % al 15 % con 7 capas; hoy, en torno al 3 %.",
      incorrect:
        "Lo bajaron al 15 %; el ~3 % llegó más tarde con redes mucho más profundas.",
    },
  },
  {
    topic: "Tareas",
    tier: 2,
    title: "Dar color",
    type: "tf",
    question:
      "Convertir una foto en blanco y negro a color es un ejemplo de clasificación.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "La salida no es una etiqueta, sino una imagen transformada.",
    feedback: {
      correct:
        "Falso: es regresión múltiple, transformar los datos con una finalidad.",
      incorrect:
        "Es falso: colorear es regresión múltiple (transformar datos).",
    },
  },
  {
    topic: "Tareas",
    tier: 2,
    title: "Panda o gibón",
    type: "fill",
    question:
      "Un ruido imperceptible que hace que la red confunda un panda con un gibón es un ataque ___.",
    options: null,
    correctAnswer: "adversario",
    acceptedAnswers: ["adversario", "adversarios", "adversarial", "adversaria"],
    hint: "Lo prepara alguien que juega en tu contra.",
    feedback: {
      correct:
        "Ataque adversario: panda (57 %) + ruido invisible = gibón (99 %).",
      incorrect: "Es un ataque adversario.",
    },
  },
  {
    topic: "Tareas",
    tier: 2,
    title: "Defensa",
    type: "short",
    question:
      "Según el tema, ¿qué técnica ayuda a mitigar los ataques adversarios? (tres palabras en español)",
    options: null,
    correctAnswer: "aumento de datos",
    acceptedAnswers: [
      "aumento de datos",
      "data augmentation",
      "aumentacion de datos",
      "aumento datos",
      "aumentar los datos",
    ],
    hint: "Se trata de ampliar el conjunto de entrenamiento con versiones modificadas de los ejemplos.",
    feedback: {
      correct: "Aumento de datos (data augmentation).",
      incorrect: "Es el aumento de datos (data augmentation).",
    },
  },
  {
    topic: "Tareas",
    tier: 3,
    title: "X = 8, Y = 6",
    type: "mc",
    question:
      "Una red recibe una foto y devuelve las coordenadas (X = 8, Y = 6) de un objeto. ¿Qué tipo de problema es?",
    options: [
      "A) Regresión: la salida son números",
      "B) Clasificación: la salida es una etiqueta",
      "C) Generación: la red crea una imagen nueva",
      "D) Un ataque adversario sobre la imagen",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "Mira qué devuelve la red: ¿palabras o números?",
    feedback: {
      correct: "Unas coordenadas son números: regresión.",
      incorrect:
        "Es regresión: la red usa sus salidas para una predicción numérica.",
    },
  },
  {
    topic: "Tareas",
    tier: 3,
    title: "Ataques en la calle",
    type: "tf",
    question:
      "Además del ruido digital, existen ataques físicos: por ejemplo, unas gafas especiales que engañan al reconocimiento facial.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "El tema cita gafas y señales de tráfico manipuladas.",
    feedback: {
      correct:
        "Gafas que engañan al reconocimiento facial y señales de tráfico manipuladas.",
      incorrect:
        "Es verdadero: hay ataques físicos, como gafas o señales de tráfico manipuladas.",
    },
  },
  {
    topic: "Tareas",
    tier: 3,
    title: "Más nitidez",
    type: "fill",
    question:
      "Mejorar la calidad de una imagen, la llamada super-___, es un ejemplo de regresión múltiple.",
    options: null,
    correctAnswer: "resolución",
    acceptedAnswers: [
      "resolucion",
      "resolution",
      "super-resolucion",
      "superresolucion",
    ],
    hint: "Es lo que se mide en píxeles de ancho por alto.",
    feedback: {
      correct:
        "Super-resolución: transformar una imagen en otra de más calidad.",
      incorrect: "Es super-resolución.",
    },
  },
  {
    topic: "Tareas",
    tier: 3,
    title: "Un concepto por píxel",
    type: "mc",
    question:
      "Una red pone una etiqueta a cada píxel de una imagen («carretera», «peatón», «coche»…). ¿Qué tarea es?",
    options: [
      "A) Una regresión simple",
      "B) Una clasificación múltiple",
      "C) Un ataque adversario",
      "D) Una red generativa (GAN)",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "Siguen siendo etiquetas, pero ahora hay muchas: una por parte o píxel.",
    feedback: {
      correct: "Clasificación múltiple: un concepto por parte o por píxel.",
      incorrect:
        "Es clasificación múltiple: una etiqueta por cada parte o píxel.",
    },
  },

  // ---------------- Representación y generación ----------------
  {
    topic: "Representación y generación",
    tier: 1,
    title: "El falsificador",
    type: "mc",
    question: "En una GAN, ¿qué hace el generador?",
    options: [
      "A) Decide si una imagen es real o falsa",
      "B) Etiqueta a mano los datos de entrenamiento",
      "C) Mide el error de clasificación de la red",
      "D) Crea imágenes falsas a partir de ruido",
    ],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "Su nombre lo dice: genera.",
    feedback: {
      correct:
        "El generador transforma ruido en imágenes falsas e intenta engañar.",
      incorrect: "El generador crea imágenes falsas a partir de ruido.",
    },
  },
  {
    topic: "Representación y generación",
    tier: 1,
    title: "El juez",
    type: "tf",
    question:
      "En una GAN, el discriminador intenta distinguir las imágenes reales de las falsas.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Discriminar es saber diferenciar.",
    feedback: {
      correct: "El discriminador da su veredicto: ¿real o falsa?",
      incorrect: "Es verdadero: el discriminador separa lo real de lo falso.",
    },
  },
  {
    topic: "Representación y generación",
    tier: 1,
    title: "Puntos en el espacio",
    type: "fill",
    question:
      "Cada imagen se convierte en un punto (un vector) dentro del espacio de ___ de la red, donde la distancia indica parecido.",
    options: null,
    correctAnswer: "embeddings",
    acceptedAnswers: [
      "embeddings",
      "embedding",
      "representaciones",
      "representacion",
      "incrustaciones",
    ],
    hint: "Es una palabra inglesa muy usada en el tema para ese espacio interno.",
    feedback: {
      correct: "Espacio de embeddings: gatos cerca de gatos.",
      incorrect: "Es el espacio de embeddings (representaciones).",
    },
  },
  {
    topic: "Representación y generación",
    tier: 1,
    title: "¿Real o falsa?",
    type: "short",
    question:
      "¿Cómo se llama la red de una GAN que intenta distinguir lo real de lo falso?",
    options: null,
    correctAnswer: "discriminador",
    acceptedAnswers: [
      "discriminador",
      "el discriminador",
      "discriminator",
      "red discriminadora",
    ],
    hint: "Se enfrenta al generador.",
    feedback: {
      correct: "El discriminador.",
      incorrect: "Es el discriminador.",
    },
  },
  {
    topic: "Representación y generación",
    tier: 2,
    title: "Gatos cerca de gatos",
    type: "mc",
    question:
      "En el espacio interno de una red entrenada, ¿dónde quedan dos fotos distintas del mismo gato?",
    options: [
      "A) Próximas: en ese espacio, distancia = parecido",
      "B) Lo más lejos posible la una de la otra",
      "C) Fuera del espacio, porque se repiten",
      "D) En el mismo píxel exacto de la imagen",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "Lo parecido, cerca.",
    feedback: {
      correct:
        "Lo parecido queda próximo: por eso sirve para buscar elementos parecidos.",
      incorrect:
        "Quedan próximas: en ese espacio, la distancia mide el parecido.",
    },
  },
  {
    topic: "Representación y generación",
    tier: 2,
    title: "Sin profesor",
    type: "tf",
    question:
      "El aprendizaje no supervisado necesita que una persona etiquete cada uno de los ejemplos.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "¿Qué significa «no supervisado»?",
    feedback: {
      correct: "Falso: aprovecha los muchísimos datos sin etiquetar.",
      incorrect: "Es falso: el no supervisado trabaja con datos sin etiquetar.",
    },
  },
  {
    topic: "Representación y generación",
    tier: 2,
    title: "Caras que no existen",
    type: "fill",
    question:
      "Los vídeos e imágenes falsos y muy realistas creados con redes generativas se llaman deep ___.",
    options: null,
    correctAnswer: "fakes",
    acceptedAnswers: ["fakes", "fake", "deepfakes", "deep fakes"],
    hint: "En inglés, «falso».",
    feedback: {
      correct: "Deep fakes: una de las caras (y cruces) de las GAN.",
      incorrect: "Son los deep fakes.",
    },
  },
  {
    topic: "Representación y generación",
    tier: 2,
    title: "Datos sin etiqueta",
    type: "short",
    question:
      "¿Cómo se llama el aprendizaje que aprovecha datos sin etiquetar, obligando a la red a predecir lo que no ha visto?",
    options: null,
    correctAnswer: "no supervisado",
    acceptedAnswers: [
      "no supervisado",
      "aprendizaje no supervisado",
      "autosupervisado",
      "auto-supervisado",
      "unsupervised",
      "self-supervised",
    ],
    hint: "Es lo contrario de «supervisado».",
    feedback: {
      correct: "No supervisado (o auto-supervisado).",
      incorrect: "Es el aprendizaje no supervisado (o auto-supervisado).",
    },
  },
  {
    topic: "Representación y generación",
    tier: 3,
    title: "¿Eres tú?",
    type: "mc",
    question:
      "Un banco quiere comprobar si la cara que ve su cámara es la misma persona que la de la foto del DNI. ¿Qué idea del tema usaría?",
    options: [
      "A) Una regresión que estime la edad de la persona",
      "B) Comparar representaciones: si están cerca, misma identidad",
      "C) Un ataque adversario sobre la foto del DNI",
      "D) Una GAN que genere caras nuevas parecidas",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "El espacio interno sirve para comparar si dos imágenes son la misma identidad.",
    feedback: {
      correct:
        "Representation learning: si las dos caras quedan cerca, son la misma identidad.",
      incorrect:
        "Se compararían sus representaciones internas: cerca = misma identidad.",
    },
  },
  {
    topic: "Representación y generación",
    tier: 3,
    title: "Archivo de Indias",
    type: "tf",
    question:
      "Según el tema, para leer los manuscritos antiguos del Archivo General de Indias la IA ya sustituye por completo a los expertos.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "Recuerda la frase con la que se cierra el caso real.",
    feedback: {
      correct:
        "Falso: en un texto concreto, un experto sigue siendo más fiable. La IA asiste, no sustituye.",
      incorrect:
        "Es falso: la IA asiste, no sustituye; un experto sigue siendo más fiable en un texto concreto.",
    },
  },
  {
    topic: "Representación y generación",
    tier: 3,
    title: "Lo que viene después",
    type: "fill",
    question:
      "Para aprender sin etiquetas, se fuerza a la red a predecir lo que no ha visto: por ejemplo, la siguiente ___ de un texto.",
    options: null,
    correctAnswer: "palabra",
    acceptedAnswers: ["palabra", "palabras", "token", "la palabra"],
    hint: "En una imagen sería el siguiente píxel; en un texto…",
    feedback: {
      correct: "La siguiente palabra (o el siguiente píxel en una imagen).",
      incorrect: "Es la siguiente palabra.",
    },
  },
  {
    topic: "Representación y generación",
    tier: 3,
    title: "El duelo",
    type: "mc",
    question:
      "¿Qué ocurre entre las dos redes durante el entrenamiento de una GAN?",
    options: [
      "A) Cooperan para etiquetar los datos más rápido",
      "B) Solo se entrena el discriminador; el otro es fijo",
      "C) Compiten: el generador aprende a engañar al otro",
      "D) El generador copia imágenes reales sin cambios",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "Es un enfrentamiento: falsificador contra detective.",
    feedback: {
      correct:
        "Compiten: compitiendo, el generador acaba creando datos muy realistas.",
      incorrect:
        "Compiten: el discriminador intenta detectar y el generador aprende a engañarlo.",
    },
  },
];

// === SALAS: se asignan por posición en la partida ===
var ROOMS = {
  s1: {
    room: "&#9203; 1943 · LA PRIMERA NEURONA",
    narrative:
      "El portal te deja en un despacho lleno de papeles: McCulloch y Pitts acaban de describir la primera neurona artificial. Las páginas de la historia están desordenadas y el reloj de CRONOS tiembla.",
  },
  s2: {
    room: "&#9881; 1957 · SALA DEL PERCEPTRÓN",
    narrative:
      "Una máquina enorme de cables y bombillas aprende a reconocer formas. Rosenblatt la llama perceptrón. Las agujas del reloj aún no encajan.",
  },
  A: {
    room: "&#10052; INVIERNO DE LA IA",
    narrative:
      "Los laboratorios se han quedado helados. Sin datos ni potencia de cálculo, las promesas se congelaron. Solo entenderlas las descongela.",
  },
  B: {
    room: "&#128295; 1986 · TALLER DEL ERROR",
    narrative:
      "Pizarras llenas de flechas que van hacia atrás: el error de la salida viaja capa a capa para corregir cada peso.",
  },
  s3: {
    room: "&#127918; 2012 · LA SALA DE LAS GPU",
    narrative:
      "Tarjetas gráficas zumbando a pleno rendimiento. Una red de 7 capas está a punto de cambiar la visión artificial para siempre.",
  },
  C: {
    room: "&#127917; FORJA DE LAS GAN",
    narrative:
      "Un falsificador fabrica rostros a partir de ruido y un detective los examina uno a uno. Las caras son cada vez más reales.",
  },
  D: {
    room: "&#128218; 2017 · BIBLIOTECA DE LA ATENCIÓN",
    narrative:
      "Una torre de bloques donde cada palabra mira a todas las demás. Aquí nacen los modelos que hoy escriben y conversan.",
  },
  s4: {
    room: "&#127760; HOY · EL PRESENTE",
    narrative:
      "El portal te devuelve al presente. Tres reparaciones más y la línea temporal de la IA quedará fijada para siempre.",
  },
};
function _withRoom(arr, key) {
  return arr.map(function (q) {
    var c = {};
    for (var k in q) c[k] = q[k];
    c.room = ROOMS[key].room;
    c.narrative = ROOMS[key].narrative;
    return c;
  });
}
function _assignRooms() {
  shared1 = _withRoom(shared1, "s1");
  shared2 = _withRoom(shared2, "s2");
  branch1A = _withRoom(branch1A, "A");
  branch1B = _withRoom(branch1B, "B");
  shared3 = _withRoom(shared3, "s3");
  branch2C = _withRoom(branch2C, "C");
  branch2D = _withRoom(branch2D, "D");
  shared4 = _withRoom(shared4, "s4");
}
QUESTION_BANK.forEach(function (q) {
  q.room = "&#9203; " + q.topic.toUpperCase();
  q.narrative = "Banco de preguntas · " + q.topic + " · nivel " + q.tier;
});

// === PHRASES (16 finales) ===
// índice = hash(nombre)*4 + ruta: 0 = Invierno+GAN, 1 = Invierno+Atención, 2 = 1986+GAN, 3 = 1986+Atención
var PHRASES = [
  "Sobreviviste al invierno y forjaste lo nuevo: la línea temporal vuelve a latir.",
  "Del hielo de los laboratorios a la torre de la atención: has recorrido la historia entera de la IA.",
  "Corregiste el error hacia atrás y creaste hacia delante. CRONOS vuelve a marcar la hora exacta.",
  "Del error que viaja capa a capa a las palabras que se miran entre sí: el presente está a salvo.",
  "Las ideas esperaron décadas a los datos y al cómputo. Tú no has tenido que esperar tanto.",
  "Descongelaste el invierno con datos, cómputo y software. La primavera de la IA es tuya.",
  "Cada capa añadió abstracción y cada paso añadió historia. Línea temporal reparada.",
  "Ni un panda disfrazado de gibón pudo despistarte. CRONOS te reconoce como guardián del tiempo.",
  "De la primera neurona al presente: has recolocado cada hito en su sitio.",
  "Sabes clasificar, predecir, representar y generar. El reloj vuelve a avanzar.",
  "El error bajó del 25 % al 3 %, y el tuyo ha bajado a cero. Misión cumplida.",
  "Ningún sesgo te engañó: miraste el oso y no la nieve.",
  "Generador y discriminador se rinden ante ti: lo que has reparado es real.",
  "La IA asiste, no sustituye. Y hoy has sido tú quien ha reparado la historia.",
  "Bordes, partes, objetos… y ahora la historia completa. Profundidad = abstracción.",
  "De Anticitera a las GPU: has viajado por el tiempo con todo el Tema 1 en la cabeza.",
];
