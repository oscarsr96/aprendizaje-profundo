# Escape rooms (fuentes)

Juegos publicados (raíz del repo), todos con el mismo motor:

| Tema | Fichero | Juego | Prefijo | Temática |
|---|---|---|---|---|
| 1 | `escape-room-tema1.html` | Protocolo CRONOS | CRN | Viaje en el tiempo |
| 2 | `escape-room-tema2.html` | Expedición GRADIENTE | GRD | Montaña |
| 3 | `escape-room-tema3.html` | Protocolo SIMULACRO | MTX | Simulación |
| 4 | `escape-room-tema4.html` | Protocolo NEXUS | AIA | IA rebelde |
| 5 | `escape-room-tema5.html` | Caso MÉTRICA | CSI | Laboratorio forense |

Se generan con el skill `generar-escape-room-quiz` (código fijo en `~/.claude/skills/generar-escape-room-quiz/`)
más estas fuentes:

- `temaN-preguntas.js`: material de referencia, banco de 48 preguntas, salas y frases finales.
- `temaN-ui.js`: pantallas (título, intro, bifurcaciones, victoria) y escenas 3D.
- `temaN-paleta.json` (opcional): colores. Sin paleta se usa el verde de los temas 3 y 4.
- `assemble.py`: une plantilla + código fijo + fuentes en un único HTML.
  Argumentos: `BANCO UI SALIDA SALT PREFIJO TÍTULO DESCRIPCIÓN [PALETA]`.

Regenerar (desde esta carpeta):

```bash
python3 assemble.py tema1-preguntas.js tema1-ui.js escape-room-tema1.html \
  "CRONOS_T1_AP26" CRN "Protocolo CRONOS · Escape Room Tema 1" \
  "Escape room del Tema 1 de Aprendizaje Profundo (CUNEF): un viaje en el tiempo por la historia del deep learning, la profundidad y la abstracción, las tareas de clasificación y regresión, y la representación y la generación." tema1-paleta.json
python3 assemble.py tema2-preguntas.js tema2-ui.js escape-room-tema2.html \
  "GRADIENTE_T2_AP26" GRD "Expedición GRADIENTE · Escape Room Tema 2" \
  "Escape room del Tema 2 de Aprendizaje Profundo (CUNEF): perceptrón, perceptrón multicapa, entrenamiento y sobreajuste y regularización." tema2-paleta.json
python3 assemble.py tema3-preguntas.js tema3-ui.js escape-room-tema3.html \
  "SIMULACRO_T3_AP26" MTX "Protocolo SIMULACRO · Escape Room Tema 3" \
  "Escape room del Tema 3 de Aprendizaje Profundo (CUNEF): aprendizaje no supervisado y autoencoders, GAN y redes RBF."
python3 assemble.py                     # Tema 4 (valores por defecto)
python3 assemble.py tema5-preguntas.js tema5-ui.js escape-room-tema5.html \
  "METRICA_T5_AP26" CSI "Caso MÉTRICA · Escape Room Tema 5" \
  "Escape room del Tema 5 de Aprendizaje Profundo (CUNEF): un modelo antifraude ha acusado a inocentes y hay que revisar las pruebas con validación, matriz de confusión, umbral y métricas." tema5-paleta.json
```

Modo profesor: escribir `PROFE` en la pantalla de título.
