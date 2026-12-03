// === RENDER: pantallas temáticas ===
function renderTitle(app) {
  app.innerHTML =
    '<div class="screen title-screen">' +
    '<div class="swords">&#128680; &#128269; &#128193;</div>' +
    "<h1>CASO<br>MÉTRICA</h1>" +
    '<p class="subtitle">— Escape Room · Tema 5 · De la teoría al código —</p>' +
    '<input type="text" id="nameInput" placeholder="Tu nombre y apellido" maxlength="40" autocomplete="off">' +
    '<button onclick="startGame()">&#9654; ABRIR EXPEDIENTE</button>' +
    '<p class="instructions">Validación · Matriz de confusión · Umbral y ROC · Keras<br>Aprendizaje Profundo · CUNEF</p>' +
    "</div>";
  var inp = document.getElementById("nameInput");
  if (inp) {
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        startGame();
      }
    });
  }
}

function renderIntro(app) {
  app.innerHTML =
    '<div class="screen intro-screen">' +
    "<h2>&#128680; INOCENTES ACUSADOS</h2>" +
    '<p>Analista <span class="name-display">' +
    state.name +
    "</span>: ARGOS, el modelo antifraude del banco, presume de un 99 % de acierto… y aun así ha bloqueado las cuentas de decenas de clientes inocentes. El banco te ha llamado como analista forense de modelos.</p>" +
    "<p>Para cerrar el caso tendrás que superar <strong>15 pruebas</strong>: revisar cómo se validó (¿hay pruebas contaminadas?), leer el expediente de sospechosos (la matriz de confusión), decidir dónde poner el listón y demostrarlo en código. Dos veces tendrás que elegir qué pista seguir.</p>" +
    '<p class="warning">&#9829;&#9829;&#9829; Tienes 3 vidas. Cada respuesta incorrecta resta una. Si las pierdes todas, el caso se archiva sin resolver.</p>' +
    "<p>Selecciona una opción o escribe tu respuesta y pulsa <strong>CONFIRMAR</strong> (o Enter). El botón <strong>REFERENCIA</strong> abre el expediente del tema: te orienta, pero no te da las respuestas.</p>" +
    '<p class="note">Las preguntas dependen de tu nombre y de la fecha: cada analista tiene su propio caso. Al terminar obtendrás un código de verificación para el profesor.</p>' +
    '<button onclick="startAdventure()">&#128269; CRUZAR LA CINTA</button>' +
    "</div>";
}

function renderBranch(app, id) {
  var html = '<div class="screen branch-screen">';
  if (id === 1) {
    html +=
      "<h2>&#128269; DOS PISTAS</h2>" +
      '<p class="narrative">El laboratorio ha separado las pruebas. Hay dos líneas de investigación y las dos llevan al archivo. Elige una.</p>' +
      '<div class="branch-options">' +
      '<div class="branch-card" onclick="chooseBranch(1,\'A\')"><div class="icon">&#128204;</div><h3>PIZARRA DE SOSPECHOSOS</h3><p>Sigue el hilo rojo de la matriz de confusión.</p></div>' +
      '<div class="branch-card" onclick="chooseBranch(1,\'B\')"><div class="icon">&#128230;</div><h3>DEPÓSITO DE PRUEBAS</h3><p>Busca la bolsa que alguien abrió antes de tiempo.</p></div>' +
      "</div>";
  } else {
    html +=
      "<h2>&#128269; ÚLTIMA DILIGENCIA</h2>" +
      '<p class="narrative">El archivo confirma que ARGOS se equivoca. Antes del juicio, una última diligencia.</p>' +
      '<div class="branch-options">' +
      '<div class="branch-card" onclick="chooseBranch(2,\'C\')"><div class="icon">&#128161;</div><h3>SALA DE INTERROGATORIOS</h3><p>Interroga a ARGOS sobre sus probabilidades.</p></div>' +
      '<div class="branch-card" onclick="chooseBranch(2,\'D\')"><div class="icon">&#128207;</div><h3>RUEDA DE RECONOCIMIENTO</h3><p>Decide a qué altura se marca al sospechoso.</p></div>' +
      "</div>";
  }
  html += "</div>";
  app.innerHTML = html;
}

function renderGameOver(app) {
  app.innerHTML =
    '<div class="screen gameover-screen">' +
    '<div class="skull">&#128193;</div>' +
    "<h1>CASO ARCHIVADO</h1>" +
    "<p>Demasiadas pruebas mal interpretadas: el juez ha archivado el caso y los inocentes siguen bloqueados.<br>Repasa el Tema 5 y vuelve a intentarlo.</p>" +
    '<button onclick="restartGame()">&#8635; REABRIR EL CASO</button>' +
    "</div>";
}

function renderVictory(app) {
  var code = getCompletionCode();
  var phrase = PHRASES[getFinalPhraseIndex()] || PHRASES[0];
  var routes = { A: "Pizarra", B: "Depósito", C: "Interrogatorio", D: "Rueda" };
  app.innerHTML =
    '<div class="screen victory-screen">' +
    '<div class="trophy">&#9878;</div>' +
    "<h1>CASO CERRADO</h1>" +
    '<p class="subtitle" style="font-size:.7em;margin-top:10px">Los inocentes recuperan sus cuentas. ARGOS vuelve al laboratorio.</p>' +
    '<div class="phrase-box"><p class="phrase-text">&laquo; ' +
    phrase +
    " &raquo;</p></div>" +
    '<div class="completion-info">' +
    '<p>Analista: <span class="name-display">' +
    state.name +
    "</span></p>" +
    "<p>Ruta: " +
    (routes[state.branch1] || "?") +
    " → " +
    (routes[state.branch2] || "?") +
    " · Vidas: " +
    Math.min(state.lives, 3) +
    "/3</p>" +
    '<p style="margin-top:15px">CÓDIGO DE VERIFICACIÓN:</p>' +
    '<div class="code-box">' +
    code +
    "</div>" +
    '<p class="instructions">Copia este código y la frase final y entrégaselos al profesor.</p>' +
    "</div>" +
    '<button onclick="restartGame()">&#8635; NUEVA INVESTIGACIÓN</button>' +
    "</div>";
}

// === ESCENAS 3D (laboratorio forense / comisaría) ===
var TAPE = 0xf5c518,
  SIREN_R = 0xff2d2d,
  SIREN_B = 0x2d6bff,
  STEEL = 0x2a3347,
  PAPER = 0xd9d4c3;
function _baseScene(name, fogDensity) {
  clearScene();
  tjs.currentScene = name;
  tjs.scene.fog = new THREE.FogExp2(0x0a0e17, fogDensity || 0.05);
  addLight("ambient", 0x40506e, 0.9);
}
function _glowMat(color, intensity) {
  return new THREE.MeshStandardMaterial({
    color: color,
    emissive: color,
    emissiveIntensity: intensity || 0.6,
    roughness: 0.45,
    metalness: 0.2,
  });
}
function _matte(color, rough) {
  return new THREE.MeshStandardMaterial({
    color: color,
    roughness: rough || 0.8,
    metalness: 0.15,
  });
}
function _cam(x, y, z, lx, ly, lz) {
  tjs.camera.position.set(x, y, z);
  tjs.camera.lookAt(lx, ly, lz);
}
function _floor() {
  return addGround(0x0d121c);
}
// Cinta policial: tira amarilla con franjas negras entre dos puntos
function _tape(x1, z1, x2, z2, y) {
  var dx = x2 - x1,
    dz = z2 - z1,
    len = Math.sqrt(dx * dx + dz * dz),
    ang = Math.atan2(dz, dx),
    n = Math.max(2, Math.floor(len / 0.6));
  var segs = [];
  for (var i = 0; i < n; i++) {
    var t = (i + 0.5) / n;
    segs.push(
      addObj(
        new THREE.BoxGeometry(len / n, 0.16, 0.02),
        i % 2 ? _matte(0x111111, 0.6) : _glowMat(TAPE, 0.35),
        [x1 + dx * t, y, z1 + dz * t],
        [0, -ang, 0],
      ),
    );
  }
  return segs;
}
// Sirenas: dos luces que se alternan rojo / azul
function _sirens(x, y, z) {
  var r = addLight("point", SIREN_R, 0, [x - 1.5, y, z], 12);
  var b = addLight("point", SIREN_B, 0, [x + 1.5, y, z], 12);
  tjs.animCallbacks.push(function (t) {
    var s = Math.sin(t * 5) > 0;
    r.intensity = s ? 3 : 0.3;
    b.intensity = s ? 0.3 : 3;
  });
}
// Polvo en suspensión bajo los focos
function _dust(count, color) {
  var pts = addDust(count, color || 0xbfd0ff, 14, 6, 0.45);
  tjs.animCallbacks.push(function (t) {
    animDust(pts, count, t, 0.002);
  });
  return pts;
}
// Marcador de pruebas (cono amarillo numerado)
function _marker(x, z) {
  addObj(new THREE.ConeGeometry(0.18, 0.35, 4), _glowMat(TAPE, 0.5), [
    x,
    0.18,
    z,
  ]);
}

function buildTitleScene() {
  if (!tjs) return;
  _baseScene("title", 0.04);
  _floor();
  _tape(-6, -1, 6, -1, 1.1);
  _tape(-6, -3.5, 6, -2.5, 1.6);
  var lupa = addObj(
    new THREE.TorusGeometry(0.9, 0.12, 12, 48),
    _glowMat(TAPE, 0.6),
    [0, 3, -4],
  );
  var glass = addObj(
    new THREE.CircleGeometry(0.85, 40),
    new THREE.MeshBasicMaterial({
      color: 0x9fc3ff,
      transparent: true,
      opacity: 0.18,
    }),
    [0, 3, -4],
  );
  var handle = addObj(
    new THREE.CylinderGeometry(0.1, 0.12, 1.4, 12),
    _matte(0x3a2a1a, 0.6),
    [0.95, 1.95, -4],
    [0, 0, 0.7],
  );
  _sirens(0, 4, -2);
  _dust(400);
  _cam(0, 2.6, 8, 0, 2, 0);
  tjs.animCallbacks.push(function (t) {
    var x = Math.sin(t * 0.5) * 1.2;
    lupa.position.x = x;
    glass.position.x = x;
    handle.position.x = x + 0.95;
    tjs.camera.position.x = Math.sin(t * 0.15) * 1.5;
    tjs.camera.lookAt(0, 2, 0);
  });
}
function buildEscenaScene() {
  // Escena acordonada: cinta, marcadores y la silueta de tiza
  if (!tjs) return;
  _baseScene("escena", 0.05);
  _floor();
  _tape(-4, -0.5, 4, -0.5, 1);
  _tape(-4, -0.5, -4, -6, 1);
  _tape(4, -0.5, 4, -6, 1);
  for (var i = 0; i < 4; i++)
    addObj(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 8), _matte(STEEL), [
      i < 2 ? -4 : 4,
      0.6,
      i % 2 ? -0.5 : -6,
    ]);
  // silueta de tiza en el suelo
  var chalk = new THREE.MeshBasicMaterial({ color: 0xe8e8e8 });
  var outline = [
    [0, -3, 0.9, 0],
    [0, -3.9, 0.12, 0.6],
    [-0.5, -2.6, 0.6, 0.9],
    [0.5, -2.6, 0.6, -0.9],
    [-0.25, -2.0, 0.7, 0.2],
    [0.25, -2.0, 0.7, -0.2],
  ];
  for (var k = 0; k < outline.length; k++) {
    var o = outline[k];
    addObj(
      new THREE.BoxGeometry(0.05, 0.01, o[2]),
      chalk,
      [o[0], 0.01, o[1]],
      [0, o[3], 0],
    );
  }
  addObj(
    new THREE.TorusGeometry(0.22, 0.02, 6, 24),
    chalk,
    [0, 0.01, -3.75],
    [Math.PI / 2, 0, 0],
  );
  _marker(-1.5, -2);
  _marker(1.6, -3.4);
  _marker(-0.8, -4.6);
  var spot = addLight("spot", 0xfff2cc, 3, [0, 6, -1]);
  spot.target.position.set(0, 0, -3);
  tjs.scene.add(spot.target);
  tjs.sceneObjects.push(spot.target);
  _sirens(0, 3, 2);
  _dust(250);
  _cam(0, 3.2, 4.5, 0, 0.5, -3);
  tjs.animCallbacks.push(function (t) {
    tjs.camera.position.x = Math.sin(t * 0.25) * 1.2;
    tjs.camera.lookAt(0, 0.5, -3);
  });
}
function buildLaboratorioScene() {
  // Laboratorio forense: mesa, tubos de ensayo y pantalla de análisis
  if (!tjs) return;
  _baseScene("laboratorio", 0.05);
  _floor();
  addObj(
    new THREE.BoxGeometry(6, 0.15, 1.8),
    _matte(0xc9d1dc, 0.4),
    [0, 1.1, -2],
  );
  for (var l = 0; l < 4; l++)
    addObj(new THREE.BoxGeometry(0.12, 1.1, 0.12), _matte(STEEL), [
      l < 2 ? -2.8 : 2.8,
      0.55,
      l % 2 ? -1.3 : -2.7,
    ]);
  var tubes = [];
  var cols = [0x4ade80, 0x2d6bff, TAPE, SIREN_R, 0x22d3ee, 0xa78bfa];
  for (var i = 0; i < 6; i++) {
    addObj(
      new THREE.CylinderGeometry(0.12, 0.12, 0.7, 16),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.25,
      }),
      [-2 + i * 0.5, 1.55, -2],
    );
    tubes.push(
      addObj(
        new THREE.CylinderGeometry(0.1, 0.1, 0.4, 16),
        _glowMat(cols[i], 0.8),
        [-2 + i * 0.5, 1.42, -2],
      ),
    );
  }
  // microscopio
  addObj(
    new THREE.BoxGeometry(0.6, 0.1, 0.5),
    _matte(0x1b2233),
    [1.8, 1.23, -2],
  );
  addObj(
    new THREE.CylinderGeometry(0.06, 0.06, 0.8, 12),
    _matte(0x1b2233),
    [1.8, 1.6, -2.15],
  );
  addObj(
    new THREE.CylinderGeometry(0.09, 0.06, 0.5, 12),
    _matte(0x2b3550),
    [1.8, 1.9, -1.95],
    [0.5, 0, 0],
  );
  // pantalla con barras
  addObj(
    new THREE.BoxGeometry(3.2, 1.8, 0.1),
    _matte(0x0b1322),
    [0, 3.1, -3.2],
  );
  var bars = [];
  for (var b = 0; b < 8; b++)
    bars.push(
      addObj(new THREE.BoxGeometry(0.22, 1, 0.05), _glowMat(SIREN_B, 0.9), [
        -1.2 + b * 0.34,
        2.6,
        -3.12,
      ]),
    );
  addLight("point", 0xdde8ff, 2.5, [0, 4, 0], 10);
  _dust(200);
  _cam(0, 2.8, 4.5, 0, 1.9, -2.3);
  tjs.animCallbacks.push(function (t) {
    for (var i = 0; i < tubes.length; i++)
      tubes[i].material.emissiveIntensity =
        0.4 + 0.5 * Math.abs(Math.sin(t * 1.5 + i));
    for (var j = 0; j < bars.length; j++) {
      var h = 0.25 + 0.6 * Math.abs(Math.sin(t * 0.8 + j * 0.7));
      bars[j].scale.y = h;
      bars[j].position.y = 2.3 + h * 0.5;
    }
  });
}
function buildPizarraScene() {
  // Rama A: pizarra de sospechosos = matriz de confusión 2x2 con hilo rojo
  if (!tjs) return;
  _baseScene("pizarra", 0.04);
  _floor();
  addObj(
    new THREE.BoxGeometry(6.4, 4, 0.12),
    _matte(0x5a4630, 0.9),
    [0, 2.6, -3.5],
  );
  var cellCols = [0x2f9e5b, SIREN_R, 0xd97706, 0x2f9e5b]; // TP, FP, FN, TN
  var cells = [];
  for (var r = 0; r < 2; r++)
    for (var c = 0; c < 2; c++) {
      var idx = r * 2 + c;
      cells.push(
        addObj(
          new THREE.BoxGeometry(2.6, 1.55, 0.04),
          _glowMat(cellCols[idx], 0.25),
          [-1.4 + c * 2.8, 3.45 - r * 1.75, -3.42],
        ),
      );
      for (var p = 0; p < 3; p++)
        addObj(new THREE.BoxGeometry(0.45, 0.55, 0.02), _matte(PAPER, 0.9), [
          -2.2 + c * 2.8 + p * 0.75,
          3.45 - r * 1.75,
          -3.38,
        ]);
    }
  // hilo rojo entre fotos
  var pts = [
    new THREE.Vector3(-2.2, 3.45, -3.34),
    new THREE.Vector3(0.6, 3.45, -3.34),
    new THREE.Vector3(-0.7, 1.7, -3.34),
    new THREE.Vector3(2.1, 1.7, -3.34),
  ];
  var line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: 0xff3030 }),
  );
  tjs.scene.add(line);
  tjs.sceneObjects.push(line);
  for (var q = 0; q < pts.length; q++)
    addObj(new THREE.SphereGeometry(0.06, 8, 8), _glowMat(SIREN_R, 1), [
      pts[q].x,
      pts[q].y,
      pts[q].z + 0.02,
    ]);
  addLight("point", 0xfff2cc, 2.5, [0, 4, 0], 9);
  _dust(150);
  _cam(0, 2.6, 4.2, 0, 2.6, -3.5);
  tjs.animCallbacks.push(function (t) {
    // la casilla FP (inocentes acusados) parpadea
    cells[1].material.emissiveIntensity =
      0.2 + 0.6 * Math.abs(Math.sin(t * 2.5));
    tjs.camera.position.x = Math.sin(t * 0.2) * 0.8;
    tjs.camera.lookAt(0, 2.6, -3.5);
  });
}
function buildDepositoScene() {
  // Rama B: depósito de pruebas, una bolsa contaminada brilla en rojo
  if (!tjs) return;
  _baseScene("deposito", 0.05);
  _floor();
  var bad = null;
  for (var s = 0; s < 2; s++) {
    var x = s ? 2.4 : -2.4;
    for (var lvl = 0; lvl < 4; lvl++) {
      addObj(new THREE.BoxGeometry(2.6, 0.08, 1), _matte(STEEL, 0.5), [
        x,
        0.4 + lvl * 0.9,
        -3,
      ]);
      for (var k = 0; k < 4; k++) {
        var isBad = s === 1 && lvl === 2 && k === 1;
        var m = addObj(
          new THREE.BoxGeometry(0.45, 0.55, 0.3),
          isBad
            ? _glowMat(SIREN_R, 0.8)
            : new THREE.MeshStandardMaterial({
                color: 0xc8d4e6,
                transparent: true,
                opacity: 0.55,
                roughness: 0.3,
              }),
          [x - 0.9 + k * 0.6, 0.72 + lvl * 0.9, -3],
        );
        if (isBad) bad = m;
      }
    }
    addObj(new THREE.BoxGeometry(0.08, 3.6, 0.08), _matte(STEEL), [
      x - 1.3,
      1.8,
      -3,
    ]);
    addObj(new THREE.BoxGeometry(0.08, 3.6, 0.08), _matte(STEEL), [
      x + 1.3,
      1.8,
      -3,
    ]);
  }
  var redL = addLight("point", SIREN_R, 1.5, [2.4, 2.4, -2], 5);
  addLight("point", 0xdde8ff, 1.8, [0, 4, 1], 10);
  _tape(-1, -1, 1, -1, 1);
  _dust(150);
  _cam(0, 2.4, 4.5, 0, 2, -3);
  tjs.animCallbacks.push(function (t) {
    var w = 0.5 + 0.5 * Math.sin(t * 3);
    if (bad) {
      bad.material.emissiveIntensity = 0.3 + w;
      bad.rotation.y = Math.sin(t) * 0.2;
    }
    redL.intensity = 0.5 + w * 1.5;
  });
}
function buildArchivoScene() {
  // Archivo de casos: filas de archivadores con cajones que se abren
  if (!tjs) return;
  _baseScene("archivo", 0.06);
  _floor();
  var drawers = [];
  for (var i = 0; i < 10; i++) {
    var side = (i % 2) * 2 - 1,
      z = 1 - Math.floor(i / 2) * 1.6;
    addObj(new THREE.BoxGeometry(1, 2.4, 1.2), _matte(0x4a5468, 0.5), [
      side * 2.4,
      1.2,
      z,
    ]);
    for (var d = 0; d < 4; d++) {
      var dr = addObj(
        new THREE.BoxGeometry(0.06, 0.45, 1),
        _matte(0x5d6880, 0.4),
        [side * 1.88, 0.4 + d * 0.55, z],
      );
      dr.userData = { side: side, ph: i * 0.7 + d };
      drawers.push(dr);
      addObj(new THREE.BoxGeometry(0.04, 0.05, 0.25), _glowMat(TAPE, 0.4), [
        side * 1.84,
        0.45 + d * 0.55,
        z,
      ]);
    }
  }
  var lamp = addLight("point", 0xffe3a3, 2.5, [0, 3.2, -2], 9);
  addObj(
    new THREE.SphereGeometry(0.15, 12, 12),
    _glowMat(0xffe3a3, 1.2),
    [0, 3.3, -2],
  );
  _dust(200, 0xffe3a3);
  _cam(0, 1.9, 4.5, 0, 1.3, -6);
  tjs.animCallbacks.push(function (t) {
    for (var i = 0; i < drawers.length; i++) {
      var u = drawers[i].userData,
        o = Math.max(0, Math.sin(t * 0.8 + u.ph)) * 0.35;
      drawers[i].position.x = u.side * (1.88 - o);
    }
    lamp.intensity = 2.2 + Math.sin(t * 7) * 0.15;
    tjs.camera.position.z = 4.5 + Math.sin(t * 0.3) * 0.5;
  });
}
function buildInterrogatorioScene() {
  // Rama C: mesa, lámpara colgante que oscila y espejo de una cara
  if (!tjs) return;
  _baseScene("interrogatorio", 0.05);
  _floor();
  addObj(
    new THREE.BoxGeometry(2.4, 0.1, 1.2),
    _matte(0x3b3f4a, 0.6),
    [0, 1, -2],
  );
  for (var l = 0; l < 4; l++)
    addObj(new THREE.BoxGeometry(0.08, 1, 0.08), _matte(STEEL), [
      l < 2 ? -1.1 : 1.1,
      0.5,
      l % 2 ? -1.5 : -2.5,
    ]);
  addObj(
    new THREE.BoxGeometry(0.6, 0.06, 0.6),
    _matte(0x2a2e38),
    [0, 0.6, -0.9],
  );
  addObj(
    new THREE.BoxGeometry(0.6, 0.7, 0.06),
    _matte(0x2a2e38),
    [0, 0.95, -0.6],
  );
  addObj(
    new THREE.BoxGeometry(0.6, 0.06, 0.6),
    _matte(0x2a2e38),
    [0, 0.6, -3.1],
  );
  addObj(
    new THREE.BoxGeometry(0.6, 0.7, 0.06),
    _matte(0x2a2e38),
    [0, 0.95, -3.4],
  );
  // carpeta con la probabilidad
  addObj(
    new THREE.BoxGeometry(0.6, 0.03, 0.45),
    _matte(0xd9b36a, 0.8),
    [0.3, 1.07, -2],
  );
  // espejo de una cara
  var mirror = addObj(
    new THREE.BoxGeometry(4, 1.8, 0.05),
    new THREE.MeshStandardMaterial({
      color: 0x1a2a40,
      metalness: 0.9,
      roughness: 0.1,
    }),
    [0, 2.2, -4.5],
  );
  // lámpara
  var pivot = new THREE.Object3D();
  pivot.position.set(0, 4.2, -2);
  tjs.scene.add(pivot);
  tjs.sceneObjects.push(pivot);
  var cable = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 1.6, 6),
    _matte(0x111111),
  );
  cable.position.y = -0.8;
  pivot.add(cable);
  var shade = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 0.4, 24, 1, true),
    _matte(0x2f3542, 0.5),
  );
  shade.position.y = -1.7;
  pivot.add(shade);
  var bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 12, 12),
    _glowMat(0xfff2cc, 1.5),
  );
  bulb.position.y = -1.85;
  pivot.add(bulb);
  var light = new THREE.PointLight(0xfff2cc, 3, 7);
  light.position.y = -1.9;
  pivot.add(light);
  _dust(150, 0xfff2cc);
  _cam(2.2, 2.4, 3.2, 0, 1.4, -2.2);
  tjs.animCallbacks.push(function (t) {
    pivot.rotation.z = Math.sin(t * 1.2) * 0.18;
    pivot.rotation.x = Math.cos(t * 0.9) * 0.08;
    mirror.material.color.setHSL(0.6, 0.4, 0.12 + 0.03 * Math.sin(t * 2));
  });
}
function buildRuedaScene() {
  // Rama D: rueda de reconocimiento con la línea del umbral que sube y baja
  if (!tjs) return;
  _baseScene("rueda", 0.045);
  _floor();
  addObj(
    new THREE.BoxGeometry(8, 4.5, 0.1),
    _matte(0x1c2638, 0.9),
    [0, 2.25, -3.5],
  );
  for (var h = 0; h < 9; h++)
    addObj(
      new THREE.BoxGeometry(8, 0.025, 0.02),
      new THREE.MeshBasicMaterial({ color: 0x8da2c8 }),
      [0, 0.5 + h * 0.4, -3.43],
    );
  var heights = [1.55, 1.95, 1.7, 2.15, 1.6];
  var people = [];
  for (var i = 0; i < 5; i++) {
    var x = -2.8 + i * 1.4,
      hh = heights[i];
    var body = addObj(
      new THREE.CylinderGeometry(0.3, 0.35, hh - 0.4, 16),
      _matte(0x0a0d14, 0.9),
      [x, (hh - 0.4) / 2, -3.1],
    );
    var head = addObj(
      new THREE.SphereGeometry(0.22, 16, 16),
      _matte(0x0a0d14, 0.9),
      [x, hh - 0.15, -3.1],
    );
    people.push({ b: body, h: head, top: hh });
    addObj(new THREE.BoxGeometry(0.4, 0.25, 0.02), _matte(PAPER), [
      x,
      0.35,
      -2.75,
    ]);
  }
  var bar = addObj(
    new THREE.BoxGeometry(8.2, 0.06, 0.06),
    _glowMat(TAPE, 1.2),
    [0, 1.8, -2.9],
  );
  addLight("point", 0xdde8ff, 2.5, [0, 4, 0], 9);
  var rl = addLight("point", SIREN_R, 0, [0, 2, -2], 6);
  _cam(0, 2, 4.5, 0, 1.7, -3);
  tjs.animCallbacks.push(function (t) {
    var y = 1.75 + Math.sin(t * 0.7) * 0.35;
    bar.position.y = y;
    var any = false;
    for (var i = 0; i < people.length; i++) {
      var over = people[i].top > y;
      people[i].h.material.emissive.setHex(over ? SIREN_R : 0x000000);
      people[i].h.material.emissiveIntensity = over ? 0.8 : 0;
      if (over) any = true;
    }
    rl.intensity = any ? 1 : 0;
  });
}
function buildJuicioScene() {
  // Sala del juicio: estrado, mazo y balanza
  if (!tjs) return;
  _baseScene("juicio", 0.045);
  _floor();
  addObj(
    new THREE.BoxGeometry(4.5, 1.4, 1.2),
    _matte(0x4a2f1c, 0.7),
    [0, 0.7, -3.5],
  );
  addObj(
    new THREE.BoxGeometry(4.7, 0.1, 1.4),
    _matte(0x5e3b22, 0.6),
    [0, 1.45, -3.5],
  );
  addObj(
    new THREE.BoxGeometry(5.5, 3, 0.1),
    _matte(0x14203a, 0.8),
    [0, 3, -4.3],
  );
  // balanza
  addObj(
    new THREE.CylinderGeometry(0.05, 0.05, 1.6, 10),
    _glowMat(TAPE, 0.4),
    [0, 3.2, -4.15],
  );
  var beam = addObj(
    new THREE.BoxGeometry(1.8, 0.05, 0.05),
    _glowMat(TAPE, 0.6),
    [0, 4, -4.1],
  );
  var panL = addObj(
    new THREE.CylinderGeometry(0.3, 0.2, 0.06, 20),
    _glowMat(TAPE, 0.6),
    [-0.85, 3.5, -4.1],
  );
  var panR = addObj(
    new THREE.CylinderGeometry(0.3, 0.2, 0.06, 20),
    _glowMat(TAPE, 0.6),
    [0.85, 3.5, -4.1],
  );
  // mazo
  var gavel = new THREE.Object3D();
  gavel.position.set(1.4, 1.55, -3.2);
  tjs.scene.add(gavel);
  tjs.sceneObjects.push(gavel);
  var head = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.45, 16),
    _matte(0x6b4226, 0.5),
  );
  head.rotation.z = Math.PI / 2;
  head.position.set(0, 0.25, 0);
  gavel.add(head);
  var stick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8),
    _matte(0x6b4226, 0.5),
  );
  stick.rotation.x = Math.PI / 2;
  stick.position.set(0, 0.25, 0.3);
  gavel.add(stick);
  addLight("point", 0xffe3a3, 2.5, [0, 4.5, -1.5], 9);
  _sirens(0, 5, 2);
  _dust(200, 0xffe3a3);
  _cam(0, 2.6, 4.5, 0, 2.4, -3.5);
  tjs.animCallbacks.push(function (t) {
    var a = Math.sin(t * 0.9) * 0.15;
    beam.rotation.z = a;
    panL.position.y = 3.5 - Math.sin(a) * 0.85;
    panR.position.y = 3.5 + Math.sin(a) * 0.85;
    gavel.rotation.x = -Math.max(0, Math.sin(t * 2.2)) * 0.9;
  });
}
function buildVictoryScene() {
  if (!tjs) return;
  _baseScene("victory", 0.03);
  _floor();
  var badge = addObj(
    new THREE.CylinderGeometry(1.2, 1.2, 0.15, 6),
    _glowMat(TAPE, 0.9),
    [0, 2.5, -1],
    [Math.PI / 2, 0, 0],
  );
  var star = addObj(
    new THREE.OctahedronGeometry(0.5, 0),
    _glowMat(0xffffff, 0.6),
    [0, 2.5, -0.8],
  );
  addLight("point", TAPE, 3, [0, 3, 1.5], 10);
  addLight("point", 0x4ade80, 1.5, [-3, 3, 0], 8);
  var conf = _dust(700, 0xffd700);
  _cam(0, 2.6, 6.5, 0, 2.4, -1);
  tjs.animCallbacks.push(function (t) {
    badge.rotation.z = t * 0.8;
    star.rotation.y = t * 1.2;
    badge.position.y = 2.5 + Math.sin(t * 1.5) * 0.1;
  });
}
function buildGameOverScene() {
  if (!tjs) return;
  _baseScene("gameover", 0.07);
  _floor();
  // carpeta archivada con sello rojo
  var folder = addObj(
    new THREE.BoxGeometry(2.4, 0.15, 1.7),
    _matte(0xb8955a, 0.8),
    [0, 1.2, -1.5],
    [0.5, 0.2, 0],
  );
  var stamp = addObj(
    new THREE.BoxGeometry(1.5, 0.02, 0.4),
    _glowMat(SIREN_R, 0.9),
    [0, 1.36, -1.45],
    [0.5, 0.2, -0.25],
  );
  _tape(-5, -3, 5, -2, 1.6);
  addLight("point", SIREN_R, 2, [0, 3, 1], 8);
  _dust(300, 0xff5555);
  _cam(0, 2.6, 5.5, 0, 1.3, -1.5);
  tjs.animCallbacks.push(function (t) {
    stamp.material.emissiveIntensity = 0.5 + 0.5 * Math.abs(Math.sin(t * 2));
    folder.rotation.y = 0.2 + Math.sin(t * 0.3) * 0.1;
    stamp.rotation.y = folder.rotation.y;
  });
}
function buildBranchScene() {
  // Cruce de pistas: dos caminos de cinta hacia dos focos
  if (!tjs) return;
  _baseScene("branch", 0.05);
  _floor();
  addObj(
    new THREE.BoxGeometry(0.4, 0.03, 10),
    _glowMat(TAPE, 0.8),
    [-1.6, 0.02, -3],
    [0, 0.35, 0],
  );
  addObj(
    new THREE.BoxGeometry(0.4, 0.03, 10),
    _glowMat(SIREN_B, 0.8),
    [1.6, 0.02, -3],
    [0, -0.35, 0],
  );
  var l = addObj(
    new THREE.BoxGeometry(0.7, 0.9, 0.05),
    _glowMat(TAPE, 0.9),
    [-3.2, 1.5, -7],
  );
  var r = addObj(
    new THREE.BoxGeometry(0.7, 0.9, 0.05),
    _glowMat(SIREN_B, 0.9),
    [3.2, 1.5, -7],
  );
  addLight("point", TAPE, 2, [-3, 2, -6], 8);
  addLight("point", SIREN_B, 2, [3, 2, -6], 8);
  _dust(200);
  _cam(0, 2.2, 5, 0, 1, -5);
  tjs.animCallbacks.push(function (t) {
    l.position.y = 1.5 + Math.sin(t * 2) * 0.2;
    r.position.y = 1.5 + Math.cos(t * 2) * 0.2;
    l.rotation.y = t;
    r.rotation.y = -t;
  });
}

// === UPDATE SCENE: según pantalla y paso ===
function updateThreeScene() {
  if (!tjs || !threeEnabled) return;
  var target;
  if (state.screen === "title" || state.screen === "intro") target = "title";
  else if (state.screen === "gameover") target = "gameover";
  else {
    var s = state.step;
    if (s >= 17) target = "victory";
    else if (s === 6 || s === 11) target = "branch";
    else if (s <= 2) target = "escena";
    else if (s <= 5) target = "laboratorio";
    else if (s <= 8) target = state.branch1 === "B" ? "deposito" : "pizarra";
    else if (s <= 10) target = "archivo";
    else if (s <= 13)
      target = state.branch2 === "D" ? "rueda" : "interrogatorio";
    else target = "juicio";
  }
  if (tjs.currentScene === target) return;
  var map = {
    title: buildTitleScene,
    escena: buildEscenaScene,
    laboratorio: buildLaboratorioScene,
    pizarra: buildPizarraScene,
    deposito: buildDepositoScene,
    archivo: buildArchivoScene,
    interrogatorio: buildInterrogatorioScene,
    rueda: buildRuedaScene,
    juicio: buildJuicioScene,
    victory: buildVictoryScene,
    gameover: buildGameOverScene,
    branch: buildBranchScene,
  };
  map[target]();
  var app = document.getElementById("app");
  if (app) {
    var glow = {
      pizarra: "rgba(255,45,45,.22)",
      deposito: "rgba(255,45,45,.22)",
      interrogatorio: "rgba(255,242,204,.18)",
      rueda: "rgba(45,107,255,.25)",
      juicio: "rgba(245,197,24,.22)",
      gameover: "rgba(255,34,34,.3)",
      victory: "rgba(255,215,0,.28)",
    };
    app.style.boxShadow = "0 0 60px " + (glow[target] || "rgba(45,107,255,.2)");
  }
}
