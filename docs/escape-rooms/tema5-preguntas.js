// === REFERENCE_TEXT (orientación, sin respuestas directas) ===
var REFERENCE_TEXT = [
  "===================================",
  "  EXPEDIENTE DE REFERENCIA · TEMA 5",
  "===================================",
  "",
  "5.1 VALIDAR BIEN",
  "  - Tres conjuntos: uno para ajustar los pesos, otro",
  "    para tomar decisiones (hiperparámetros, umbral,",
  "    parar a tiempo) y otro para la nota final.",
  "  - El conjunto final se mira una sola vez. Si decides",
  "    mirándolo, su número se vuelve optimista.",
  "  - Fuga: el modelo ve durante el entrenamiento algo que",
  "    no tendría en producción (preprocesar antes de",
  "    separar, el mismo sujeto a ambos lados, barajar el",
  "    tiempo, variables que solo existen a posteriori).",
  "  - Remedio: separa primero; todo lo que «aprende» de",
  "    los datos se ajusta solo con el entrenamiento.",
  "  - Validación cruzada: conservar la proporción de",
  "    clases, agrupar por sujeto o respetar el tiempo.",
  "    Resultado: media ± dispersión.",
  "",
  "5.1 MÉTRICAS DE CLASIFICACIÓN",
  "  - Matriz de confusión: aciertos en la diagonal;",
  "    fuera, la falsa alarma y lo que se escapa.",
  "  - Accuracy = aciertos / total. Con clases muy",
  "    desbalanceadas engaña: compárala siempre con la",
  "    línea base (predecir la clase mayoritaria).",
  "  - Precision: ¿me fío de mis alarmas?",
  "  - Recall: ¿se me escapa algún positivo?",
  "  - F1: media armónica de las dos.",
  "",
  "5.1 UMBRAL, CURVAS Y REGRESIÓN",
  "  - El modelo da una probabilidad; el umbral decide.",
  "    Moverlo reparte precision y recall.",
  "  - ROC: cada punto es un umbral. AUC resume todos.",
  "  - Con positivos muy raros, mira también la curva",
  "    precision-recall.",
  "  - Regresión: error absoluto medio, raíz del error",
  "    cuadrático medio (castiga los errores grandes) y",
  "    fracción de variabilidad explicada.",
  "",
  "5.2 DEL CÓDIGO AL CASO",
  "  - Keras: compile (optimizador, pérdida, métricas),",
  "    fit (entrenar), evaluate (medir), predict.",
  "  - Contra el sobreajuste: dropout, L2 y parar cuando",
  "    la validación deja de mejorar.",
  "  - Clase rara: repondera la pérdida o mueve el umbral.",
  "  - La métrica se elige según qué error es más caro.",
  "",
].join("\n");

// === QUESTION BANK: 4 temas x 12 (4 fácil + 4 medio + 4 difícil) ===
var QUESTION_BANK = [
  // ---------------- Validación ----------------
  {
    topic: "Validación",
    tier: 1,
    title: "Tres conjuntos",
    type: "mc",
    question: "¿Para qué se usa el conjunto de validación?",
    options: [
      "A) Para que el descenso del gradiente ajuste los pesos",
      "B) Para decidir hiperparámetros, arquitectura o umbral",
      "C) Para dar la nota final del modelo el último día",
      "D) Para duplicar los ejemplos de la clase rara",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "Hay un conjunto para ajustar, otro para decidir y otro para la nota final.",
    feedback: {
      correct:
        "Validación = decidir (hiperparámetros, arquitectura, early stopping, umbral). Se usa muchas veces.",
      incorrect:
        "Train ajusta los pesos, validación sirve para decidir y test da la estimación final.",
    },
  },
  {
    topic: "Validación",
    tier: 1,
    title: "Prueba intocable",
    type: "tf",
    question:
      "El conjunto de test se puede consultar tantas veces como haga falta para elegir el mejor modelo.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "Recuerda la regla de oro sobre las decisiones tomadas mirando el test.",
    feedback: {
      correct:
        "Falso: si decides mirando el test, deja de ser test y su número se vuelve optimista.",
      incorrect:
        "Es falso: el test es intocable hasta el final y se mira una sola vez.",
    },
  },
  {
    topic: "Validación",
    tier: 1,
    title: "Prueba contaminada",
    type: "fill",
    question:
      "Cuando el modelo recibe durante el entrenamiento información que no tendría en producción, hay una ___ de datos (data leakage).",
    options: null,
    correctAnswer: "fuga",
    acceptedAnswers: [
      "fuga",
      "filtración",
      "filtracion",
      "leakage",
      "fuga de datos",
      "data leakage",
    ],
    hint: "Es como si la respuesta se colara por una grieta en el entrenamiento.",
    feedback: {
      correct:
        "Fuga de datos: la métrica sale brillante y el modelo falla al desplegarlo.",
      incorrect: "Se llama fuga de datos (data leakage).",
    },
  },
  {
    topic: "Validación",
    tier: 1,
    title: "Proporción conservada",
    type: "short",
    question:
      "¿Cómo se llama la validación cruzada en la que cada fold conserva la proporción de clases? (una palabra)",
    options: null,
    correctAnswer: "estratificada",
    acceptedAnswers: [
      "estratificada",
      "estratificado",
      "stratified",
      "stratifiedkfold",
      "k-fold estratificado",
      "validacion cruzada estratificada",
    ],
    hint: "Imprescindible con desbalanceo: cada fold es una miniatura del dataset completo.",
    feedback: {
      correct:
        "Estratificada (StratifiedKFold): imprescindible con desbalanceo.",
      incorrect: "Es la validación cruzada estratificada (StratifiedKFold).",
    },
  },
  {
    topic: "Validación",
    tier: 2,
    title: "Escalado sospechoso",
    type: "mc",
    question:
      "Un equipo aplica StandardScaler a todo el dataset y después separa train y test. ¿Qué ha pasado?",
    options: [
      "A) Nada: escalar antes o después da exactamente igual",
      "B) El scaler debía ajustarse con el test, no con el train",
      "C) Fuga: la media y la desviación incluyen el test",
      "D) Que el escalado solo sirve para redes convolucionales",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "¿De qué datos salen la media y la desviación que usa el scaler?",
    feedback: {
      correct:
        "Fuga: el test ha influido en el preprocesado. Se ajusta el scaler solo con el train.",
      incorrect:
        "Es una fuga: la media y la desviación se calcularon también con el test.",
    },
  },
  {
    topic: "Validación",
    tier: 2,
    title: "Mirar al futuro",
    type: "tf",
    question:
      "En una predicción de ventas diarias, hacer k-fold barajado sobre tres años de histórico deja que el modelo entrene con el futuro.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Al barajar, ¿qué días pueden acabar en entrenamiento y cuáles en validación?",
    feedback: {
      correct:
        "Verdadero: con series temporales se valida siempre «hacia delante».",
      incorrect:
        "Es verdadero: barajar mezcla días futuros en el entrenamiento.",
    },
  },
  {
    topic: "Validación",
    tier: 2,
    title: "Mismo sospechoso, dos fotos",
    type: "fill",
    question:
      "Hay 3.000 radiografías de 500 pacientes. Para evitar la fuga, todas las imágenes de un mismo ___ deben ir al mismo lado del split.",
    options: null,
    correctAnswer: "paciente",
    acceptedAnswers: [
      "paciente",
      "pacientes",
      "el paciente",
      "sujeto",
      "persona",
    ],
    hint: "Varias imágenes comparten algo que el modelo podría reconocer.",
    feedback: {
      correct:
        "Split por paciente (GroupKFold): si no, el modelo reconoce al paciente y no la enfermedad.",
      incorrect:
        "Por paciente: todas sus imágenes en el mismo lado (GroupKFold).",
    },
  },
  {
    topic: "Validación",
    tier: 2,
    title: "Cadena de custodia",
    type: "mc",
    question:
      "¿Qué herramienta de scikit-learn vuelve a ajustar el escalado dentro de cada fold para que el test no se filtre?",
    options: [
      "A) Pipeline",
      "B) GroupKFold",
      "C) class_weight",
      "D) roc_auc_score",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "Encadena el preprocesado y el modelo en un solo objeto.",
    feedback: {
      correct: "Pipeline (make_pipeline): imposible filtrar el test.",
      incorrect:
        "Es Pipeline: encadena StandardScaler y el modelo y los reajusta en cada fold.",
    },
  },
  {
    topic: "Validación",
    tier: 3,
    title: "Veinte intentos",
    type: "mc",
    question:
      "Un equipo prueba 20 arquitecturas, se queda con la de mejor accuracy en test y publica ese número. ¿Qué problema hay?",
    options: [
      "A) Ninguno: el test nunca se usó para entrenar los pesos",
      "B) Que 20 arquitecturas son pocas para encontrar la mejor",
      "C) Que el accuracy no sirve para comparar arquitecturas",
      "D) El test eligió el modelo: el número publicado es optimista",
    ],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "No hay trampa en el código, pero ¿para qué se ha usado el test?",
    feedback: {
      correct:
        "20 intentos sobre el test lo convierten en validación. Hay que elegir con validación.",
      incorrect:
        "El test ha decidido qué modelo publicar, así que su número ya no es una estimación honesta.",
    },
  },
  {
    topic: "Validación",
    tier: 3,
    title: "La llamada delatora",
    type: "tf",
    question:
      "Un modelo de abandono de clientes que usa la variable «llamadas al departamento de bajas» tiene fuga de datos.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "¿Cuándo llama alguien al departamento de bajas?",
    feedback: {
      correct:
        "Verdadero: es una variable posterior a la etiqueta (target leakage); el modelo solo lee la respuesta.",
      incorrect:
        "Es verdadero: quien llama a bajas ya ha decidido irse. Hay que quitar esa variable.",
    },
  },
  {
    topic: "Validación",
    tier: 3,
    title: "Media y algo más",
    type: "fill",
    question:
      "Una validación cruzada da 0,84 ± 0,01. El 0,01 es la ___ entre folds y dice cuánto fiarte del resultado.",
    options: null,
    correctAnswer: "desviación",
    acceptedAnswers: [
      "desviación",
      "desviacion",
      "desviación típica",
      "desviacion tipica",
      "desviación estándar",
      "desviacion estandar",
      "dispersión",
      "dispersion",
    ],
    hint: "El resultado se da como media ± …",
    feedback: {
      correct: "Media ± desviación: la dispersión indica cuánto fiarte.",
      incorrect: "Es la desviación (la dispersión entre folds).",
    },
  },
  {
    topic: "Validación",
    tier: 3,
    title: "Del pasado al futuro",
    type: "short",
    question:
      "¿Qué clase de scikit-learn parte una serie temporal entrenando con el pasado y validando con lo que viene después?",
    options: null,
    correctAnswer: "TimeSeriesSplit",
    acceptedAnswers: [
      "timeseriessplit",
      "time series split",
      "timeseries split",
      "timeseriessplit()",
      "sklearn.model_selection.timeseriessplit",
    ],
    hint: "Es la opción «temporal» de la diapositiva de k-fold, junto a las variantes por clases y por grupos.",
    feedback: {
      correct: "TimeSeriesSplit: nunca se valida hacia atrás.",
      incorrect: "Es TimeSeriesSplit.",
    },
  },

  // ---------------- Clasificación ----------------
  {
    topic: "Clasificación",
    tier: 1,
    title: "Inocente acusado",
    type: "mc",
    question: "En la matriz de confusión, ¿qué es un falso positivo (FP)?",
    options: [
      "A) Un negativo real que el modelo marca como positivo",
      "B) Un positivo real que el modelo marca como negativo",
      "C) Un positivo real que el modelo marca como positivo",
      "D) Un negativo real que el modelo marca como negativo",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "«Falso» = el modelo se equivoca; «positivo» = lo que dijo el modelo.",
    feedback: {
      correct:
        "FP = falsa alarma: dices que sí cuando era no. En este caso, un inocente acusado.",
      incorrect:
        "El FP es una falsa alarma: era negativo y el modelo dijo positivo.",
    },
  },
  {
    topic: "Clasificación",
    tier: 1,
    title: "Un 99 % sospechoso",
    type: "tf",
    question:
      "Con clases muy desbalanceadas, un accuracy alto garantiza que el modelo es útil.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "Piensa en un modelo que siempre predice la clase mayoritaria.",
    feedback: {
      correct:
        "Falso: el accuracy alto puede venir solo de la clase mayoritaria.",
      incorrect:
        "Es falso: con desbalanceo, el accuracy miente. Hay que mirar precision y recall.",
    },
  },
  {
    topic: "Clasificación",
    tier: 1,
    title: "La fórmula de la precision",
    type: "fill",
    question: "La precision se calcula como TP / (TP + ___).",
    options: null,
    correctAnswer: "FP",
    acceptedAnswers: ["fp", "falsos positivos", "falso positivo", "f.p."],
    hint: "Entre todo lo que el modelo marcó como positivo, ¿qué no lo era?",
    feedback: {
      correct: "TP / (TP + FP): de lo que marqué como positivo, cuánto lo era.",
      incorrect: "Es FP: precision = TP / (TP + FP).",
    },
  },
  {
    topic: "Clasificación",
    tier: 1,
    title: "Otro nombre",
    type: "short",
    question:
      "¿Con qué otro nombre se conoce el recall, sobre todo en medicina? (una palabra)",
    options: null,
    correctAnswer: "sensibilidad",
    acceptedAnswers: [
      "sensibilidad",
      "sensitivity",
      "tpr",
      "tasa de verdaderos positivos",
    ],
    hint: "En medicina se habla de este término junto con la «especificidad».",
    feedback: {
      correct: "Sensibilidad = recall = TP / (TP + FN).",
      incorrect: "Es la sensibilidad.",
    },
  },
  {
    topic: "Clasificación",
    tier: 2,
    title: "Expediente de 1.000 transacciones",
    type: "mc",
    question:
      "Fraude: TP = 40, FP = 60, FN = 10, TN = 890 (1.000 transacciones). ¿Cuánto vale el accuracy?",
    options: ["A) 0,40", "B) 0,80", "C) 0,93", "D) 0,95"],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "Aciertos (la diagonal) entre el total.",
    feedback: {
      correct: "(40 + 890) / 1.000 = 0,93.",
      incorrect: "Accuracy = (TP + TN) / total = (40 + 890) / 1.000 = 0,93.",
    },
  },
  {
    topic: "Clasificación",
    tier: 2,
    title: "Sin mirar a la mayoría",
    type: "tf",
    question:
      "Ni la precision ni el recall usan los verdaderos negativos (TN), y por eso no se dejan engañar por la clase mayoritaria.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Repasa las dos fórmulas: ¿aparece TN en alguna?",
    feedback: {
      correct:
        "Verdadero: TP/(TP+FP) y TP/(TP+FN) solo miran la clase positiva.",
      incorrect: "Es verdadero: ninguna de las dos fórmulas incluye TN.",
    },
  },
  {
    topic: "Clasificación",
    tier: 2,
    title: "¿Me fío de las alarmas?",
    type: "fill",
    question:
      "El mismo modelo de fraude lanza 100 alarmas (TP = 40, FP = 60). Su precision es ___ (con dos decimales).",
    options: null,
    correctAnswer: "0,40",
    acceptedAnswers: ["0,40", "0.40", "0,4", "0.4", "40%", "40 %", ".4"],
    hint: "Aciertos entre todas las alarmas lanzadas.",
    feedback: {
      correct: "40 / 100 = 0,40: 6 de cada 10 alarmas son falsas.",
      incorrect: "Precision = 40 / (40 + 60) = 0,40.",
    },
  },
  {
    topic: "Clasificación",
    tier: 2,
    title: "La pregunta del recall",
    type: "mc",
    question: "¿Qué pregunta responde el recall?",
    options: [
      "A) De lo que marqué como positivo, ¿cuánto lo era de verdad?",
      "B) ¿Cuántos aciertos tengo en total sobre todo el test?",
      "C) ¿Cuál es el mejor umbral para separar las clases?",
      "D) De todos los positivos reales, ¿a cuántos pillé?",
    ],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "Recall = TP / (TP + FN). ¿Qué representa el denominador?",
    feedback: {
      correct: "Recall: ¿se me escapa algo? Importa cuando un FN es grave.",
      incorrect:
        "El recall mira todos los positivos reales y cuenta cuántos detectaste.",
    },
  },
  {
    topic: "Clasificación",
    tier: 3,
    title: "Un solo arresto",
    type: "mc",
    question:
      "Un modelo marca un único caso y acierta: precision 1,0 pero recall 0,02. ¿Por qué su F1 (≈ 0,04) es tan bajo?",
    options: [
      "A) Porque el F1 solo tiene en cuenta el recall",
      "B) Porque la media armónica castiga que una de las dos sea baja",
      "C) Porque el F1 resta los falsos positivos a la precision",
      "D) Porque el F1 usa los verdaderos negativos",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "Compara la media aritmética (0,51) con la armónica.",
    feedback: {
      correct:
        "La media armónica no se deja comprar con una sola métrica alta.",
      incorrect:
        "El F1 es la media armónica de precision y recall: si una es muy baja, el F1 también.",
    },
  },
  {
    topic: "Clasificación",
    tier: 3,
    title: "La línea base",
    type: "tf",
    question:
      "Con 50 fraudes entre 1.000 transacciones, el modelo de fraude (accuracy 0,93) supera en accuracy al modelo que dice siempre «legítima».",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "Calcula el accuracy de «siempre legítima»: ¿cuántas acierta de 1.000?",
    feedback: {
      correct:
        "Falso: «siempre legítima» acierta 950 de 1.000 (0,95). La línea base gana en accuracy.",
      incorrect:
        "Es falso: la línea base tiene 0,95 de accuracy, más que 0,93, aunque no detecta ni un fraude.",
    },
  },
  {
    topic: "Clasificación",
    tier: 3,
    title: "Siempre sano",
    type: "fill",
    question:
      "Una enfermedad afecta a 1 de cada 100 personas. Un modelo que dice siempre «sano» tiene un accuracy del ___ %.",
    options: null,
    correctAnswer: "99",
    acceptedAnswers: ["99", "99 %", "99%", "0,99", "0.99", "noventa y nueve"],
    hint: "¿Cuántas personas de cada 100 están sanas?",
    feedback: {
      correct: "99 %… y no detecta ni un solo enfermo.",
      incorrect:
        "Acierta las 99 sanas de cada 100: un 99 % de accuracy y utilidad nula.",
    },
  },
  {
    topic: "Clasificación",
    tier: 3,
    title: "¿Se escapa alguno?",
    type: "short",
    question:
      "Filtro de spam: TP = 45 y FN = 5. ¿Cuánto vale el recall? (con dos decimales)",
    options: null,
    correctAnswer: "0,90",
    acceptedAnswers: ["0,90", "0.90", "0,9", "0.9", "90%", "90 %", ".9"],
    hint: "Positivos detectados entre todos los positivos reales.",
    feedback: {
      correct: "45 / 50 = 0,90.",
      incorrect: "Recall = TP / (TP + FN) = 45 / 50 = 0,90.",
    },
  },

  // ---------------- Umbral y regresión ----------------
  {
    topic: "Umbral y regresión",
    tier: 1,
    title: "El listón",
    type: "mc",
    question:
      "Un clasificador devuelve «0,73 de probabilidad». ¿Qué decide si ese caso se llama positivo?",
    options: [
      "A) El número de capas de la red",
      "B) El learning rate del optimizador",
      "C) El umbral de decisión que elijamos",
      "D) El tamaño del conjunto de test",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "Es el listón a partir del cual llamas positivo.",
    feedback: {
      correct: "El umbral convierte la probabilidad en una decisión.",
      incorrect:
        "Lo decide el umbral: por encima, positivo; por debajo, negativo.",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 1,
    title: "Bajar el listón",
    type: "tf",
    question:
      "Si bajas el umbral de decisión, suele subir el recall y bajar la precision.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Con un umbral más bajo, ¿marcas más o menos casos como positivos?",
    feedback: {
      correct:
        "Verdadero: más positivos marcados → pillas más, pero con más falsas alarmas.",
      incorrect: "Es verdadero: umbral bajo = más recall y menos precision.",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 1,
    title: "Valor por defecto",
    type: "fill",
    question:
      "Si no se cambia, el umbral de decisión de un clasificador binario vale ___.",
    options: null,
    correctAnswer: "0,5",
    acceptedAnswers: ["0,5", "0.5", "0,50", "0.50", "50%", "50 %", ".5"],
    hint: "Es el punto medio entre 0 y 1.",
    feedback: {
      correct: "0,5 por defecto, pero se puede (y a menudo se debe) mover.",
      incorrect: "Por defecto es 0,5.",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 1,
    title: "Error en euros",
    type: "short",
    question:
      "¿Qué métrica de regresión es la media de |y − ŷ| y se expresa en las unidades del problema? (siglas)",
    options: null,
    correctAnswer: "MAE",
    acceptedAnswers: ["mae", "error absoluto medio", "mean absolute error"],
    hint: "Es la métrica de regresión más fácil de explicar y robusta a valores extremos.",
    feedback: {
      correct: "MAE: fácil de explicar y robusta a valores extremos.",
      incorrect: "Es el MAE (error absoluto medio).",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 2,
    title: "Los ejes de la ROC",
    type: "mc",
    question: "¿Qué enfrenta la curva ROC al recorrer todos los umbrales?",
    options: [
      "A) La pérdida frente a las épocas de entrenamiento",
      "B) El TPR (recall) frente al FPR (falsas alarmas)",
      "C) La precision frente al número de capas",
      "D) El accuracy frente al learning rate",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "Cada punto de la curva es un umbral distinto.",
    feedback: {
      correct:
        "TPR frente a FPR; cuanto más cerca de la esquina superior izquierda, mejor.",
      incorrect: "La ROC enfrenta el TPR (recall) al FPR.",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 2,
    title: "Lanzar una moneda",
    type: "tf",
    question:
      "Un ROC-AUC de 0,5 corresponde a un modelo que ordena los casos como el azar.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Fíjate en la diagonal de la curva ROC.",
    feedback: {
      correct: "Verdadero: la diagonal es el azar (0,5); 1,0 es perfecto.",
      incorrect: "Es verdadero: AUC 0,5 = azar.",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 2,
    title: "Quién elige el umbral",
    type: "fill",
    question:
      "El umbral de decisión se elige con el conjunto de ___, nunca con el test.",
    options: null,
    correctAnswer: "validación",
    acceptedAnswers: ["validación", "validacion", "validation", "val"],
    hint: "Es el conjunto que sirve para tomar decisiones.",
    feedback: {
      correct: "Con validación: el test se reserva para el informe final.",
      incorrect: "Con el conjunto de validación.",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 2,
    title: "El error gordo",
    type: "mc",
    question:
      "Errores del modelo A: [1, −1, 2, −2, 10]. ¿Qué métrica castiga más ese error de 10?",
    options: ["A) El MAE", "B) El accuracy", "C) El recall", "D) El RMSE"],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "Una de las dos métricas de regresión eleva los errores al cuadrado.",
    feedback: {
      correct:
        "RMSE ≈ 4,7 frente a MAE = 3,2: el cuadrado dispara el peso del 10.",
      incorrect:
        "Es el RMSE: al elevar al cuadrado, un error grande pesa mucho.",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 3,
    title: "Fraude muy raro",
    type: "mc",
    question:
      "Fraude con un 1 % de positivos: ROC-AUC alto, pero precision del 15 %. ¿Qué curva conviene reportar además de la ROC?",
    options: [
      "A) La curva precision-recall (PR-AUC)",
      "B) La curva de pérdida frente a las épocas",
      "C) La ROC con más puntos dibujados",
      "D) El accuracy con el umbral en 0,5",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "Con el positivo muy raro, un FPR pequeño son miles de falsas alarmas.",
    feedback: {
      correct:
        "La PR muestra el problema que la ROC esconde con positivos raros.",
      incorrect: "La curva precision-recall (PR-AUC o average precision).",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 3,
    title: "Peor que la media",
    type: "tf",
    question: "El R² de un modelo de regresión nunca puede ser negativo.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "R² = 0 es predecir siempre la media. ¿Y si lo haces peor que eso?",
    feedback: {
      correct:
        "Falso: si el modelo es peor que predecir la media, el R² es negativo.",
      incorrect: "Es falso: el R² puede ser negativo.",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 3,
    title: "La base de la PR",
    type: "fill",
    question:
      "En la curva precision-recall, la línea base no es 0,5 sino la ___ de la clase positiva.",
    options: null,
    correctAnswer: "prevalencia",
    acceptedAnswers: [
      "prevalencia",
      "proporción",
      "proporcion",
      "frecuencia",
      "tasa",
    ],
    hint: "En el ejemplo del fraude al 1 %, esa línea base vale 0,01.",
    feedback: {
      correct: "La prevalencia (0,01 en el ejemplo del fraude).",
      incorrect: "Es la prevalencia de la clase positiva.",
    },
  },
  {
    topic: "Umbral y regresión",
    tier: 3,
    title: "No molestar inocentes",
    type: "short",
    question:
      "Para bloquear cuentas sin castigar a inocentes, ¿pondrías el umbral alto o bajo? (una palabra)",
    options: null,
    correctAnswer: "alto",
    acceptedAnswers: ["alto", "umbral alto", "alta", "subirlo", "subir"],
    hint: "Aquí el error caro es la falsa alarma.",
    feedback: {
      correct: "Alto: solo se bloquea a los casos muy seguros.",
      incorrect: "Alto: un umbral alto reduce los falsos positivos.",
    },
  },

  // ---------------- Del código al caso ----------------
  {
    topic: "Del código al caso",
    tier: 1,
    title: "Medir en Keras",
    type: "mc",
    question:
      "En Keras, ¿qué método calcula la pérdida y las métricas de un modelo ya entrenado sobre el conjunto de test?",
    options: [
      "A) model.fit",
      "B) model.compile",
      "C) model.evaluate",
      "D) model.summary",
    ],
    correctAnswer: "C",
    acceptedAnswers: null,
    hint: "En los laboratorios aparece justo después de entrenar: test_loss, test_acc = …",
    feedback: {
      correct: "model.evaluate(X_test, y_test): la medida honesta.",
      incorrect: "Es model.evaluate; fit entrena y compile configura.",
    },
  },
  {
    topic: "Del código al caso",
    tier: 1,
    title: "Una vez, al final",
    type: "tf",
    question:
      "El informe final de un modelo se calcula sobre el test una sola vez, al final.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "V",
    acceptedAnswers: null,
    hint: "Repasa la lista «antes de todo» del final del tema.",
    feedback: {
      correct: "Verdadero: el test se usa una vez, al final.",
      incorrect:
        "Es verdadero: el test es para el informe final, una sola vez.",
    },
  },
  {
    topic: "Del código al caso",
    tier: 1,
    title: "Configurar la investigación",
    type: "fill",
    question:
      "En model.compile se indican el optimizador, la pérdida y la lista de ___ que se vigilan durante el entrenamiento.",
    options: null,
    correctAnswer: "métricas",
    acceptedAnswers: ["métricas", "metricas", "metrics", "métrica", "metrica"],
    hint: "Es el argumento donde se ponen Precision(), Recall() o AUC().",
    feedback: {
      correct: "metrics=[…]: por ejemplo Precision, Recall o AUC.",
      incorrect: "Son las métricas (argumento metrics).",
    },
  },
  {
    topic: "Del código al caso",
    tier: 1,
    title: "El optimizador de siempre",
    type: "short",
    question:
      "¿Qué optimizador se pasa a model.compile en casi todos los laboratorios del curso? (una palabra)",
    options: null,
    correctAnswer: "adam",
    acceptedAnswers: [
      "adam",
      "adam()",
      "keras.optimizers.adam",
      "optimizers.adam",
    ],
    hint: "En el laboratorio de optimizadores compite con SGD y con SGD + momentum.",
    feedback: {
      correct: 'Adam: optimizer="adam".',
      incorrect: "Es Adam.",
    },
  },
  {
    topic: "Del código al caso",
    tier: 2,
    title: "Parar a tiempo",
    type: "mc",
    question:
      "¿Qué callback de Keras detiene el entrenamiento cuando la val_loss deja de mejorar?",
    options: [
      "A) Dropout",
      "B) EarlyStopping",
      "C) StandardScaler",
      "D) class_weight",
    ],
    correctAnswer: "B",
    acceptedAnswers: null,
    hint: "Su nombre en inglés significa «parada temprana».",
    feedback: {
      correct:
        "EarlyStopping, con restore_best_weights=True para quedarse con el mejor punto.",
      incorrect: "Es EarlyStopping.",
    },
  },
  {
    topic: "Del código al caso",
    tier: 2,
    title: "Memorizar no es generalizar",
    type: "tf",
    question:
      "En el laboratorio de overfitting, la red sin regularización obtiene mejor accuracy en test porque su pérdida de entrenamiento es más baja.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "Lo que importa no es acertar en entrenamiento, sino generalizar.",
    feedback: {
      correct:
        "Falso: las versiones regularizadas suelen ganar en test aunque su train loss sea peor.",
      incorrect:
        "Es falso: una train loss baja puede ser memorizar; en test suelen ganar las regularizadas.",
    },
  },
  {
    topic: "Del código al caso",
    tier: 2,
    title: "Pesar la clase rara",
    type: "fill",
    question:
      "Para que cada error en la clase rara cuente más al entrenar, a model.fit se le pasa el argumento ___ (por ejemplo, {0: 1, 1: 20}).",
    options: null,
    correctAnswer: "class_weight",
    acceptedAnswers: [
      "class_weight",
      "classweight",
      "class weight",
      "class_weights",
    ],
    hint: "En scikit-learn, el mismo argumento admite el valor 'balanced'.",
    feedback: {
      correct: "class_weight: repondera la pérdida.",
      incorrect: "Es class_weight.",
    },
  },
  {
    topic: "Del código al caso",
    tier: 2,
    title: "El analista desbordado",
    type: "mc",
    question:
      "En un sistema de fraude, un analista revisa a mano cada alerta y no puede con miles de falsas alarmas. Además del recall, ¿qué métrica debe vigilarse?",
    options: [
      "A) El MAE",
      "B) El R²",
      "C) La especificidad de la clase positiva",
      "D) La precision (exigir un mínimo)",
    ],
    correctAnswer: "D",
    acceptedAnswers: null,
    hint: "¿Qué métrica dice cuántas de las alarmas son de verdad?",
    feedback: {
      correct:
        "Recall con una precision mínima: la capacidad del analista fija cuántas alertas caben.",
      incorrect:
        "La precision: cuántas alarmas son ciertas. El analista solo puede revisar unas pocas.",
    },
  },
  {
    topic: "Del código al caso",
    tier: 3,
    title: "El bufete",
    type: "mc",
    question:
      "Filtro de spam para el correo de un bufete de abogados. ¿Qué métrica principal eliges?",
    options: [
      "A) Precision o F0,5",
      "B) Recall o F2",
      "C) MAE",
      "D) Solo el accuracy",
    ],
    correctAnswer: "A",
    acceptedAnswers: null,
    hint: "¿Qué es peor: un spam en la bandeja o un correo de un cliente en la carpeta de spam?",
    feedback: {
      correct:
        "El FP (correo legítimo perdido) es el error caro: precision o F0,5, umbral alto.",
      incorrect:
        "Aquí duele el falso positivo, así que se prioriza la precision (F0,5).",
    },
  },
  {
    topic: "Del código al caso",
    tier: 3,
    title: "Primera criba",
    type: "tf",
    question:
      "En la primera fase de un cribado de cáncer, cuyos positivos pasan a una prueba confirmatoria, conviene priorizar la precision y subir el umbral.",
    options: ["VERDADERO", "FALSO"],
    correctAnswer: "F",
    acceptedAnswers: null,
    hint: "¿Qué cuesta un FP aquí? ¿Y un FN?",
    feedback: {
      correct:
        "Falso: un FP cuesta una prueba más; un FN, un cáncer sin tratar. Recall, F2 y umbral bajo.",
      incorrect: "Es falso: se prioriza el recall (F2) con un umbral bajo.",
    },
  },
  {
    topic: "Del código al caso",
    tier: 3,
    title: "Abrir la matriz",
    type: "fill",
    question:
      "En el laboratorio, la función de scikit-learn que construye la matriz de confusión a partir de y_test e y_pred es ___.",
    options: null,
    correctAnswer: "confusion_matrix",
    acceptedAnswers: [
      "confusion_matrix",
      "confusion matrix",
      "confusionmatrix",
      "confusion_matrix()",
      "sklearn.metrics.confusion_matrix",
    ],
    hint: "Se importa de sklearn.metrics; después, cm.ravel() devuelve tn, fp, fn, tp.",
    feedback: {
      correct:
        "confusion_matrix(y_test, y_pred), y luego tn, fp, fn, tp = cm.ravel().",
      incorrect: "Es confusion_matrix.",
    },
  },
  {
    topic: "Del código al caso",
    tier: 3,
    title: "Áticos de lujo",
    type: "short",
    question:
      "Precio de pisos en Madrid con unos pocos áticos de lujo. Si un error de 300.000 € en un ático es grave para el negocio, ¿qué métrica eliges? (siglas)",
    options: null,
    correctAnswer: "RMSE",
    acceptedAnswers: [
      "rmse",
      "raiz del error cuadratico medio",
      "root mean squared error",
      "root mean square error",
    ],
    hint: "Busca la métrica de regresión que castiga los errores gordos.",
    feedback: {
      correct: "RMSE: eleva al cuadrado y hace pesar los errores grandes.",
      incorrect:
        "Es el RMSE; si los errores grandes no preocuparan tanto, valdría el MAE.",
    },
  },
];

// === SALAS: se asignan por posición en la partida ===
var ROOMS = {
  s1: {
    room: "&#128680; ESCENA ACORDONADA",
    narrative:
      "La cinta amarilla rodea la oficina del banco. ARGOS, el modelo antifraude, ha señalado a decenas de clientes. Tú decides qué pruebas se sostienen.",
  },
  s2: {
    room: "&#129514; LABORATORIO DE PRUEBAS",
    narrative:
      "Bajo los focos, cada prueba se etiqueta y se separa. Una sola muestra mezclada puede arruinar todo el caso.",
  },
  A: {
    room: "&#128204; PIZARRA DE SOSPECHOSOS",
    narrative:
      "Fotos, chinchetas e hilo rojo. La pizarra es una matriz de confusión: culpables detectados, inocentes acusados, culpables huidos.",
  },
  B: {
    room: "&#128230; DEPÓSITO DE PRUEBAS",
    narrative:
      "Estanterías llenas de bolsas selladas. Una brilla en rojo: alguien abrió el test antes de tiempo.",
  },
  s3: {
    room: "&#128451; ARCHIVO DE CASOS",
    narrative:
      "Archivadores con casos cerrados. Aquí se compara cada veredicto con lo que pasó de verdad.",
  },
  C: {
    room: "&#128161; SALA DE INTERROGATORIOS",
    narrative:
      "Una mesa, una lámpara y un espejo. ARGOS da probabilidades; tú decides dónde poner el listón.",
  },
  D: {
    room: "&#128207; RUEDA DE RECONOCIMIENTO",
    narrative:
      "Siluetas contra la pared de alturas. La línea que marca quién es sospechoso sube y baja con el umbral.",
  },
  s4: {
    room: "&#9878; SALA DEL JUICIO",
    narrative:
      "El tribunal espera tu informe. Tres pruebas más y el Caso MÉTRICA quedará cerrado.",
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
  q.room = "&#128193; " + q.topic.toUpperCase();
  q.narrative = "Banco de preguntas · " + q.topic + " · nivel " + q.tier;
});

// === PHRASES (16 finales) ===
// índice = hash(nombre)*4 + ruta: 0 = Pizarra+Interrogatorio, 1 = Pizarra+Rueda, 2 = Depósito+Interrogatorio, 3 = Depósito+Rueda
var PHRASES = [
  "Leíste la matriz casilla a casilla y moviste el listón en el interrogatorio. Los inocentes vuelven a casa.",
  "Del hilo rojo a la rueda de reconocimiento: ningún falso positivo sobrevive a tu informe.",
  "Encontraste la prueba contaminada y la apartaste. Sin fugas, el caso se sostiene.",
  "Precintaste el test y ajustaste el umbral: ARGOS ya no acusa a quien no debe.",
  "Un 99 % no te impresionó: pediste la matriz de confusión. Caso cerrado.",
  "Separaste culpables detectados de inocentes acusados. La precision vuelve a ser fiable.",
  "Validaste sin mirar el test ni una sola vez. El tribunal acepta tus pruebas.",
  "Ni la fuga ni la clase mayoritaria te engañaron. Informe firmado.",
  "Recall para no dejar escapar a nadie, precision para no acusar en falso: equilibrio perfecto.",
  "Tu F1 no se dejó comprar por una sola métrica. El juez dicta sentencia a tu favor.",
  "Pusiste el listón justo donde dolía menos. Los costes del error, bajo control.",
  "La curva no miente: tu AUC deja en evidencia a ARGOS.",
  "Cada fold en su sitio y cada paciente en su lado. Cadena de custodia intacta.",
  "Las pruebas no mienten… si se miden bien. Y tú las mediste bien.",
  "De la teoría al código: model.evaluate confirma tu veredicto.",
  "Caso MÉTRICA resuelto: has demostrado que medir bien también es hacer justicia.",
];
