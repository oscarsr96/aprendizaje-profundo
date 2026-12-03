// === AJUSTES DE TEMA (paleta montaña y etiquetas de botones) ===
(function () {
  var st = document.createElement("style");
  st.textContent =
    ".phrase-box{background:linear-gradient(135deg,rgba(14,38,60,.92),rgba(8,22,38,.92))!important;border-color:#ff7a1a!important;box-shadow:0 0 40px rgba(255,122,26,.25),inset 0 0 30px rgba(0,0,0,.3)!important}" +
    "#toggle3d{background:rgba(8,20,34,.75)!important}" +
    ".title-screen h1{color:#ff8a33}" +
    ".title-screen .subtitle,.title-screen .instructions{color:#e6f1fa;text-shadow:0 1px 6px rgba(0,0,0,.9)}";
  document.head.appendChild(st);
  var h = document.querySelector("#schemaPanel h2");
  if (h) h.innerHTML = "&#128506; CUADERNO DE RUTA";
})();
function _relabelButtons() {
  var app = document.getElementById("app");
  if (!app) return;
  var c = app.querySelector(".confirm-btn");
  if (c) c.innerHTML = "&#9935; CONFIRMAR RESPUESTA";
  var r = app.querySelector(".schema-btn");
  if (r) r.innerHTML = "&#128506; REFERENCIA";
  var n = app.querySelectorAll(".next-btn");
  for (var i = 0; i < n.length; i++)
    if (n[i].textContent.indexOf("AVANZAR") !== -1)
      n[i].innerHTML = "DESCENDER &#8600;";
  var p = app.querySelector(".progress");
  if (p) p.innerHTML = p.innerHTML.replace("PRUEBA", "TRAMO");
}
var _renderChallengeBase = renderChallenge;
renderChallenge = function (app, ch) {
  _renderChallengeBase(app, ch);
  _relabelButtons();
};
var _submitAnswerBase = submitAnswer;
submitAnswer = function () {
  _submitAnswerBase();
  _relabelButtons();
};

// === RENDER: pantallas temáticas ===
function renderTitle(app) {
  app.innerHTML =
    '<div class="screen title-screen">' +
    '<div class="swords">&#127956; &#129495; &#9978;</div>' +
    "<h1>EXPEDICIÓN<br>GRADIENTE</h1>" +
    '<p class="subtitle">— Escape Room · Tema 2 · De la neurona al entrenamiento —</p>' +
    '<input type="text" id="nameInput" placeholder="Tu nombre y apellido" maxlength="40" autocomplete="off">' +
    '<button onclick="startGame()">&#129495; ENCORDARSE</button>' +
    '<p class="instructions">Perceptrón · MLP · Entrenamiento · Regularización<br>Aprendizaje Profundo · CUNEF</p>' +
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
    "<h2>&#9888; ATRAPADOS EN LA CIMA</h2>" +
    '<p>Jefe/a de cordada <span class="name-display">' +
    state.name +
    "</span>: la expedición GRADIENTE ha hecho cumbre, pero se echa encima la noche y el temporal. Hay que bajar al valle, el punto más bajo del paisaje: el <em>mínimo de la pérdida</em>.</p>" +
    "<p>La bajada tiene <strong>15 tramos</strong>. En cada uno tendrás que demostrar lo que sabes del Tema 2: la <em>neurona</em> (perceptrón), las <em>capas</em> (perceptrón multicapa), el <em>descenso</em> (entrenamiento) y cómo no perderse en la <em>tormenta</em> (sobreajuste y regularización). Dos veces el sendero se bifurca y tendrás que elegir.</p>" +
    '<p class="warning">&#9829;&#9829;&#9829; Tienes 3 vidas. Cada respuesta incorrecta resta una. Si las pierdes todas, el rescate te devuelve a la cima.</p>' +
    "<p>Selecciona una opción o escribe tu respuesta y pulsa <strong>CONFIRMAR</strong> (o Enter). El botón <strong>REFERENCIA</strong> abre el cuaderno de ruta: te orienta, pero no te da las respuestas.</p>" +
    '<p class="note">Las preguntas dependen de tu nombre y de la fecha: cada persona tiene su propia ruta. Al llegar al valle obtendrás un código de verificación para el profesor.</p>' +
    '<button onclick="startAdventure()">&#127956; EMPEZAR EL DESCENSO</button>' +
    "</div>";
}

function renderBranch(app, id) {
  var html = '<div class="screen branch-screen">';
  if (id === 1) {
    html +=
      "<h2>&#129517; EL SENDERO SE BIFURCA</h2>" +
      '<p class="narrative">La niebla se abre un momento y ves dos rutas. Las dos llevan al refugio del collado. Elige por dónde baja la cordada.</p>' +
      '<div class="branch-options">' +
      '<div class="branch-card" onclick="chooseBranch(1,\'A\')"><div class="icon">&#129482;</div><h3>CORREDOR DE GRIETAS</h3><p>Cruza el glaciar midiendo bien cada paso.</p></div>' +
      '<div class="branch-card" onclick="chooseBranch(1,\'B\')"><div class="icon">&#127788;</div><h3>ARISTA DEL VIENTO</h3><p>Avanza por la cresta, con la inercia de la cordada.</p></div>' +
      "</div>";
  } else {
    html +=
      "<h2>&#129517; ÚLTIMA BIFURCACIÓN</h2>" +
      '<p class="narrative">Desde el refugio se ve el valle. Quedan dos caminos hasta el campamento base, y ninguno es fácil.</p>' +
      '<div class="branch-options">' +
      '<div class="branch-card" onclick="chooseBranch(2,\'C\')"><div class="icon">&#9928;</div><h3>FRENTE DE TORMENTA</h3><p>Atraviesa el temporal sin perseguir cada ráfaga.</p></div>' +
      '<div class="branch-card" onclick="chooseBranch(2,\'D\')"><div class="icon">&#127794;</div><h3>BOSQUE DEL ATAJO</h3><p>Baja entre los pinos sin fiarte de las huellas viejas.</p></div>' +
      "</div>";
  }
  html += "</div>";
  app.innerHTML = html;
}

function renderGameOver(app) {
  app.innerHTML =
    '<div class="screen gameover-screen">' +
    '<div class="skull">&#127784;</div>' +
    "<h1>ALUD</h1>" +
    "<p>Demasiados pasos en falso: una avalancha ha barrido la ruta y el rescate te ha devuelto a la cima.<br>Repasa el Tema 2 y vuelve a intentarlo.</p>" +
    '<button onclick="restartGame()">&#8635; VOLVER A LA CIMA</button>' +
    "</div>";
}

function renderVictory(app) {
  var code = getCompletionCode();
  var phrase = PHRASES[getFinalPhraseIndex()] || PHRASES[0];
  var routes = { A: "Grietas", B: "Arista", C: "Tormenta", D: "Bosque" };
  app.innerHTML =
    '<div class="screen victory-screen">' +
    '<div class="trophy">&#9978;</div>' +
    "<h1>¡EN EL VALLE!</h1>" +
    '<p class="subtitle" style="font-size:.7em;margin-top:10px">La cordada ha llegado al campamento base: pérdida mínima.</p>' +
    '<div class="phrase-box"><p class="phrase-text">&laquo; ' +
    phrase +
    " &raquo;</p></div>" +
    '<div class="completion-info">' +
    '<p>Jefe/a de cordada: <span class="name-display">' +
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
    '<button onclick="restartGame()">&#8635; NUEVA EXPEDICIÓN</button>' +
    "</div>";
}

// === ESCENAS 3D (montaña: azul glaciar, nieve y naranja de seguridad) ===
var SNOW = 0xe6f0f8,
  ICE = 0x7fb8e0,
  ROCK = 0x3d4a58,
  ORANGE = 0xff7a1a,
  NIGHT = 0x0b1724;
function _baseScene(name, fogDensity, fogColor) {
  clearScene();
  tjs.currentScene = name;
  tjs.scene.fog = new THREE.FogExp2(fogColor || NIGHT, fogDensity || 0.04);
  addLight("ambient", 0x8fb3d9, 0.45);
  var hemi = new THREE.HemisphereLight(0xbfdcff, 0x1a2633, 0.55);
  tjs.scene.add(hemi);
  tjs.sceneObjects.push(hemi);
}
function _sun(color, intensity, pos) {
  var d = new THREE.DirectionalLight(color, intensity);
  d.position.set(pos[0], pos[1], pos[2]);
  tjs.scene.add(d);
  tjs.sceneObjects.push(d);
  return d;
}
function _cam(x, y, z, lx, ly, lz) {
  tjs.camera.position.set(x, y, z);
  tjs.camera.lookAt(lx, ly, lz);
}
function _noise(x, z) {
  return (
    Math.sin(x * 0.9 + z * 0.4) * 0.25 +
    Math.sin(x * 2.1 - z * 1.7) * 0.12 +
    Math.cos(z * 1.3 + x * 0.2) * 0.18
  );
}
// Terreno con altura h(x, z) y color por altitud (roca → nieve)
function _terrain(w, d, seg, hFn, pos, snowLine) {
  var geo = new THREE.PlaneGeometry(w, d, seg, seg);
  geo.rotateX(-Math.PI / 2);
  var p = geo.attributes.position,
    cols = new Float32Array(p.count * 3),
    c = new THREE.Color(),
    sl = snowLine === undefined ? 1.2 : snowLine;
  for (var i = 0; i < p.count; i++) {
    var x = p.getX(i),
      z = p.getZ(i),
      y = hFn(x, z);
    p.setY(i, y);
    var t = Math.max(
      0,
      Math.min(1, (y - sl) / 0.8 + 0.5 + Math.sin(x * 3.1 + z * 2.3) * 0.15),
    );
    c.setHex(ROCK).lerp(new THREE.Color(SNOW), t);
    cols[i * 3] = c.r;
    cols[i * 3 + 1] = c.g;
    cols[i * 3 + 2] = c.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  var m = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      flatShading: true,
      roughness: 0.95,
      metalness: 0,
    }),
  );
  if (pos) m.position.set(pos[0], pos[1], pos[2]);
  m.receiveShadow = true;
  tjs.scene.add(m);
  tjs.sceneObjects.push(m);
  return m;
}
// Nieve que cae (con viento lateral opcional)
function _snow(count, speed, wind, color, size) {
  var geo = new THREE.BufferGeometry(),
    pos = new Float32Array(count * 3);
  for (var i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 24;
    pos[i * 3 + 1] = Math.random() * 10;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  var pts = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: color || 0xffffff,
      size: size || 0.07,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    }),
  );
  tjs.scene.add(pts);
  tjs.sceneObjects.push(pts);
  var sp = speed || 0.02,
    wd = wind || 0;
  tjs.animCallbacks.push(function (t) {
    var a = pts.geometry.attributes.position.array;
    for (var j = 0; j < count; j++) {
      a[j * 3 + 1] -= sp + (j % 4) * sp * 0.3;
      a[j * 3] += wd + Math.sin(t + j) * 0.004;
      if (a[j * 3 + 1] < 0) a[j * 3 + 1] = 10;
      if (a[j * 3] > 12) a[j * 3] = -12;
      if (a[j * 3] < -12) a[j * 3] = 12;
    }
    pts.geometry.attributes.position.needsUpdate = true;
  });
  return pts;
}
function _mat(color, emissive, ei) {
  return new THREE.MeshStandardMaterial({
    color: color,
    emissive: emissive === undefined ? 0x000000 : emissive,
    emissiveIntensity: ei || 0,
    roughness: 0.7,
    metalness: 0.05,
  });
}
// Alpinista: cuerpo naranja, casco y mochila
function _climber(x, y, z, jacket) {
  var g = new THREE.Group();
  var body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.16, 0.5, 10),
    _mat(jacket || ORANGE, jacket || ORANGE, 0.25),
  );
  body.position.y = 0.45;
  var head = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 12, 12),
    _mat(0xf2c9a0),
  );
  head.position.y = 0.82;
  var helmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    _mat(0xffffff),
  );
  helmet.position.y = 0.86;
  var pack = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.3, 0.12),
    _mat(0x1f4f7a),
  );
  pack.position.set(0, 0.5, -0.16);
  var legs = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.08, 0.32, 8),
    _mat(0x223344),
  );
  legs.position.y = 0.16;
  g.add(body, head, helmet, pack, legs);
  g.position.set(x, y, z);
  tjs.scene.add(g);
  tjs.sceneObjects.push(g);
  return g;
}
function _rope(points, color) {
  var geo = new THREE.BufferGeometry().setFromPoints(points);
  var l = new THREE.Line(
    geo,
    new THREE.LineBasicMaterial({ color: color || ORANGE }),
  );
  tjs.scene.add(l);
  tjs.sceneObjects.push(l);
  return l;
}
function _cordada(base, dx, dz, hFn) {
  var cl = [],
    pts = [];
  for (var i = 0; i < 3; i++) {
    var x = base[0] + i * dx,
      z = base[2] + i * dz,
      y = hFn ? hFn(x, z) : base[1];
    cl.push(_climber(x, y, z, i === 1 ? 0xffb020 : ORANGE));
    pts.push(new THREE.Vector3(x, y + 0.55, z));
  }
  _rope(pts);
  return cl;
}
function _pine(x, y, z, s) {
  var k = s || 1;
  addObj(
    new THREE.CylinderGeometry(0.06 * k, 0.08 * k, 0.4 * k, 6),
    _mat(0x4a3322),
    [x, y + 0.2 * k, z],
  );
  addObj(new THREE.ConeGeometry(0.45 * k, 0.9 * k, 7), _mat(0x1f4a3a), [
    x,
    y + 0.75 * k,
    z,
  ]);
  addObj(new THREE.ConeGeometry(0.33 * k, 0.7 * k, 7), _mat(0x2a5d48), [
    x,
    y + 1.2 * k,
    z,
  ]);
  addObj(new THREE.ConeGeometry(0.16 * k, 0.32 * k, 7), _mat(SNOW), [
    x,
    y + 1.52 * k,
    z,
  ]);
}
function _tent(x, y, z, color, rot) {
  return addObj(
    new THREE.ConeGeometry(0.75, 0.9, 4),
    _mat(color || ORANGE, color || ORANGE, 0.2),
    [x, y + 0.45, z],
    [0, rot || Math.PI / 4, 0],
  );
}
function _flag(x, y, z) {
  addObj(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 6), _mat(0xcccccc), [
    x,
    y + 0.7,
    z,
  ]);
  return addObj(
    new THREE.BoxGeometry(0.6, 0.36, 0.02),
    _mat(ORANGE, ORANGE, 0.6),
    [x + 0.3, y + 1.22, z],
  );
}
function _peak(x, z) {
  // Montaña principal + montañas secundarias
  var r1 = (x * x + (z + 4) * (z + 4)) / 9;
  var r2 = ((x + 6) * (x + 6) + (z + 7) * (z + 7)) / 6;
  var r3 = ((x - 6.5) * (x - 6.5) + (z + 6) * (z + 6)) / 7;
  return (
    5.2 * Math.exp(-r1) +
    3.2 * Math.exp(-r2) +
    3.6 * Math.exp(-r3) +
    _noise(x, z) * 0.5 -
    0.3
  );
}

function buildTitleScene() {
  // Panorámica: la montaña, la cumbre con bandera y el camino de descenso en naranja
  if (!tjs) return;
  _baseScene("title", 0.035);
  _sun(0xcfe4ff, 0.9, [6, 10, 6]);
  _terrain(34, 26, 70, _peak, [0, 0, 0], 2.2);
  var flag = _flag(0, _peak(0, -4) - 0.1, -4);
  var steps = [];
  for (var i = 0; i < 26; i++) {
    var u = i / 25,
      x = Math.sin(u * 5) * 1.6 * u + u * 3,
      z = -4 + u * 7;
    steps.push(
      addObj(new THREE.SphereGeometry(0.08, 8, 8), _mat(ORANGE, ORANGE, 1.2), [
        x,
        _peak(x, z) + 0.12,
        z,
      ]),
    );
  }
  _snow(500, 0.015, 0.004);
  _cam(0, 5, 11, 0, 2.6, -3);
  tjs.animCallbacks.push(function (t) {
    flag.scale.x = 1 + Math.sin(t * 6) * 0.15;
    for (var i = 0; i < steps.length; i++)
      steps[i].material.emissiveIntensity =
        0.4 + 1.2 * Math.max(0, Math.sin(t * 2 - i * 0.35));
    tjs.camera.position.x = Math.sin(t * 0.12) * 3;
    tjs.camera.lookAt(0, 2.6, -3);
  });
  _applyViewShift();
}
function buildCimaScene() {
  // La cumbre: cordada de tres junto a la bandera, viento y nieve
  if (!tjs) return;
  _baseScene("cima", 0.045);
  _sun(0xcfe4ff, 0.8, [5, 8, 4]);
  var h = function (x, z) {
    return (
      2.2 * Math.exp(-(x * x + (z + 1) * (z + 1)) / 10) +
      _noise(x, z) * 0.2 -
      1.2
    );
  };
  _terrain(30, 24, 60, h, [0, 0, 0], -0.4);
  var flag = _flag(0.6, h(0.6, -1.2), -1.2);
  var cl = _cordada([-1.6, 0, 0.2], 0.9, 0.25, h);
  _snow(450, 0.02, 0.03);
  _cam(0, 2.6, 5.8, 0, 1, -1);
  tjs.animCallbacks.push(function (t) {
    flag.scale.x = 1 + Math.sin(t * 8) * 0.2;
    for (var i = 0; i < cl.length; i++)
      cl[i].rotation.y = Math.sin(t * 0.7 + i) * 0.4;
    tjs.camera.position.x = Math.sin(t * 0.2) * 0.8;
    tjs.camera.lookAt(0, 1, -1);
  });
}
function buildLaderaScene() {
  // Ladera en la niebla: una bola naranja baja a pasos, siguiendo la pendiente
  if (!tjs) return;
  _baseScene("ladera", 0.06, 0x1c3046);
  _sun(0xdce9f5, 0.5, [3, 8, 2]);
  var h = function (x, z) {
    return (
      0.18 * (x * x * 0.35 + (z + 2) * (z + 2) * 0.12) +
      _noise(x, z) * 0.15 -
      1.2
    );
  };
  _terrain(30, 26, 60, h, [0, 0, 0], 0.6);
  var ball = addObj(
    new THREE.SphereGeometry(0.22, 16, 16),
    _mat(ORANGE, ORANGE, 0.9),
    [0, 0, 0],
  );
  var marks = [];
  for (var k = 0; k < 8; k++)
    marks.push(
      addObj(
        new THREE.CylinderGeometry(0.1, 0.1, 0.03, 12),
        _mat(0xffd2a8, ORANGE, 0.6),
        [0, -10, 0],
      ),
    );
  addLight("point", ORANGE, 1.5, [0, 2, 0], 6);
  _snow(250, 0.012, 0.002);
  _cam(0, 3.2, 6, 0, 0, -2);
  tjs.animCallbacks.push(function (t) {
    // descenso del gradiente discreto desde (4, 3) hacia el mínimo (0, -2)
    var cyc = t % 9,
      n = Math.floor(cyc),
      fr = cyc - n,
      e = Math.min(1, fr * 2);
    var px = function (k) {
        return 2.6 * Math.pow(0.6, k);
      },
      pz = function (k) {
        return -2 + 3.6 * Math.pow(0.65, k);
      };
    var x = px(n) + (px(n + 1) - px(n)) * e,
      z = pz(n) + (pz(n + 1) - pz(n)) * e;
    ball.position.set(x, h(x, z) + 0.22 + Math.sin(e * Math.PI) * 0.3, z);
    for (var k = 0; k < marks.length; k++) {
      if (k <= n) marks[k].position.set(px(k), h(px(k), pz(k)) + 0.03, pz(k));
      else marks[k].position.y = -10;
    }
  });
}
function buildGrietasScene() {
  // Rama A · glaciar con grietas azules y la cordada saltándolas
  if (!tjs) return;
  _baseScene("grietas", 0.05);
  _sun(0xdcefff, 0.9, [4, 9, 5]);
  var h = function (x, z) {
    return _noise(x * 0.6, z * 0.6) * 0.15 - (z < -3 ? (z + 3) * -0.25 : 0);
  };
  _terrain(30, 26, 50, h, [0, 0, 0], -5);
  var cracks = [];
  for (var i = 0; i < 6; i++) {
    var c = addObj(
      new THREE.BoxGeometry(3 + (i % 3), 0.06, 0.28),
      _mat(0x0e3a66, ICE, 0.9),
      [(i % 2 ? 1.5 : -1.2) + Math.sin(i) * 0.8, 0.04, 1.5 - i * 1.4],
      [0, i % 2 ? 0.25 : -0.2, 0],
    );
    cracks.push(c);
  }
  // escalera de aluminio sobre una grieta
  addObj(
    new THREE.BoxGeometry(0.06, 0.06, 1.2),
    _mat(0xcfd8e0),
    [-0.25, 0.12, 0.1],
  );
  addObj(
    new THREE.BoxGeometry(0.06, 0.06, 1.2),
    _mat(0xcfd8e0),
    [0.25, 0.12, 0.1],
  );
  var cl = _cordada([-0.9, 0.05, 1.6], 0.75, -0.6);
  addLight("point", ICE, 1.5, [0, 1.5, -1], 8);
  _snow(200, 0.015, 0.006);
  _cam(0, 4.2, 6, 0, 0, -1.5);
  tjs.animCallbacks.push(function (t) {
    for (var i = 0; i < cracks.length; i++)
      cracks[i].material.emissiveIntensity =
        0.5 + 0.5 * Math.abs(Math.sin(t * 1.3 + i));
    for (var k = 0; k < cl.length; k++)
      cl[k].position.y = 0.05 + Math.max(0, Math.sin(t * 3 + k * 1.2)) * 0.12;
  });
}
function buildAristaScene() {
  // Rama B · cresta afilada con viento lateral
  if (!tjs) return;
  _baseScene("arista", 0.045);
  _sun(0xcfe4ff, 0.9, [-6, 8, 4]);
  var h = function (x, z) {
    return 2.6 - Math.abs(x) * 1.3 + _noise(x, z) * 0.25 - 0.08 * z * z * 0.1;
  };
  _terrain(30, 26, 70, h, [0, -1.4, 0], 0.4);
  var cl = [];
  for (var i = 0; i < 3; i++) {
    var z = 1.2 - i * 1.1;
    cl.push(_climber(0, h(0, z) - 1.4, z, i === 1 ? 0xffb020 : ORANGE));
  }
  _rope([
    new THREE.Vector3(0, h(0, 1.2) - 0.85, 1.2),
    new THREE.Vector3(0, h(0, 0.1) - 0.85, 0.1),
    new THREE.Vector3(0, h(0, -1) - 0.85, -1),
  ]);
  _snow(500, 0.008, 0.09, 0xdff1ff, 0.06);
  _cam(3.2, 2.8, 4.6, 0, 0.8, -1);
  tjs.animCallbacks.push(function (t) {
    for (var k = 0; k < cl.length; k++)
      cl[k].rotation.z = Math.sin(t * 2.2 + k) * 0.08;
    tjs.camera.position.y = 2.8 + Math.sin(t * 0.5) * 0.2;
    tjs.camera.lookAt(0, 0.8, -1);
  });
}
function buildRefugioScene() {
  // Refugio de piedra con luz cálida, humo y pinos
  if (!tjs) return;
  _baseScene("refugio", 0.05);
  _sun(0xbcd4f0, 0.6, [5, 8, 5]);
  var h = function (x, z) {
    return _noise(x * 0.5, z * 0.5) * 0.3 + Math.max(0, -z - 3) * 0.35;
  };
  _terrain(30, 26, 50, h, [0, 0, 0], -2);
  addObj(new THREE.BoxGeometry(2.4, 1.3, 1.8), _mat(0x6b6f78), [0, 0.65, -1.5]);
  addObj(
    new THREE.ConeGeometry(1.9, 0.9, 4),
    _mat(0x7a2e12),
    [0, 1.75, -1.5],
    [0, Math.PI / 4, 0],
  );
  addObj(
    new THREE.BoxGeometry(0.3, 0.8, 0.3),
    _mat(0x55585e),
    [0.7, 2.1, -1.7],
  );
  var win = addObj(
    new THREE.BoxGeometry(0.5, 0.4, 0.04),
    _mat(0xffc070, 0xff9a3a, 1.4),
    [-0.55, 0.8, -0.58],
  );
  addObj(
    new THREE.BoxGeometry(0.5, 0.85, 0.04),
    _mat(0x5a3a22),
    [0.5, 0.43, -0.58],
  );
  var fire = addLight("point", 0xff9a3a, 2.2, [-0.5, 0.9, 0.2], 6);
  _pine(-3.2, h(-3.2, -2), -2, 1.2);
  _pine(3.4, h(3.4, -2.5), -2.5, 1.4);
  _pine(-4.5, h(-4.5, -4), -4, 1.6);
  _pine(4.8, h(4.8, -0.5), -0.5, 1);
  // humo de la chimenea
  var smoke = [];
  for (var s = 0; s < 14; s++)
    smoke.push(
      addObj(
        new THREE.SphereGeometry(0.12, 8, 8),
        new THREE.MeshBasicMaterial({
          color: 0xc8d3dd,
          transparent: true,
          opacity: 0.4,
        }),
        [0.7, 2.5, -1.7],
      ),
    );
  _snow(220, 0.012, 0.003);
  _cam(0.5, 2.2, 5.5, 0, 1, -1.5);
  tjs.animCallbacks.push(function (t) {
    win.material.emissiveIntensity =
      1.1 + Math.sin(t * 9) * 0.15 + Math.sin(t * 3.3) * 0.15;
    fire.intensity = 1.9 + Math.sin(t * 7) * 0.3;
    for (var s = 0; s < smoke.length; s++) {
      var u = (t * 0.25 + s / smoke.length) % 1;
      smoke[s].position.set(
        0.7 + u * 1.2 + Math.sin(u * 6 + s) * 0.15,
        2.5 + u * 2.5,
        -1.7,
      );
      smoke[s].scale.setScalar(0.6 + u * 2);
      smoke[s].material.opacity = 0.45 * (1 - u);
    }
  });
}
function buildTormentaScene() {
  // Rama C · tormenta: nieve cruzada, relámpagos y dos curvas (una persigue el ruido)
  if (!tjs) return;
  _baseScene("tormenta", 0.06, 0x101a26);
  var amb = addLight("ambient", 0xb8d4ff, 0.15);
  _sun(0x8fa8c8, 0.4, [-4, 8, 3]);
  var h = function (x, z) {
    return _noise(x, z) * 0.6 + Math.max(0, -z - 2) * 0.5 - 1;
  };
  _terrain(30, 26, 60, h, [0, 0, 0], 0.5);
  // puntos de datos (piedras) y dos curvas: suave (generaliza) y nerviosa (sobreajusta)
  var xs = [],
    ys = [];
  for (var i = 0; i < 11; i++) {
    var x = -3 + i * 0.6,
      y = 1.6 + 0.6 * Math.sin(x * 0.7) + Math.sin(i * 12.9) * 0.35;
    xs.push(x);
    ys.push(y);
    addObj(new THREE.SphereGeometry(0.08, 8, 8), _mat(SNOW, SNOW, 0.6), [
      x,
      y,
      -1,
    ]);
  }
  var smooth = [],
    wild = [];
  for (var k = 0; k <= 120; k++) {
    var xx = -3 + (k / 120) * 6;
    smooth.push(new THREE.Vector3(xx, 1.6 + 0.6 * Math.sin(xx * 0.7), -1));
    // interpolación que pasa por todos los puntos y oscila entre ellos
    var j = Math.min(9, Math.floor((xx + 3) / 0.6)),
      f = (xx + 3) / 0.6 - j;
    wild.push(
      new THREE.Vector3(
        xx,
        ys[j] +
          (ys[j + 1] - ys[j]) * f +
          Math.sin(f * Math.PI) * (j % 2 ? 0.45 : -0.45),
        -1,
      ),
    );
  }
  _rope(smooth, ICE);
  var wl = _rope(wild, ORANGE);
  _snow(900, 0.05, 0.12, 0xe8f2ff, 0.06);
  _cam(0, 2, 5, 0, 1.5, -1);
  tjs.animCallbacks.push(function (t) {
    var flash = Math.pow(
      Math.max(0, Math.sin(t * 1.7) * Math.sin(t * 5.3)),
      12,
    );
    amb.intensity = 0.15 + flash * 2.2;
    wl.material.color.setHex(Math.sin(t * 6) > 0 ? ORANGE : 0xff4d1a);
    tjs.camera.position.x = Math.sin(t * 13) * 0.03;
  });
}
function buildBosqueScene() {
  // Rama D · bosque de pinos en la niebla con huellas que se desvían
  if (!tjs) return;
  _baseScene("bosque", 0.08, 0x142536);
  _sun(0xcfe0f0, 0.5, [3, 8, 4]);
  var h = function (x, z) {
    return _noise(x * 0.5, z * 0.5) * 0.25;
  };
  _terrain(30, 26, 40, h, [0, 0, 0], -3);
  for (var i = 0; i < 26; i++) {
    var x = Math.sin(i * 7.3) * 6,
      z = -8 + ((i * 3.7) % 10);
    if (Math.abs(x) < 1) x += x < 0 ? -1.4 : 1.4;
    _pine(x, h(x, z), z, 0.9 + (i % 4) * 0.25);
  }
  var prints = [];
  for (var k = 0; k < 16; k++) {
    var pz = 2 - k * 0.55,
      px = (k % 2 ? 0.12 : -0.12) + (k > 7 ? (k - 7) * 0.35 : 0);
    prints.push(
      addObj(
        new THREE.CylinderGeometry(0.07, 0.09, 0.02, 10),
        _mat(0x8fb3d9, ORANGE, 0),
        [px, h(px, pz) + 0.02, pz],
      ),
    );
  }
  var lamp = addLight("point", ORANGE, 1.2, [0, 1, 1], 5);
  _snow(200, 0.01, 0.002);
  _cam(0, 2, 5.5, 0, 0.6, -3);
  tjs.animCallbacks.push(function (t) {
    for (var k = 0; k < prints.length; k++)
      prints[k].material.emissiveIntensity =
        Math.max(0, Math.sin(t * 2 - k * 0.5)) * 0.9;
    lamp.position.x = Math.sin(t * 0.6) * 0.6;
  });
}
function buildCampamentoScene() {
  // Campamento base en el valle: tiendas, hoguera y las montañas detrás
  if (!tjs) return;
  _baseScene("campamento", 0.035);
  _sun(0xcfe4ff, 0.7, [5, 9, 5]);
  var h = function (x, z) {
    var back = Math.max(0, -z - 4);
    return (
      back * back * 0.18 +
      _noise(x * 0.7, z) * 0.3 * Math.min(1, back) +
      _noise(x * 0.3, z * 0.3) * 0.08
    );
  };
  _terrain(36, 30, 70, h, [0, 0, 0], 2.5);
  _tent(-2.2, 0, -1.2, ORANGE, 0.5);
  _tent(2.3, 0, -1.6, 0xffb020, 0.9);
  _tent(0.4, 0, -3.2, ORANGE, 0.2);
  addObj(
    new THREE.CylinderGeometry(0.35, 0.4, 0.1, 10),
    _mat(0x333333),
    [0, 0.05, 0.3],
  );
  var flame = addObj(
    new THREE.ConeGeometry(0.22, 0.6, 8),
    _mat(0xffa040, 0xff6a00, 1.6),
    [0, 0.38, 0.3],
  );
  var fire = addLight("point", 0xff8a33, 2.5, [0, 0.8, 0.3], 7);
  _flag(3.4, 0, -0.4);
  _climber(-0.9, 0, 0.6);
  _climber(0.9, 0, 0.7, 0xffb020);
  _snow(150, 0.01, 0.002);
  _cam(0, 2.4, 6.5, 0, 1, -2);
  tjs.animCallbacks.push(function (t) {
    flame.scale.set(1 + Math.sin(t * 11) * 0.1, 1 + Math.sin(t * 7) * 0.2, 1);
    fire.intensity = 2.2 + Math.sin(t * 9) * 0.4;
    tjs.camera.position.x = Math.sin(t * 0.15) * 1.2;
    tjs.camera.lookAt(0, 1, -2);
  });
}
function buildVictoryScene() {
  // Amanecer sobre el valle: sol naranja, bandera y confeti de nieve dorada
  if (!tjs) return;
  _baseScene("victory", 0.025, 0x152238);
  _sun(0xffc488, 1.1, [0, 4, -10]);
  _terrain(
    40,
    34,
    70,
    function (x, z) {
      return _peak(x * 0.9, z + 1) * 0.9 - 0.4;
    },
    [0, 0, -2],
    2,
  );
  var sun = addObj(
    new THREE.SphereGeometry(1.3, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xffa04a }),
    [0, -1, -16],
  );
  _tent(-1.5, 0, 2, ORANGE, 0.4);
  _tent(1.6, 0, 1.6, 0xffb020, 0.8);
  _flag(0, 0, 2.5);
  _snow(500, 0.012, 0.002, 0xffd27a, 0.08);
  _cam(0, 2.6, 8, 0, 2.2, -4);
  tjs.animCallbacks.push(function (t) {
    sun.position.y = Math.min(5.5, -1 + t * 0.6);
  });
}
function buildGameOverScene() {
  // Alud: blanco total y nieve cayendo a toda velocidad
  if (!tjs) return;
  _baseScene("gameover", 0.08, 0x1a1f2a);
  addLight("point", 0xff3b3b, 2, [0, 3, 1], 8);
  _terrain(
    30,
    26,
    40,
    function (x, z) {
      return Math.max(0, -z) * 0.6 + _noise(x, z) * 0.3;
    },
    [0, -1, 0],
    -5,
  );
  var blocks = [];
  for (var i = 0; i < 24; i++)
    blocks.push(
      addObj(
        new THREE.DodecahedronGeometry(0.2 + (i % 4) * 0.08, 0),
        _mat(SNOW),
        [0, 0, 0],
      ),
    );
  _snow(1200, 0.09, 0.02, 0xffffff, 0.08);
  _cam(0, 2.2, 6, 0, 1.4, -2);
  tjs.animCallbacks.push(function (t) {
    for (var i = 0; i < blocks.length; i++) {
      var u = (t * 0.35 + i / blocks.length) % 1;
      blocks[i].position.set(Math.sin(i * 4.1) * 3.5, 5 - u * 5.5, -6 + u * 8);
      blocks[i].rotation.x = t * 2 + i;
    }
  });
}
function buildBranchScene() {
  // Bifurcación: dos sendas marcadas y un poste con dos flechas
  if (!tjs) return;
  _baseScene("branch", 0.05);
  _sun(0xcfe4ff, 0.8, [4, 8, 5]);
  _terrain(
    30,
    26,
    40,
    function (x, z) {
      return _noise(x * 0.5, z * 0.5) * 0.2 + Math.max(0, -z - 5) * 0.4;
    },
    [0, 0, 0],
    -3,
  );
  addObj(
    new THREE.BoxGeometry(0.5, 0.04, 9),
    _mat(0xffd2a8, ORANGE, 0.5),
    [-1.8, 0.12, -3],
    [0, 0.4, 0],
  );
  addObj(
    new THREE.BoxGeometry(0.5, 0.04, 9),
    _mat(0xd6ecff, ICE, 0.6),
    [1.8, 0.12, -3],
    [0, -0.4, 0],
  );
  addObj(
    new THREE.CylinderGeometry(0.06, 0.06, 1.8, 8),
    _mat(0x6b4a2e),
    [0, 0.9, 0.5],
  );
  var l = addObj(
    new THREE.BoxGeometry(0.9, 0.22, 0.05),
    _mat(ORANGE, ORANGE, 0.6),
    [-0.45, 1.55, 0.5],
    [0, 0, 0.12],
  );
  var r = addObj(
    new THREE.BoxGeometry(0.9, 0.22, 0.05),
    _mat(ICE, ICE, 0.6),
    [0.45, 1.25, 0.5],
    [0, 0, -0.12],
  );
  _pine(-4, 0, -4, 1.3);
  _pine(4.2, 0, -4.5, 1.5);
  _snow(250, 0.015, 0.004);
  _cam(0, 2.4, 5.5, 0, 0.8, -3);
  tjs.animCallbacks.push(function (t) {
    l.material.emissiveIntensity = 0.4 + Math.abs(Math.sin(t * 2)) * 0.6;
    r.material.emissiveIntensity = 0.4 + Math.abs(Math.cos(t * 2)) * 0.6;
  });
}

// En pantallas anchas, desplaza la imagen 3D hacia el hueco libre a la derecha del panel
function _applyViewShift() {
  if (!tjs) return;
  var W = window.innerWidth,
    H = window.innerHeight,
    wrapLeft = Math.max(20, (W - 1400) / 2),
    appRight = wrapLeft + 960;
  if (W - appRight >= 300) tjs.camera.setViewOffset(W, H, -Math.round(appRight / 2), 0, W, H);
  else tjs.camera.clearViewOffset();
  tjs.camera.updateProjectionMatrix();
}
window.addEventListener("resize", _applyViewShift);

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
    else if (s <= 2) target = "cima";
    else if (s <= 5) target = "ladera";
    else if (s <= 8) target = state.branch1 === "B" ? "arista" : "grietas";
    else if (s <= 10) target = "refugio";
    else if (s <= 13) target = state.branch2 === "D" ? "bosque" : "tormenta";
    else target = "campamento";
  }
  if (tjs.currentScene === target) return;
  var map = {
    title: buildTitleScene,
    cima: buildCimaScene,
    ladera: buildLaderaScene,
    grietas: buildGrietasScene,
    arista: buildAristaScene,
    refugio: buildRefugioScene,
    tormenta: buildTormentaScene,
    bosque: buildBosqueScene,
    campamento: buildCampamentoScene,
    victory: buildVictoryScene,
    gameover: buildGameOverScene,
    branch: buildBranchScene,
  };
  map[target]();
  _applyViewShift();
  var app = document.getElementById("app");
  if (app) {
    var glow = {
      grietas: "rgba(127,184,224,.3)",
      arista: "rgba(127,184,224,.3)",
      refugio: "rgba(255,154,58,.25)",
      tormenta: "rgba(140,170,220,.3)",
      campamento: "rgba(255,138,51,.25)",
      gameover: "rgba(255,59,59,.3)",
      victory: "rgba(255,196,136,.3)",
    };
    app.style.boxShadow =
      "0 0 60px " + (glow[target] || "rgba(255,122,26,.18)");
  }
}
