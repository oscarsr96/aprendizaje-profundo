// === AJUSTES DE ESTILO DEL TEMA (restos de color de la plantilla) ===
(function () {
  var st = document.createElement("style");
  st.textContent =
    ".phrase-box{background:linear-gradient(135deg,rgba(20,30,62,.94),rgba(8,12,28,.94))!important;border-color:#c9973a!important;box-shadow:0 0 40px rgba(224,168,62,.25),inset 0 0 30px rgba(0,0,0,.3)!important}" +
    "#toggle3d{background:rgba(8,12,28,.75)!important}" +
    ".title-screen .swords{letter-spacing:.2em}";
  document.head.appendChild(st);
})();

// === RENDER: pantallas temáticas ===
function renderTitle(app) {
  app.innerHTML =
    '<div class="screen title-screen">' +
    '<div class="swords">&#9203; &#9881; &#8987;</div>' +
    "<h1>PROTOCOLO<br>CRONOS</h1>" +
    '<p class="subtitle">— Escape Room · Tema 1 · Panorámica y estado del arte —</p>' +
    '<input type="text" id="nameInput" placeholder="Tu nombre y apellido" maxlength="40" autocomplete="off">' +
    '<button onclick="startGame()">&#9654; ARRANCAR LA MÁQUINA</button>' +
    '<p class="instructions">Historia · Capas · Tareas · Representación y generación<br>Aprendizaje Profundo · CUNEF</p>' +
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
    "<h2>&#9888; LA LÍNEA TEMPORAL SE ROMPE</h2>" +
    '<p>Viajero/a <span class="name-display">' +
    state.name +
    "</span>: alguien ha desordenado la historia de la inteligencia artificial. Los hitos están fuera de su sitio y, si nadie los recoloca, el presente de la IA dejará de existir.</p>" +
    "<p>CRONOS, la máquina del tiempo, te llevará de la primera neurona artificial hasta hoy. En cada época tendrás que superar una prueba: <strong>15 en total</strong>, sobre <em>historia</em>, <em>capas y aprendizaje</em>, <em>tareas</em> y <em>representación y generación</em>. Dos veces el portal se bifurcará y tendrás que elegir época.</p>" +
    '<p class="warning">&#9829;&#9829;&#9829; Tienes 3 vidas. Cada respuesta incorrecta resta una. Si las pierdes todas, la paradoja temporal te devuelve al principio.</p>' +
    "<p>Selecciona una opción o escribe tu respuesta y pulsa <strong>CONFIRMAR</strong> (o Enter). El botón <strong>REFERENCIA</strong> abre un resumen del tema: te orienta, pero no te da las respuestas.</p>" +
    '<p class="note">Las preguntas dependen de tu nombre y de la fecha: cada persona tiene su propio viaje. Al terminar obtendrás un código de verificación para el profesor.</p>' +
    '<button onclick="startAdventure()">&#9203; SALTAR A 1943</button>' +
    "</div>";
}

function renderBranch(app, id) {
  var html = '<div class="screen branch-screen">';
  if (id === 1) {
    html +=
      "<h2>&#9888; EL PORTAL SE BIFURCA</h2>" +
      '<p class="narrative">El perceptrón prometía mucho, pero el camino a 2012 no fue recto. CRONOS abre dos portales. Elige época.</p>' +
      '<div class="branch-options">' +
      '<div class="branch-card" onclick="chooseBranch(1,\'A\')"><div class="icon">&#10052;</div><h3>INVIERNO DE LA IA</h3><p>Viaja a los años en que la investigación se congeló.</p></div>' +
      '<div class="branch-card" onclick="chooseBranch(1,\'B\')"><div class="icon">&#128295;</div><h3>1986 · TALLER DEL ERROR</h3><p>Visita el taller donde el error aprende a viajar hacia atrás.</p></div>' +
      "</div>";
  } else {
    html +=
      "<h2>&#9888; ÚLTIMO SALTO</h2>" +
      '<p class="narrative">Las GPU ya zumban. Antes de volver al presente, el portal te ofrece dos destinos del deep learning moderno.</p>' +
      '<div class="branch-options">' +
      '<div class="branch-card" onclick="chooseBranch(2,\'C\')"><div class="icon">&#127917;</div><h3>FORJA DE LAS GAN</h3><p>Entra donde dos redes se enfrentan para crear.</p></div>' +
      '<div class="branch-card" onclick="chooseBranch(2,\'D\')"><div class="icon">&#128218;</div><h3>2017 · BIBLIOTECA DE LA ATENCIÓN</h3><p>Sube a la torre donde cada palabra mira a las demás.</p></div>' +
      "</div>";
  }
  html += "</div>";
  app.innerHTML = html;
}

function renderGameOver(app) {
  app.innerHTML =
    '<div class="screen gameover-screen">' +
    '<div class="skull">&#8987;</div>' +
    "<h1>PARADOJA TEMPORAL</h1>" +
    "<p>Demasiados hitos fuera de su sitio: la línea temporal se ha colapsado.<br>Repasa el Tema 1 y vuelve a intentarlo.</p>" +
    '<button onclick="restartGame()">&#8635; REINICIAR EL VIAJE</button>' +
    "</div>";
}

function renderVictory(app) {
  var code = getCompletionCode();
  var phrase = PHRASES[getFinalPhraseIndex()] || PHRASES[0];
  var routes = { A: "Invierno", B: "1986", C: "GAN", D: "Atención" };
  app.innerHTML =
    '<div class="screen victory-screen">' +
    '<div class="trophy">&#127942;</div>' +
    "<h1>LÍNEA TEMPORAL REPARADA</h1>" +
    '<p class="subtitle" style="font-size:.7em;margin-top:10px">Cada hito de la IA vuelve a estar en su sitio.</p>' +
    '<div class="phrase-box"><p class="phrase-text">&laquo; ' +
    phrase +
    " &raquo;</p></div>" +
    '<div class="completion-info">' +
    '<p>Viajero/a: <span class="name-display">' +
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
    '<button onclick="restartGame()">&#8635; NUEVO VIAJE</button>' +
    "</div>";
}

// === ESCENAS 3D (viaje en el tiempo: latón y ámbar sobre azul noche) ===
var BRASS = 0xc9973a,
  AMBER = 0xffb347,
  GOLD = 0xffd27a,
  NIGHT = 0x0b1224,
  ICE = 0x9fd4ff,
  RUST = 0x8a4b1c,
  WOOD = 0x3a2614;
function _baseScene(name, fogDensity) {
  clearScene();
  tjs.currentScene = name;
  tjs.scene.fog = new THREE.FogExp2(NIGHT, fogDensity || 0.05);
  addLight("ambient", 0x4a5a80, 0.6);
}
function _cam(x, y, z, lx, ly, lz) {
  tjs.camera.position.set(x, y, z);
  tjs.camera.lookAt(lx, ly, lz);
}
function _glowMat(color, intensity) {
  return new THREE.MeshStandardMaterial({
    color: color,
    emissive: color,
    emissiveIntensity: intensity || 0.6,
    roughness: 0.4,
    metalness: 0.4,
  });
}
function _metal(color) {
  return new THREE.MeshStandardMaterial({
    color: color,
    roughness: 0.35,
    metalness: 0.85,
    emissive: color,
    emissiveIntensity: 0.12,
  });
}
function _wireMat(color, opacity) {
  return new THREE.MeshBasicMaterial({
    color: color,
    wireframe: true,
    transparent: true,
    opacity: opacity || 0.5,
  });
}
function _addLine(a, b, color, opacity) {
  var g = new THREE.BufferGeometry().setFromPoints([a, b]);
  var l = new THREE.Line(
    g,
    new THREE.LineBasicMaterial({
      color: color,
      transparent: true,
      opacity: opacity || 0.4,
    }),
  );
  tjs.scene.add(l);
  tjs.sceneObjects.push(l);
  return l;
}
// «Polvo del tiempo»: partículas que suben en espiral (o caen, si fall = true)
function _timeDust(count, color, fall, size) {
  var geo = new THREE.BufferGeometry();
  var pos = new Float32Array(count * 3);
  for (var i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 20;
    pos[i * 3 + 1] = Math.random() * 10;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  var pts = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: color || AMBER,
      size: size || 0.06,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  tjs.scene.add(pts);
  tjs.sceneObjects.push(pts);
  tjs.animCallbacks.push(function (t) {
    var p = pts.geometry.attributes.position.array;
    for (var j = 0; j < count; j++) {
      if (fall) {
        p[j * 3 + 1] -= 0.015 + (j % 4) * 0.006;
        p[j * 3] += Math.sin(t + j) * 0.004;
        if (p[j * 3 + 1] < 0) p[j * 3 + 1] = 10;
      } else {
        p[j * 3 + 1] += 0.008 + (j % 5) * 0.003;
        p[j * 3] += Math.cos(t * 0.7 + j) * 0.004;
        if (p[j * 3 + 1] > 10) p[j * 3 + 1] = 0;
      }
    }
    pts.geometry.attributes.position.needsUpdate = true;
  });
  return pts;
}
// Reloj de latón: aro, 12 marcas y dos agujas que giran desde el centro
function _clock(pos, r, faceColor) {
  addObj(new THREE.TorusGeometry(r, r * 0.07, 12, 64), _metal(BRASS), pos);
  addObj(
    new THREE.CircleGeometry(r * 0.95, 48),
    new THREE.MeshStandardMaterial({
      color: faceColor || 0x141c38,
      roughness: 0.8,
      metalness: 0.2,
      side: THREE.DoubleSide,
    }),
    [pos[0], pos[1], pos[2] - 0.02],
  );
  for (var k = 0; k < 12; k++) {
    var a = (k / 12) * Math.PI * 2;
    addObj(
      new THREE.BoxGeometry(r * 0.05, k % 3 === 0 ? r * 0.18 : r * 0.1, 0.03),
      _glowMat(GOLD, 0.8),
      [
        pos[0] + Math.sin(a) * r * 0.82,
        pos[1] + Math.cos(a) * r * 0.82,
        pos[2] + 0.02,
      ],
      [0, 0, -a],
    );
  }
  var hg = new THREE.BoxGeometry(r * 0.06, r * 0.75, 0.03);
  hg.translate(0, r * 0.37, 0);
  var mg = new THREE.BoxGeometry(r * 0.08, r * 0.5, 0.03);
  mg.translate(0, r * 0.25, 0);
  var minute = addObj(hg, _glowMat(AMBER, 1), [pos[0], pos[1], pos[2] + 0.05]);
  var hour = addObj(mg, _glowMat(GOLD, 1), [pos[0], pos[1], pos[2] + 0.06]);
  addObj(new THREE.SphereGeometry(r * 0.07, 12, 12), _metal(BRASS), [
    pos[0],
    pos[1],
    pos[2] + 0.08,
  ]);
  return { minute: minute, hour: hour };
}
// Portal temporal: anillos de latón que giran en ejes distintos
function _portal(pos, r) {
  var rings = [];
  for (var i = 0; i < 3; i++) {
    rings.push(
      addObj(
        new THREE.TorusGeometry(r - i * 0.35, 0.05, 10, 72),
        _glowMat(i === 1 ? GOLD : BRASS, 0.9),
        pos,
      ),
    );
  }
  var core = addObj(
    new THREE.CircleGeometry(r - 0.9, 48),
    new THREE.MeshBasicMaterial({
      color: AMBER,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    pos,
  );
  return { rings: rings, core: core };
}
function _spinPortal(P, t, speed) {
  var s = speed || 1;
  P.rings[0].rotation.y = t * 0.6 * s;
  P.rings[1].rotation.x = t * 0.8 * s;
  P.rings[2].rotation.y = -t * 0.5 * s;
  P.rings[2].rotation.x = t * 0.3 * s;
  P.core.material.opacity = 0.12 + 0.1 * Math.abs(Math.sin(t * 1.5));
}
function _floor() {
  addGround(0x0a1020);
  var grid = new THREE.GridHelper(30, 30, BRASS, 0x1c2a50);
  grid.material.transparent = true;
  grid.material.opacity = 0.25;
  grid.position.y = 0.01;
  tjs.scene.add(grid);
  tjs.sceneObjects.push(grid);
}

function buildTitleScene() {
  if (!tjs) return;
  _baseScene("title", 0.035);
  var P = _portal([0, 2.4, -3], 2.2);
  var C = _clock([0, 2.4, -3.3], 1.1);
  addLight("point", AMBER, 3, [0, 2.4, 0], 10);
  _timeDust(450, AMBER);
  _cam(0, 2.4, 8, 0, 2.2, 0);
  tjs.animCallbacks.push(function (t) {
    _spinPortal(P, t, 1);
    C.minute.rotation.z = -t * 1.2;
    C.hour.rotation.z = -t * 0.1;
    tjs.camera.position.x = Math.sin(t * 0.15) * 2;
    tjs.camera.lookAt(0, 2.2, 0);
  });
}
function buildNeuronaScene() {
  // 1943: despacho con una única neurona artificial (entradas → nodo → salida)
  if (!tjs) return;
  _baseScene("neurona", 0.05);
  _floor();
  var desk = new THREE.MeshStandardMaterial({
    color: WOOD,
    roughness: 0.8,
    metalness: 0.1,
  });
  addObj(new THREE.BoxGeometry(5, 0.15, 2), desk, [0, 1, -2.5]);
  addObj(new THREE.BoxGeometry(0.15, 1, 0.15), desk, [-2.3, 0.5, -1.7]);
  addObj(new THREE.BoxGeometry(0.15, 1, 0.15), desk, [2.3, 0.5, -1.7]);
  var neuron = addObj(
    new THREE.SphereGeometry(0.45, 24, 24),
    _glowMat(AMBER, 0.8),
    [0.6, 2.6, -2.5],
  );
  var ins = [];
  for (var i = 0; i < 4; i++) {
    var p = new THREE.Vector3(-2.2, 1.7 + i * 0.6, -2.5);
    ins.push(
      addObj(new THREE.SphereGeometry(0.14, 12, 12), _glowMat(GOLD, 0.6), [
        p.x,
        p.y,
        p.z,
      ]),
    );
    _addLine(p, new THREE.Vector3(0.6, 2.6, -2.5), BRASS, 0.6);
  }
  _addLine(
    new THREE.Vector3(0.6, 2.6, -2.5),
    new THREE.Vector3(2.6, 2.6, -2.5),
    GOLD,
    0.8,
  );
  var C = _clock([3.4, 3.4, -4.5], 0.7);
  addLight("point", AMBER, 2.2, [0, 3.5, 0], 9);
  _timeDust(200, AMBER);
  _cam(0, 2.6, 6, 0, 2.2, -2.5);
  tjs.animCallbacks.push(function (t) {
    var fire = Math.abs(Math.sin(t * 1.6));
    neuron.material.emissiveIntensity = 0.4 + fire;
    for (var i = 0; i < ins.length; i++)
      ins[i].material.emissiveIntensity = 0.3 + Math.abs(Math.sin(t * 2 + i));
    C.minute.rotation.z = -t * 0.8;
    C.hour.rotation.z = -t * 0.07;
  });
}
function buildPerceptronScene() {
  // 1957: panel de bombillas (fotocélulas) y cables hacia la máquina
  if (!tjs) return;
  _baseScene("perceptron", 0.05);
  _floor();
  var panel = new THREE.MeshStandardMaterial({
    color: 0x1a2240,
    roughness: 0.6,
    metalness: 0.6,
  });
  addObj(new THREE.BoxGeometry(4.4, 3.4, 0.2), panel, [-1.2, 2.1, -3.2]);
  var bulbs = [];
  for (var i = 0; i < 8; i++)
    for (var j = 0; j < 6; j++)
      bulbs.push(
        addObj(new THREE.SphereGeometry(0.13, 10, 10), _glowMat(AMBER, 0.3), [
          -2.95 + i * 0.5,
          0.85 + j * 0.5,
          -3.05,
        ]),
      );
  var box = addObj(
    new THREE.BoxGeometry(1.2, 2.2, 1.2),
    _metal(BRASS),
    [2.8, 1.1, -2.6],
  );
  for (var k = 0; k < 6; k++)
    _addLine(
      new THREE.Vector3(1, 1 + k * 0.4, -3.05),
      new THREE.Vector3(2.2, 1.4 + k * 0.15, -2.6),
      GOLD,
      0.5,
    );
  var lamp = addObj(
    new THREE.SphereGeometry(0.22, 16, 16),
    _glowMat(GOLD, 1),
    [2.8, 2.5, -2.6],
  );
  addLight("point", AMBER, 2.2, [0, 3.5, 0.5], 10);
  _timeDust(150, GOLD);
  _cam(0.4, 2.5, 6.2, 0.2, 2, -3);
  tjs.animCallbacks.push(function (t) {
    for (var i = 0; i < bulbs.length; i++) {
      var x = Math.floor(i / 6) - 3.5,
        y = (i % 6) - 2.5;
      var on = Math.sin(t * 1.2 + (x * x + y * y) * 0.25) > 0.2;
      bulbs[i].material.emissiveIntensity = on ? 1.1 : 0.12;
    }
    lamp.material.emissiveIntensity = 0.5 + Math.abs(Math.sin(t * 2.4));
    box.rotation.y = Math.sin(t * 0.5) * 0.1;
  });
}
function buildInviernoScene() {
  // Rama A: invierno de la IA, cristales de hielo, nieve y un reloj helado
  if (!tjs) return;
  _baseScene("invierno", 0.06);
  addGround(0x16233f);
  var crystals = [];
  for (var i = 0; i < 9; i++) {
    var a = (i / 9) * Math.PI * 2;
    crystals.push(
      addObj(
        new THREE.OctahedronGeometry(0.35 + (i % 3) * 0.2, 0),
        new THREE.MeshStandardMaterial({
          color: ICE,
          emissive: ICE,
          emissiveIntensity: 0.35,
          roughness: 0.1,
          metalness: 0.2,
          transparent: true,
          opacity: 0.8,
        }),
        [Math.cos(a) * 3.6, 0.6 + (i % 3) * 0.4, -3 + Math.sin(a) * 2],
      ),
    );
  }
  var C = _clock([0, 2.5, -3.5], 1.2, 0x1c2c4c);
  addLight("point", ICE, 2, [0, 4, 0], 10);
  addLight("point", AMBER, 0.8, [0, 2.5, -2], 5);
  _timeDust(600, 0xeaf4ff, true, 0.07);
  _cam(0, 2.4, 6.5, 0, 2.2, -3);
  tjs.animCallbacks.push(function (t) {
    // Las agujas casi congeladas: avanzan a tirones
    C.minute.rotation.z = -Math.floor(t * 0.5) * 0.1;
    C.hour.rotation.z = -0.9;
    for (var i = 0; i < crystals.length; i++)
      crystals[i].rotation.y = t * 0.2 + i;
  });
}
function buildTallerScene() {
  // Rama B: 1986, red por capas con pulsos de error que viajan hacia atrás
  if (!tjs) return;
  _baseScene("taller", 0.05);
  _floor();
  var layers = [4, 5, 5, 2],
    nodes = [];
  for (var L = 0; L < layers.length; L++) {
    nodes.push([]);
    for (var n = 0; n < layers[L]; n++) {
      var p = new THREE.Vector3(
        -3.6 + L * 2.4,
        2.3 + (n - (layers[L] - 1) / 2) * 0.75,
        -2.5,
      );
      nodes[L].push({
        p: p,
        m: addObj(
          new THREE.SphereGeometry(0.18, 14, 14),
          _glowMat(BRASS, 0.5),
          [p.x, p.y, p.z],
        ),
      });
    }
  }
  for (var L2 = 0; L2 < layers.length - 1; L2++)
    for (var a = 0; a < nodes[L2].length; a++)
      for (var b = 0; b < nodes[L2 + 1].length; b++)
        _addLine(nodes[L2][a].p, nodes[L2 + 1][b].p, 0x6a5a40, 0.35);
  var pulses = [];
  for (var k = 0; k < 10; k++)
    pulses.push(
      addObj(
        new THREE.SphereGeometry(0.09, 8, 8),
        _glowMat(0xff7a3d, 1.5),
        [0, 0, 0],
      ),
    );
  addLight("point", AMBER, 2.2, [0, 3.5, 1], 10);
  _timeDust(120, AMBER);
  _cam(0, 2.6, 6.5, 0, 2.2, -2.5);
  tjs.animCallbacks.push(function (t) {
    // El error nace en la salida y retrocede capa a capa
    var phase = (t * 0.5) % 1;
    var layerLit = 3 - Math.floor(phase * 4);
    for (var L = 0; L < nodes.length; L++)
      for (var n = 0; n < nodes[L].length; n++)
        nodes[L][n].m.material.emissiveIntensity = L === layerLit ? 1.4 : 0.35;
    for (var k = 0; k < pulses.length; k++) {
      var u = 1 - ((t * 0.25 + k / pulses.length) % 1),
        x = -3.6 + u * 7.2;
      pulses[k].position.set(x, 2.3 + Math.sin(k * 2.3 + t) * 1.1, -2.5);
    }
  });
}
function buildGpuScene() {
  // 2012: filas de GPU con ventiladores y barras del error de ImageNet (25 → 15 → 3)
  if (!tjs) return;
  _baseScene("gpu", 0.05);
  _floor();
  var fans = [];
  var caseMat = new THREE.MeshStandardMaterial({
    color: 0x1b2444,
    roughness: 0.5,
    metalness: 0.7,
  });
  for (var i = 0; i < 6; i++) {
    var side = (i % 2) * 2 - 1,
      z = -0.5 - Math.floor(i / 2) * 2.4;
    addObj(new THREE.BoxGeometry(0.5, 1.4, 2), caseMat, [side * 3.4, 0.9, z]);
    for (var f = 0; f < 2; f++) {
      var fan = addObj(
        new THREE.TorusGeometry(0.28, 0.04, 6, 6),
        _glowMat(AMBER, 0.9),
        [side * 3.12, 0.9, z - 0.5 + f],
        [0, Math.PI / 2, 0],
      );
      fans.push(fan);
    }
  }
  var heights = [2.5, 1.5, 0.3],
    bars = [];
  for (var b = 0; b < 3; b++) {
    bars.push(
      addObj(
        new THREE.BoxGeometry(0.7, 1, 0.7),
        _glowMat(b === 2 ? GOLD : BRASS, 0.7),
        [-1.2 + b * 1.2, 0, -3],
      ),
    );
  }
  addLight("point", AMBER, 2.5, [0, 4, 0], 10);
  _timeDust(200, GOLD);
  _cam(0, 2.8, 6, 0, 1.3, -3);
  tjs.animCallbacks.push(function (t) {
    for (var i = 0; i < fans.length; i++) fans[i].rotation.x = t * 6;
    var grow = Math.min(1, (t % 8) / 2.5);
    for (var b = 0; b < bars.length; b++) {
      var h = Math.max(0.05, heights[b] * grow);
      bars[b].scale.y = h;
      bars[b].position.y = h / 2;
    }
  });
}
function buildForjaScene() {
  // Rama C: generador (yunque) lanza falsificaciones hacia el discriminador (ojo de latón)
  if (!tjs) return;
  _baseScene("forja", 0.05);
  _floor();
  var gen = addObj(
    new THREE.BoxGeometry(1.2, 1.2, 1.2),
    _glowMat(0xd9822b, 0.8),
    [-3.2, 1.4, -2],
  );
  var disc = addObj(
    new THREE.SphereGeometry(0.75, 24, 24),
    _glowMat(ICE, 0.7),
    [3.2, 1.7, -2],
  );
  var lid = addObj(
    new THREE.TorusGeometry(0.95, 0.06, 10, 48),
    _metal(BRASS),
    [3.2, 1.7, -2],
  );
  var shots = [];
  for (var k = 0; k < 14; k++)
    shots.push(
      addObj(
        new THREE.TetrahedronGeometry(0.16),
        _glowMat(k % 2 ? GOLD : AMBER, 1.2),
        [0, 0, 0],
      ),
    );
  addLight("point", AMBER, 2.2, [-3, 3, 0], 8);
  addLight("point", ICE, 1.6, [3, 3, 0], 8);
  _timeDust(150, AMBER);
  _cam(0, 2.5, 6.5, 0, 1.7, -2);
  tjs.animCallbacks.push(function (t) {
    gen.rotation.y = t * 0.8;
    gen.rotation.x = t * 0.4;
    disc.scale.setScalar(1 + Math.sin(t * 3) * 0.06);
    lid.rotation.y = t;
    for (var k = 0; k < shots.length; k++) {
      var u = (t * 0.35 + k / shots.length) % 1;
      shots[k].position.set(
        -3.2 + u * 6.4,
        1.5 + Math.sin(u * Math.PI) * 1.4,
        -2 + Math.sin(k) * 0.5,
      );
      shots[k].rotation.y = t * 3;
    }
  });
}
function buildAtencionScene() {
  // Rama D: 2017, torre de bloques; cada «palabra» mira a todas las demás
  if (!tjs) return;
  _baseScene("atencion", 0.045);
  _floor();
  var blocks = [];
  for (var i = 0; i < 6; i++)
    blocks.push(
      addObj(
        new THREE.BoxGeometry(2.2 - i * 0.18, 0.45, 1.2),
        _metal(i % 2 ? BRASS : 0x7a5a24),
        [0, 0.3 + i * 0.55, -3],
      ),
    );
  var n = 7,
    P = [],
    nodes = [];
  for (var k = 0; k < n; k++) {
    var a = (k / n) * Math.PI * 2;
    var p = new THREE.Vector3(
      Math.cos(a) * 2.8,
      2.4 + Math.sin(a * 2) * 0.5,
      -3 + Math.sin(a) * 2.2,
    );
    P.push(p);
    nodes.push(
      addObj(new THREE.SphereGeometry(0.17, 14, 14), _glowMat(GOLD, 1.1), [
        p.x,
        p.y,
        p.z,
      ]),
    );
  }
  var lines = [];
  for (var x = 0; x < n; x++)
    for (var y = x + 1; y < n; y++)
      lines.push(_addLine(P[x], P[y], AMBER, 0.3));
  addLight("point", AMBER, 2.2, [0, 4, 0], 10);
  _timeDust(150, GOLD);
  _cam(0, 3, 6.8, 0, 2.2, -3);
  tjs.animCallbacks.push(function (t) {
    for (var i = 0; i < lines.length; i++)
      lines[i].material.opacity =
        0.06 + 0.7 * Math.pow(Math.abs(Math.sin(t * 0.9 + i * 0.7)), 4);
    for (var b = 0; b < blocks.length; b++)
      blocks[b].rotation.y = Math.sin(t * 0.4 + b * 0.5) * 0.25;
    tjs.camera.position.x = Math.sin(t * 0.2) * 1.4;
    tjs.camera.lookAt(0, 2.2, -3);
  });
}
function buildPresenteScene() {
  // Hoy: la línea temporal con sus hitos y el portal de vuelta al fondo
  if (!tjs) return;
  _baseScene("presente", 0.04);
  _floor();
  var years = 7,
    marks = [];
  addObj(
    new THREE.CylinderGeometry(0.04, 0.04, 10, 8),
    _glowMat(BRASS, 0.8),
    [0, 0.6, -1.5],
    [0, 0, Math.PI / 2],
  );
  for (var i = 0; i < years; i++) {
    var x = -4.5 + i * 1.5;
    marks.push(
      addObj(new THREE.SphereGeometry(0.16, 14, 14), _glowMat(GOLD, 0.4), [
        x,
        0.6,
        -1.5,
      ]),
    );
    addObj(
      new THREE.CylinderGeometry(0.02, 0.02, 0.5, 6),
      _glowMat(BRASS, 0.6),
      [x, 0.85, -1.5],
    );
  }
  var P = _portal([0, 2.8, -4.5], 2);
  var C = _clock([0, 2.8, -4.8], 1);
  addLight("point", AMBER, 2.5, [0, 3, -1], 10);
  _timeDust(300, AMBER);
  _cam(0, 2.3, 5.5, 0, 1.8, -3);
  tjs.animCallbacks.push(function (t) {
    _spinPortal(P, t, 0.8);
    C.minute.rotation.z = -t * 0.6;
    C.hour.rotation.z = -t * 0.05;
    var lit = Math.floor(t * 1.2) % (years + 2);
    for (var i = 0; i < marks.length; i++)
      marks[i].material.emissiveIntensity = i <= lit ? 1.3 : 0.25;
  });
}
function buildVictoryScene() {
  if (!tjs) return;
  _baseScene("victory", 0.03);
  var P = _portal([0, 2.5, -2], 2.3);
  var C = _clock([0, 2.5, -2.3], 1.2, 0x2a2410);
  addLight("point", GOLD, 3, [0, 3, 1], 10);
  _timeDust(700, GOLD);
  _cam(0, 2.6, 7, 0, 2.4, -1);
  tjs.animCallbacks.push(function (t) {
    _spinPortal(P, t, 1.4);
    // Las agujas marcan una hora fija: el tiempo está reparado
    C.minute.rotation.z = 0;
    C.hour.rotation.z = -Math.PI / 6;
  });
}
function buildGameOverScene() {
  if (!tjs) return;
  _baseScene("gameover", 0.07);
  addLight("point", 0xff3b2f, 2.2, [0, 3, 1], 8);
  var C = _clock([0, 2.4, -1.5], 1.3, 0x2a1010);
  var shards = [];
  for (var i = 0; i < 18; i++)
    shards.push(
      addObj(
        new THREE.TetrahedronGeometry(0.12 + Math.random() * 0.12),
        _glowMat(0xff4a3a, 0.8),
        [0, 0, 0],
      ),
    );
  _timeDust(400, 0xff5a3a, true);
  _cam(0, 2.4, 7, 0, 2.2, -1);
  tjs.animCallbacks.push(function (t) {
    // Agujas descontroladas y fragmentos que se escapan del reloj
    C.minute.rotation.z = t * 4;
    C.hour.rotation.z = -t * 2.5;
    for (var i = 0; i < shards.length; i++) {
      var u = (t * 0.2 + i / shards.length) % 1,
        a = i * 2.1;
      shards[i].position.set(
        Math.cos(a) * (1.4 + u * 3),
        2.4 + Math.sin(a) * (1.4 + u * 3) - u * 1.5,
        -1.5,
      );
      shards[i].rotation.x = t * 2 + i;
    }
  });
}
function buildBranchScene() {
  if (!tjs) return;
  _baseScene("branch", 0.05);
  _floor();
  var L = _portal([-3, 2.2, -5], 1.4);
  var R = _portal([3, 2.2, -5], 1.4);
  addObj(
    new THREE.BoxGeometry(0.18, 0.03, 6),
    _glowMat(BRASS, 0.7),
    [-1.6, 0.03, -3],
    [0, 0.38, 0],
  );
  addObj(
    new THREE.BoxGeometry(0.18, 0.03, 6),
    _glowMat(GOLD, 0.7),
    [1.6, 0.03, -3],
    [0, -0.38, 0],
  );
  addLight("point", AMBER, 2, [-3, 2.5, -3.5], 8);
  addLight("point", GOLD, 2, [3, 2.5, -3.5], 8);
  _timeDust(250, AMBER);
  _cam(0, 2.2, 5, 0, 1.6, -5);
  tjs.animCallbacks.push(function (t) {
    _spinPortal(L, t, 1);
    _spinPortal(R, t + 1.5, -1);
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
    else if (s <= 2) target = "neurona";
    else if (s <= 5) target = "perceptron";
    else if (s <= 8) target = state.branch1 === "B" ? "taller" : "invierno";
    else if (s <= 10) target = "gpu";
    else if (s <= 13) target = state.branch2 === "D" ? "atencion" : "forja";
    else target = "presente";
  }
  if (tjs.currentScene === target) return;
  var map = {
    title: buildTitleScene,
    neurona: buildNeuronaScene,
    perceptron: buildPerceptronScene,
    invierno: buildInviernoScene,
    taller: buildTallerScene,
    gpu: buildGpuScene,
    forja: buildForjaScene,
    atencion: buildAtencionScene,
    presente: buildPresenteScene,
    victory: buildVictoryScene,
    gameover: buildGameOverScene,
    branch: buildBranchScene,
  };
  map[target]();
  var app = document.getElementById("app");
  if (app) {
    var glow = {
      invierno: "rgba(159,212,255,.25)",
      forja: "rgba(217,130,43,.28)",
      gameover: "rgba(255,59,47,.3)",
      victory: "rgba(255,210,122,.3)",
    };
    app.style.boxShadow =
      "0 0 60px " + (glow[target] || "rgba(224,168,62,.18)");
  }
}
