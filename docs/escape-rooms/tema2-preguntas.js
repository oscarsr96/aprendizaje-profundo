// === REFERENCE_TEXT (orientación, sin respuestas directas) ===
var REFERENCE_TEXT = [
  "===================================",
  "  CUADERNO DE RUTA · TEMA 2",
  "===================================",
  "",
  "2.1 EL PERCEPTRÓN",
  "  - Tres círculos, uno dentro de otro: la IA es el",
  "    paraguas; dentro, lo que aprende de ejemplos; dentro,",
  "    lo que aprende representaciones en muchas capas.",
  "  - Programación clásica: reglas + datos → respuestas.",
  "    Aprendizaje: datos + respuestas → reglas.",
  "  - Neurona: suma ponderada de las entradas, más un",
  "    desplazamiento, pasada por una activación.",
  "  - Con escalón: si la suma supera el umbral sale 1;",
  "    si no, sale 0.",
  "  - Activaciones: una aplasta a (0, 1), otra a (−1, 1),",
  "    otra deja pasar solo los positivos y otra reparte",
  "    probabilidades que suman 1.",
  "  - Pérdidas: cuadrática y absoluta para regresión;",
  "    entropías cruzadas para clasificación. Cada salida",
  "    tiene su pérdida compañera.",
  "  - Historia: primera neurona entrenable (1958), el",
  "    límite del XOR (1969), retropropagación (1986).",
  "",
  "2.2 PERCEPTRÓN MULTICAPA",
  "  - Biología → modelo: lo que recibe, lo que integra,",
  "    lo que transmite y la fuerza de cada conexión.",
  "  - Según el flujo: hacia delante, o con realimentación.",
  "  - Ciclo: entrada → salida → comparar con lo deseado",
  "    → corregir pesos.",
  "  - Regla delta: el cambio de un peso es proporcional",
  "    a la tasa, al error y a la entrada.",
  "  - Una sola neurona solo separa con una recta.",
  "  - Capas ocultas + activaciones no lineales rompen",
  "    ese límite; el error se reparte hacia atrás.",
  "",
  "2.3 ENTRENAMIENTO",
  "  - La pérdida es un paisaje: pesos = coordenadas,",
  "    altura = error. Entrenar es bajar al valle.",
  "  - El gradiente señala hacia dónde se sube más;",
  "    el paso se da en sentido contrario.",
  "  - Tamaño del paso: demasiado pequeño, no llegas;",
  "    demasiado grande, rebotas o te despeñas.",
  "  - Lote completo, un ejemplo o un puñado por paso.",
  "    Iteración = un paso; época = una pasada por todo.",
  "  - Mejoras: inercia, un paso distinto por peso y la",
  "    combinación de ambas ideas.",
  "  - Programar el paso: empezar grande y acabar fino.",
  "",
  "2.4 SOBREAJUSTE Y REGULARIZACIÓN",
  "  - Memorizar no es generalizar: lo que importa es el",
  "    error con datos nuevos.",
  "  - Demasiado rígido → sesgo; demasiado flexible →",
  "    varianza.",
  "  - Tres conjuntos: aprender, afinar y juzgar (este",
  "    último, una sola vez al final).",
  "  - Herramientas: apagar neuronas al azar, castigar",
  "    pesos grandes, parar a tiempo, aumentar datos,",
  "    normalizar capas.",
  "  - Diagnóstico: mira la brecha entre las dos curvas",
  "    y hacia dónde se mueven.",
  "",
].join("\n");

// === QUESTION BANK: 4 bloques x 12 (4 tier 1 + 4 tier 2 + 4 tier 3) ===
var QUESTION_BANK = [
  // ---------------- Perceptrón (2.1) ----------------
  {
    topic: "Perceptrón",
    tier: 1,
    title: "Tres círculos",
    type: "mc",
    question:
      "¿Qué relación hay entre inteligencia artificial (IA), machine learning (ML) y deep learning (DL)?",
    options: [
      "A) El DL es parte del ML, y el ML es parte de la IA",
      "B) Son tres nombres distintos para la misma idea",
      "C) La IA es una parte del DL",
      "D) El ML y el DL no tienen nada en común",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "Piensa en tres círculos, uno dentro de otro: ¿cuál es el paraguas más amplio?",
    feedback: {
      correct:
        "IA ⊃ ML ⊃ DL: el deep learning es un tipo de machine learning, que a su vez es una parte de la IA.",
      incorrect: "Son círculos anidados: IA ⊃ ML ⊃ DL.",
    },
  },
  {
    topic: "Perceptrón",
    tier: 1,
    title: "¿Quién escribe las reglas?",
    type: "tf",
    question:
      "En la programación clásica el programador escribe las reglas; en machine learning el sistema las descubre a partir de datos y respuestas esperadas.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Compara qué entra y qué sale en cada uno de los dos flujos.",
    feedback: {
      correct:
        "Clásica: reglas + datos → respuestas. ML: datos + respuestas → reglas.",
      incorrect:
        "Es verdadero: en ML le damos datos y respuestas, y el sistema descubre las reglas.",
    },
  },
  {
    topic: "Perceptrón",
    tier: 1,
    title: "La activación por defecto",
    type: "fill",
    question:
      "La activación ___ calcula max(0, x): deja pasar los positivos, anula los negativos y es la opción por defecto en capas ocultas.",
    options: null,
    correctAnswer: "ReLU",
    acceptedAnswers: [
      "relu",
      "re lu",
      "re-lu",
      "rectified linear unit",
      "unidad lineal rectificada",
    ],
    hint: "Son cuatro letras; su nombre viene de «unidad lineal rectificada» en inglés.",
    feedback: {
      correct: "ReLU = max(0, x): barata y la más usada en capas ocultas.",
      incorrect: "Es ReLU (rectified linear unit).",
    },
  },
  {
    topic: "Perceptrón",
    tier: 1,
    title: "Mover el umbral",
    type: "short",
    question:
      "En y = f(w₁x₁ + w₂x₂ + w₃x₃ + b), ¿cómo se llama el término b, que desplaza el umbral de la neurona? (una palabra)",
    options: null,
    correctAnswer: "sesgo",
    acceptedAnswers: ["sesgo", "el sesgo", "bias", "el bias", "b"],
    hint: "En inglés se llama «bias».",
    feedback: {
      correct:
        "El sesgo (bias) desplaza el umbral: la neurona se activa con más o menos facilidad.",
      incorrect: "Es el sesgo (bias).",
    },
  },
  {
    topic: "Perceptrón",
    tier: 2,
    title: "¿Voy a la fiesta?",
    type: "mc",
    question:
      "Perceptrón con escalón: entradas x = (1, 1, 0), pesos w = (3, 1, 1) y umbral 2. ¿Cuánto vale la suma ponderada y qué decide?",
    options: [
      "A) Suma 2 · no va a la fiesta",
      "B) Suma 4 · sí va a la fiesta",
      "C) Suma 4 · no va a la fiesta",
      "D) Suma 5 · sí va a la fiesta",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "Multiplica cada entrada por su peso, suma y compara con el umbral.",
    feedback: {
      correct: "3·1 + 1·1 + 1·0 = 4 > 2 → salida 1: sí va a la fiesta.",
      incorrect: "3·1 + 1·1 + 1·0 = 4, que supera el umbral 2 → salida 1 (sí).",
    },
  },
  {
    topic: "Perceptrón",
    tier: 2,
    title: "Capas sin curvas",
    type: "tf",
    question:
      "Sin activaciones no lineales, una pila de varias capas equivale a una sola capa (una única multiplicación de matrices).",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "¿Qué obtienes al encadenar varias transformaciones lineales?",
    feedback: {
      correct:
        "Lineal tras lineal sigue siendo lineal: la no linealidad es lo que da potencia a la profundidad.",
      incorrect:
        "Es verdadero: sin no linealidad, apilar capas no añade capacidad.",
    },
  },
  {
    topic: "Perceptrón",
    tier: 2,
    title: "Varias clases",
    type: "fill",
    question:
      "En clasificación multiclase, la capa de salida usa la activación ___, que convierte un vector en una distribución de probabilidad que suma 1.",
    options: null,
    correctAnswer: "softmax",
    acceptedAnswers: [
      "softmax",
      "soft max",
      "soft-max",
      "funcion softmax",
      "función softmax",
    ],
    hint: "Es una versión «suave» de quedarse con el máximo.",
    feedback: {
      correct: "Softmax: eˣⁱ / Σ eˣʲ, probabilidades que suman 1.",
      incorrect: "Es softmax.",
    },
  },
  {
    topic: "Perceptrón",
    tier: 2,
    title: "La pareja de la sigmoide",
    type: "short",
    question:
      "¿Qué función de pérdida es la «compañera» natural de la sigmoide en clasificación binaria? (siglas en inglés)",
    options: null,
    correctAnswer: "BCE",
    acceptedAnswers: [
      "bce",
      "binary cross-entropy",
      "binary crossentropy",
      "binary cross entropy",
      "binary_crossentropy",
      "entropia cruzada binaria",
    ],
    hint: "Es una entropía cruzada, en su versión para dos clases.",
    feedback: {
      correct: "BCE (binary cross-entropy), pareja de la sigmoide.",
      incorrect: "Es BCE, la entropía cruzada binaria.",
    },
  },
  {
    topic: "Perceptrón",
    tier: 3,
    title: "El bucle",
    type: "mc",
    question: "¿En qué orden se repiten los pasos del bucle de entrenamiento?",
    options: [
      "A) update → loss → forward → backward",
      "B) backward → forward → update → loss",
      "C) forward → loss → backward → update",
      "D) loss → update → backward → forward",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "Primero hay que predecir para poder medir el error; corregir es lo último.",
    feedback: {
      correct:
        "Predecir, medir el error, calcular gradientes y actualizar pesos. Y vuelta a empezar.",
      incorrect: "El orden es forward → loss → backward → update.",
    },
  },
  {
    topic: "Perceptrón",
    tier: 3,
    title: "Datos con atípicos",
    type: "mc",
    question:
      "Tienes un problema de regresión con bastantes valores atípicos (outliers). ¿Qué pérdida es más robusta?",
    options: [
      "A) MSE, porque eleva los errores al cuadrado",
      "B) BCE, porque es la de la sigmoide",
      "C) CCE, porque reparte entre clases",
      "D) MAE, porque usa el valor absoluto del error",
    ],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "Elevar al cuadrado hace que un error grande pese muchísimo.",
    feedback: {
      correct:
        "MAE = mean(|ŷ − y|): no dispara la pérdida con los errores grandes.",
      incorrect: "MSE es sensible a outliers; la robusta es MAE.",
    },
  },
  {
    topic: "Perceptrón",
    tier: 3,
    title: "1958",
    type: "fill",
    question:
      "El perceptrón, la primera neurona artificial entrenable, lo presentó ___ en 1958.",
    options: null,
    correctAnswer: "Rosenblatt",
    acceptedAnswers: [
      "rosenblatt",
      "frank rosenblatt",
      "f. rosenblatt",
      "f rosenblatt",
    ],
    hint: "Es el primer hito de la línea temporal del tema; su apellido empieza por R.",
    feedback: {
      correct: "Frank Rosenblatt, 1958.",
      incorrect: "Fue Frank Rosenblatt (1958).",
    },
  },
  {
    topic: "Perceptrón",
    tier: 3,
    title: "¿Quién diseña las features?",
    type: "tf",
    question:
      "En deep learning, igual que en los enfoques «poco profundos», el humano diseña a mano las características y la red solo las combina.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "Recuerda qué define el humano en deep learning y qué aprende la red.",
    feedback: {
      correct:
        "En DL las características se aprenden dentro de la red; el humano define la arquitectura.",
      incorrect:
        "Es falso: en DL la red aprende las representaciones capa a capa.",
    },
  },

  // ---------------- Multicapa (2.2) ----------------
  {
    topic: "Multicapa",
    tier: 1,
    title: "La fuerza de la conexión",
    type: "mc",
    question:
      "En la analogía con la neurona biológica, ¿qué parte corresponde a los pesos wᵢ?",
    options: [
      "A) Las dendritas",
      "B) El axón",
      "C) El cuerpo celular (soma)",
      "D) Las sinapsis",
    ],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "Los pesos miden lo fuerte que es cada conexión entre neuronas.",
    feedback: {
      correct:
        "Sinapsis ↔ pesos: la fuerza de cada conexión, que es lo que se aprende.",
      incorrect:
        "Dendritas = entradas, soma = suma, axón = salida; los pesos son las sinapsis.",
    },
  },
  {
    topic: "Multicapa",
    tier: 1,
    title: "Sentido único",
    type: "tf",
    question:
      "En una red feedforward la información avanza en un único sentido, de la entrada a la salida, sin bucles.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "«Feed forward» = alimentar hacia delante.",
    feedback: {
      correct: "Así es: el perceptrón y el MLP son feedforward.",
      incorrect:
        "Es verdadero: sin realimentación, la señal solo va hacia delante.",
    },
  },
  {
    topic: "Multicapa",
    tier: 1,
    title: "Uno u otro",
    type: "fill",
    question:
      "El problema ___ («uno u otro, pero no ambos») no es linealmente separable.",
    options: null,
    correctAnswer: "XOR",
    acceptedAnswers: [
      "xor",
      "x-or",
      "or exclusivo",
      "o exclusivo",
      "o exclusiva",
    ],
    hint: "Es la «o exclusiva» de la lógica.",
    feedback: {
      correct:
        "XOR: (0,1) y (1,0) dan 1; (0,0) y (1,1) dan 0. Ninguna recta los separa.",
      incorrect: "Es el XOR (o exclusivo).",
    },
  },
  {
    topic: "Multicapa",
    tier: 1,
    title: "El error viaja atrás",
    type: "short",
    question:
      "¿Cómo se llama el algoritmo que propaga el error desde la salida hacia atrás para ajustar todos los pesos de un MLP?",
    options: null,
    correctAnswer: "backpropagation",
    acceptedAnswers: [
      "backpropagation",
      "backprop",
      "back propagation",
      "back-propagation",
      "retropropagacion",
      "retropropagacion del error",
      "propagacion hacia atras",
    ],
    hint: "Su nombre en inglés dice literalmente «propagar hacia atrás».",
    feedback: {
      correct:
        "Backpropagation (retropropagación), generalización de la regla delta.",
      incorrect: "Es backpropagation (retropropagación).",
    },
  },
  {
    topic: "Multicapa",
    tier: 2,
    title: "Un paso de la regla delta",
    type: "mc",
    question:
      "Regla delta Δw = η · (d − y) · x, con η = 0,1, salida deseada d = 1, salida real y = 0 y entrada x = 1. ¿Cuánto vale Δw?",
    options: ["A) 0,1", "B) 0", "C) −0,1", "D) 1"],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "Primero calcula el error (d − y) y luego multiplica.",
    feedback: {
      correct: "Δw = 0,1 · (1 − 0) · 1 = 0,1: el peso sube un poco.",
      incorrect: "Δw = 0,1 · (1 − 0) · 1 = 0,1.",
    },
  },
  {
    topic: "Multicapa",
    tier: 2,
    title: "¿Hacia delante o con memoria?",
    type: "tf",
    question:
      "En una red recurrente la salida de la capa i va solo a la capa i+1, sin ninguna realimentación.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "¿Qué tipo de red mantiene un estado interno (memoria)?",
    feedback: {
      correct:
        "Eso describe una feedforward; las recurrentes tienen salidas que vuelven atrás.",
      incorrect:
        "Es falso: eso es una feedforward. La recurrente tiene realimentación y estado.",
    },
  },
  {
    topic: "Multicapa",
    tier: 2,
    title: "Sin error, sin cambio",
    type: "fill",
    question:
      "En la regla delta, si el error (d − y) vale ___, el peso no cambia.",
    options: null,
    correctAnswer: "0",
    acceptedAnswers: ["0", "cero", "0,0", "0.0"],
    hint: "Si la neurona ya acierta, no hay nada que corregir.",
    feedback: {
      correct: "Error 0 → Δw = 0: la neurona ya acierta.",
      incorrect: "Es 0: si d = y, el producto se anula.",
    },
  },
  {
    topic: "Multicapa",
    tier: 2,
    title: "Siglas",
    type: "short",
    question: "¿Cuáles son las siglas en inglés del perceptrón multicapa?",
    options: null,
    correctAnswer: "MLP",
    acceptedAnswers: [
      "mlp",
      "multilayer perceptron",
      "multi-layer perceptron",
      "multi layer perceptron",
    ],
    hint: "Traduce «perceptrón multicapa» al inglés y quédate con las iniciales.",
    feedback: {
      correct: "MLP: Multi-Layer Perceptron.",
      incorrect: "Es MLP (Multi-Layer Perceptron).",
    },
  },
  {
    topic: "Multicapa",
    tier: 3,
    title: "Romper el límite",
    type: "mc",
    question:
      "¿Qué permite al MLP resolver problemas como el XOR, que el perceptrón simple no puede?",
    options: [
      "A) Usar una tasa de aprendizaje más alta",
      "B) Capas ocultas con activaciones no lineales que transforman el espacio",
      "C) Tener más entradas que el perceptrón simple",
      "D) Eliminar el sesgo de todas las neuronas",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "La solución del tema consiste en añadir algo entre la entrada y la salida.",
    feedback: {
      correct:
        "Las capas ocultas transforman el espacio hasta que el problema sí es separable.",
      incorrect: "La clave son las capas ocultas con activación no lineal.",
    },
  },
  {
    topic: "Multicapa",
    tier: 3,
    title: "Clasificar redes",
    type: "mc",
    question: "Según sus conexiones, ¿qué es una red ACON?",
    options: [
      "A) Una red con una subred distinta para cada clase",
      "B) Una red en la que cada neurona solo ve una región de la entrada",
      "C) Una sola red que reconoce todas las clases",
      "D) Una red con realimentación y memoria",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "Las siglas vienen de «All Class in One Network».",
    feedback: {
      correct:
        "ACON = All Class in One Network; OCON tiene una subred por clase.",
      incorrect:
        "ACON = All Class in One Network: todas las clases en una red.",
    },
  },
  {
    topic: "Multicapa",
    tier: 3,
    title: "Cualquier función",
    type: "fill",
    question:
      "Con suficientes neuronas ocultas, un MLP puede aproximar cualquier función: por eso se dice que es un aproximador ___.",
    options: null,
    correctAnswer: "universal",
    acceptedAnswers: ["universal", "universales", "universal de funciones"],
    hint: "Si vale para cualquier función, vale para todas.",
    feedback: {
      correct: "Aproximador universal: la base teórica de las redes profundas.",
      incorrect: "Es «aproximador universal».",
    },
  },
  {
    topic: "Multicapa",
    tier: 3,
    title: "¿Cuantas más, mejor?",
    type: "tf",
    question: "Añadir más capas a una red siempre mejora el resultado.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "Más profundidad también tiene un precio a la hora de entrenar.",
    feedback: {
      correct:
        "Más capas permiten problemas más complejos, pero no siempre mejoran y cuestan más de entrenar.",
      incorrect:
        "Es falso: no siempre mejora, y una red más profunda es más difícil de entrenar.",
    },
  },

  // ---------------- Entrenamiento (2.3) ----------------
  {
    topic: "Entrenamiento",
    tier: 1,
    title: "La brújula",
    type: "mc",
    question: "¿Hacia dónde apunta el gradiente ∇L de la pérdida?",
    options: [
      "A) Hacia el mínimo global de la pérdida",
      "B) Siempre hacia el origen de coordenadas",
      "C) Hacia donde la pérdida crece más rápido",
      "D) En una dirección elegida al azar",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "Por eso, para bajar, damos el paso con el signo contrario.",
    feedback: {
      correct: "∇L apunta al máximo ascenso; para bajar seguimos −∇L.",
      incorrect:
        "El gradiente señala la dirección de máximo ascenso; bajamos por −∇L.",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 1,
    title: "Paso y pasada",
    type: "tf",
    question:
      "Una iteración es una pasada completa por todos los datos de entrenamiento.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "Distingue entre un paso (un batch) y recorrer el dataset entero.",
    feedback: {
      correct:
        "Eso es una época; una iteración es un solo paso (un batch → una actualización).",
      incorrect:
        "Es falso: eso es una época. Una iteración es un paso con un batch.",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 1,
    title: "El tamaño del paso",
    type: "fill",
    question:
      "La regla de actualización es w ← w − ___ · ∇L, donde ese símbolo griego es el learning rate.",
    options: null,
    correctAnswer: "η",
    acceptedAnswers: ["η", "eta", "lr", "learning rate", "tasa de aprendizaje"],
    hint: "Es una letra griega que se parece a una «n» con cola.",
    feedback: {
      correct: "η (eta), el learning rate: cuánto nos movemos en cada paso.",
      incorrect: "Es η (eta), el learning rate.",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 1,
    title: "El de por defecto",
    type: "short",
    question:
      "¿Qué optimizador combina momentum y paso adaptativo por peso, y es el punto de partida por defecto en la mayoría de proyectos?",
    options: null,
    correctAnswer: "Adam",
    acceptedAnswers: ["adam", "el adam", "optimizador adam", "adam optimizer"],
    hint: "Su nombre es también un nombre propio de persona (Kingma & Ba, 2015).",
    feedback: {
      correct: "Adam: momentum + paso adaptativo. Un buen inicio: Adam(1e-3).",
      incorrect: "Es Adam.",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 2,
    title: "Contar pasos",
    type: "mc",
    question:
      "Con 6 000 ejemplos y un batch size de 200, ¿cuántas iteraciones tiene una época?",
    options: ["A) 200", "B) 6 000", "C) 60", "D) 30"],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "Divide el número de ejemplos entre los que entran en cada paso.",
    feedback: {
      correct: "6 000 / 200 = 30 iteraciones por época.",
      incorrect: "6 000 / 200 = 30.",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 2,
    title: "Zancadas de gigante",
    type: "tf",
    question:
      "Si el learning rate es demasiado grande, la pérdida puede rebotar de un lado a otro del valle o incluso crecer (divergir).",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Imagina dar pasos enormes en una ladera estrecha.",
    feedback: {
      correct:
        "Con η demasiado grande se rebota o se diverge (la pérdida puede llegar a NaN).",
      incorrect:
        "Es verdadero: pasos enormes rebotan por las paredes o divergen.",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 2,
    title: "Un paso cuesta abajo",
    type: "fill",
    question:
      "Un paso de descenso del gradiente con w = 2, ∇L = 4 y η = 0,1. El nuevo peso es w = ___.",
    options: null,
    correctAnswer: "1,6",
    acceptedAnswers: ["1,6", "1.6", "1,60", "1.60"],
    hint: "Aplica w ← w − η·∇L.",
    feedback: {
      correct: "2 − 0,1 · 4 = 2 − 0,4 = 1,6.",
      incorrect: "w = 2 − 0,1 · 4 = 1,6.",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 2,
    title: "Un puñado por paso",
    type: "short",
    question:
      "¿Cómo se llama la estrategia que usa un puñado de ejemplos (32, 64, 128…) en cada actualización de pesos?",
    options: null,
    correctAnswer: "mini-batch",
    acceptedAnswers: [
      "mini-batch",
      "minibatch",
      "mini batch",
      "mini-lote",
      "minilote",
      "mini lote",
      "mini-batches",
    ],
    hint: "Ni el lote completo ni un solo ejemplo: un lote pequeño.",
    feedback: {
      correct:
        "Mini-batch: el equilibrio entre estabilidad, velocidad y memoria.",
      incorrect: "Es mini-batch (mini-lote).",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 3,
    title: "La bola que rueda",
    type: "mc",
    question: "¿Qué aporta el momentum al descenso del gradiente?",
    options: [
      "A) Acumula una velocidad con los pasos anteriores, que reduce el zigzag y acelera",
      "B) Da a cada peso un learning rate propio según sus gradientes",
      "C) Apaga al azar algunas neuronas en cada paso",
      "D) Calcula el gradiente exacto con todo el dataset",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "Piensa en una bola pesada que gana inercia cuesta abajo.",
    feedback: {
      correct:
        "v ← β·v − η·∇L: la inercia cancela el zigzag y acelera en la dirección buena.",
      incorrect:
        "El momentum acumula velocidad (inercia). El paso por peso es RMSProp.",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 3,
    title: "Calentar motores",
    type: "mc",
    question:
      "En la programación del learning rate, ¿en qué consiste el warmup?",
    options: [
      "A) Mantener η fijo durante todo el entrenamiento",
      "B) Arrancar con η pequeño y subirlo al principio",
      "C) Bajar η siguiendo una curva de coseno",
      "D) Multiplicar η por 10 cuando la pérdida se estanca",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "«Warm up» = calentar antes de ir a tope. Es clave en Transformers.",
    feedback: {
      correct: "Warmup: empezar pequeñito y subir al inicio.",
      incorrect: "Warmup = arrancar con η pequeño y subirlo al principio.",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 3,
    title: "Un paso por peso",
    type: "fill",
    question:
      "El método adaptativo ___ da a cada peso su propio tamaño de paso según cómo de grandes han sido sus gradientes; Adam lo combina con momentum.",
    options: null,
    correctAnswer: "RMSProp",
    acceptedAnswers: ["rmsprop", "rms prop", "rms-prop", "adagrad", "ada grad"],
    hint: "Su nombre lleva las siglas de la media cuadrática (RMS).",
    feedback: {
      correct:
        "RMSProp (y AdaGrad): paso más corto a los pesos con gradientes grandes.",
      incorrect: "Es RMSProp (AdaGrad también es adaptativo).",
    },
  },
  {
    topic: "Entrenamiento",
    tier: 3,
    title: "Un solo ejemplo",
    type: "tf",
    question:
      "El SGD estocástico, que usa un único ejemplo por paso, da un gradiente exacto y una bajada muy estable.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "¿Cuánto representa un solo ejemplo a todo el dataset?",
    feedback: {
      correct: "Un ejemplo por paso es rapidísimo pero muy ruidoso: zigzaguea.",
      incorrect:
        "Es falso: el gradiente exacto y estable es el del lote completo; el SGD es ruidoso.",
    },
  },

  // ---------------- Regularización (2.4) ----------------
  {
    topic: "Regularización",
    tier: 1,
    title: "El que se empolla las respuestas",
    type: "mc",
    question: "¿Qué describe mejor el sobreajuste (overfitting)?",
    options: [
      "A) Error alto en entrenamiento y en datos nuevos",
      "B) Error muy bajo en entrenamiento pero alto con datos nuevos",
      "C) Error bajo tanto en entrenamiento como en datos nuevos",
      "D) La pérdida crece desde la primera época",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "Recuerda al estudiante que saca un 10 en el simulacro y se hunde en el examen real.",
    feedback: {
      correct:
        "Borda el entrenamiento y falla con datos nuevos: ha memorizado.",
      incorrect:
        "Overfitting = entrenamiento casi perfecto, datos nuevos mal. Esa brecha es el síntoma.",
    },
  },
  {
    topic: "Regularización",
    tier: 1,
    title: "Regla de oro",
    type: "tf",
    question:
      "El conjunto de test se usa una sola vez, al final, para tener una estimación honesta de la generalización.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "¿Qué pasa si ajustas el modelo mirando el test?",
    feedback: {
      correct:
        "El test no se toca hasta el final; si ajustas contra él, deja de ser honesto.",
      incorrect: "Es verdadero: el test se toca una sola vez, al final.",
    },
  },
  {
    topic: "Regularización",
    tier: 1,
    title: "Apagar neuronas",
    type: "fill",
    question:
      "La técnica ___ apaga al azar una fracción de las neuronas en cada paso de entrenamiento.",
    options: null,
    correctAnswer: "dropout",
    acceptedAnswers: ["dropout", "drop-out", "drop out"],
    hint: "En inglés, «dejar caer» o «abandonar».",
    feedback: {
      correct:
        "Dropout: la red no puede depender de ninguna neurona en concreto.",
      incorrect: "Es dropout.",
    },
  },
  {
    topic: "Regularización",
    tier: 1,
    title: "Parar a tiempo",
    type: "short",
    question:
      "¿Cómo se llama (en inglés) la técnica que detiene el entrenamiento cuando el error de validación deja de mejorar?",
    options: null,
    correctAnswer: "early stopping",
    acceptedAnswers: [
      "early stopping",
      "earlystopping",
      "early-stopping",
      "parada temprana",
      "parada anticipada",
    ],
    hint: "Dos palabras: «temprano» y «parar».",
    feedback: {
      correct:
        "Early stopping: barata y muy efectiva; solo decide cuándo parar.",
      incorrect: "Es early stopping (parada temprana).",
    },
  },
  {
    topic: "Regularización",
    tier: 2,
    title: "Diagnóstico de la red A",
    type: "mc",
    question:
      "Una red da 99 % de acierto en entrenamiento y 74 % en validación, y la pérdida de validación lleva 10 épocas subiendo. ¿Diagnóstico?",
    options: [
      "A) Underfitting: le falta capacidad",
      "B) Va bien: hay que entrenar más épocas",
      "C) Overfitting: está memorizando",
      "D) El learning rate es demasiado pequeño",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "Fíjate en la brecha entre train y validación y hacia dónde va la validación.",
    feedback: {
      correct: "Brecha de 25 puntos y validación empeorando: overfitting.",
      incorrect:
        "Es overfitting: train casi perfecto y validación cada vez peor.",
    },
  },
  {
    topic: "Regularización",
    tier: 2,
    title: "Dos sabores",
    type: "tf",
    question:
      "La regularización L1 tiende a llevar a cero los pesos poco útiles (modelos dispersos), mientras que L2 los encoge pero casi nunca los deja en cero exacto.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Compara cómo empuja cada una: con la misma fuerza a todos o en proporción al peso.",
    feedback: {
      correct:
        "L1 (signo) empuja igual a todos y anula los poco útiles; L2 (2λw) encoge sin anular.",
      incorrect:
        "Es verdadero: L1 da modelos dispersos; L2, pesos pequeños y repartidos.",
    },
  },
  {
    topic: "Regularización",
    tier: 2,
    title: "El reescalado",
    type: "fill",
    question:
      "Con dropout p = 0,5 (inverted dropout), durante el entrenamiento las neuronas que siguen vivas se multiplican por ___.",
    options: null,
    correctAnswer: "2",
    acceptedAnswers: ["2", "dos", "x2", "×2", "2,0", "2.0"],
    hint: "El factor es 1 / (1 − p).",
    feedback: {
      correct:
        "1 / (1 − 0,5) = 2: así la activación media es igual en entrenamiento y en test.",
      incorrect: "1 / (1 − 0,5) = 2.",
    },
  },
  {
    topic: "Regularización",
    tier: 2,
    title: "Afinar",
    type: "short",
    question:
      "¿Qué conjunto de datos se usa para elegir hiperparámetros y vigilar el overfitting durante el entrenamiento?",
    options: null,
    correctAnswer: "validación",
    acceptedAnswers: [
      "validacion",
      "validación",
      "conjunto de validacion",
      "el de validacion",
      "validation",
      "val",
    ],
    hint: "Ni el que ajusta los pesos ni el que se toca una sola vez al final.",
    feedback: {
      correct: "El de validación (~15 %): para afinar.",
      incorrect: "Es el de validación.",
    },
  },
  {
    topic: "Regularización",
    tier: 3,
    title: "Diagnóstico de la red B",
    type: "mc",
    question:
      "Otra red da 68 % en entrenamiento y 66 % en validación; las dos curvas se aplanan juntas, muy arriba. ¿Qué harías?",
    options: [
      "A) Añadir dropout y L2",
      "B) Parar antes con early stopping",
      "C) Usar el test para ajustar hiperparámetros",
      "D) Dar más capacidad al modelo y regularizar menos",
    ],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "Sin brecha pero con mal acierto en ambas: ¿sesgo o varianza?",
    feedback: {
      correct:
        "Underfitting (sesgo alto): más capacidad, menos regularización.",
      incorrect:
        "Es underfitting: hace falta más capacidad, no más regularización.",
    },
  },
  {
    topic: "Regularización",
    tier: 3,
    title: "El regularizador definitivo",
    type: "mc",
    question:
      "Según el tema, ¿cuál es el regularizador más potente cuando es posible usarlo?",
    options: [
      "A) Conseguir más datos",
      "B) Subir el learning rate",
      "C) Añadir más capas",
      "D) Entrenar más épocas",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "Reduce la varianza sin quitar capacidad a la red.",
    feedback: {
      correct: "Más datos reducen la varianza sin sacrificar capacidad.",
      incorrect: "El mejor regularizador es conseguir más datos.",
    },
  },
  {
    topic: "Regularización",
    tier: 3,
    title: "Sesgo y…",
    type: "fill",
    question:
      "El underfitting corresponde a un sesgo alto; el overfitting, a una ___ alta.",
    options: null,
    correctAnswer: "varianza",
    acceptedAnswers: ["varianza", "la varianza", "variance"],
    hint: "Es el otro lado del compromiso central del tema.",
    feedback: {
      correct:
        "Varianza alta: el modelo cambia mucho con cada muestra y memoriza el ruido.",
      incorrect: "Es varianza: el compromiso sesgo–varianza.",
    },
  },
  {
    topic: "Regularización",
    tier: 3,
    title: "Dropout en test",
    type: "tf",
    question:
      "En test, con dropout, se siguen apagando neuronas al azar en cada predicción.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "Dropout solo está activo en una de las dos fases.",
    feedback: {
      correct:
        "En test todas las neuronas están activas; el dropout solo actúa al entrenar.",
      incorrect:
        "Es falso: en test todas las neuronas vuelven a estar activas.",
    },
  },
];

// === TRAMOS DE LA BAJADA: se asignan por posición en la partida ===
var ROOMS = {
  s1: {
    room: "&#127956; LA CIMA",
    narrative:
      "La cordada despierta en la cumbre, a 4 000 metros. El viento arrecia y la pérdida está en lo más alto. Hay que bajar al valle paso a paso.",
  },
  s2: {
    room: "&#127787; LADERA DE NIEBLA",
    narrative:
      "La niebla lo cubre todo. Solo notas la pendiente bajo las botas: cada paso, cuesta abajo, siguiendo la inclinación.",
  },
  A: {
    room: "&#129482; CORREDOR DE GRIETAS",
    narrative:
      "Grietas azules cortan el glaciar. Un paso demasiado largo y caes; uno demasiado corto y no llegas nunca.",
  },
  B: {
    room: "&#127788; ARISTA DEL VIENTO",
    narrative:
      "Una cresta estrecha entre dos abismos. El viento empuja de lado y la inercia de la cordada te mantiene en la línea.",
  },
  s3: {
    room: "&#128293; REFUGIO DEL COLLADO",
    narrative:
      "Una cabaña de piedra a media ladera. Chimenea encendida, mapas en la mesa y el libro de ruta de otras expediciones.",
  },
  C: {
    room: "&#9928; FRENTE DE TORMENTA",
    narrative:
      "Una tormenta se echa encima. Quien sigue cada ráfaga se pierde: la tormenta es el sobreajuste, y solo la cruza quien no persigue el ruido.",
  },
  D: {
    room: "&#127794; BOSQUE DEL ATAJO",
    narrative:
      "Un sendero entre pinos promete un atajo. Las huellas de antes parecen un camino… o solo un recuerdo memorizado.",
  },
  s4: {
    room: "&#9978; CAMPAMENTO BASE",
    narrative:
      "Ya se ven las tiendas y el humo de la hoguera. Tres pasos más y la expedición llegará al valle: el mínimo de la pérdida.",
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
  q.room = "&#127956; " + q.topic.toUpperCase();
  q.narrative = "Banco de preguntas · " + q.topic + " · nivel " + q.tier;
});

// === PHRASES (16 finales) ===
// índice = hash(nombre)*4 + ruta: 0 = Grietas+Tormenta, 1 = Grietas+Bosque, 2 = Arista+Tormenta, 3 = Arista+Bosque
var PHRASES = [
  "Ni un paso demasiado largo ni uno demasiado corto: cruzaste las grietas y la tormenta con el learning rate justo.",
  "Saltaste las grietas y no te dejaste engañar por el atajo. El valle te esperaba abajo.",
  "La inercia te sostuvo en la arista y la tormenta no te desvió. Momentum puro.",
  "Del viento de la cresta al bosque del atajo: bajaste sin memorizar huellas, generalizando cada paso.",
  "Siguiendo −∇L, paso a paso, la cordada ha llegado al valle. Pérdida mínima alcanzada.",
  "Cada grieta fue un error corregido con la regla delta. Has bajado entera la montaña.",
  "Bajaste como Adam: con inercia y con un paso a la medida de cada ladera.",
  "No perseguiste el ruido ni las huellas viejas. Eso es generalizar: el valle es tuyo.",
  "En la niebla solo se nota la pendiente… y tú supiste leerla. Campamento base alcanzado.",
  "La cordada cruzó el XOR del glaciar gracias a sus capas ocultas. ¡Cumbre y valle!",
  "La tormenta del sobreajuste quedó atrás: paraste a tiempo y bajaste por el camino bueno.",
  "Un paso, una iteración; la montaña entera, una época. Has completado la expedición.",
  "Del perceptrón en la cima al MLP en el valle: el Tema 2 entero en una sola bajada.",
  "Ni sesgo ni varianza: la cordada bajó justo por el centro de la U.",
  "Como un avión que aterriza: zancadas arriba, pasitos al final. Bienvenido/a al valle.",
  "Sin mapa del paisaje completo y solo con la pendiente local, has encontrado el mínimo. Expedición GRADIENTE completada.",
];
