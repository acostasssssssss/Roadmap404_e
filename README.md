# 🚀 Ruta Code

**Ruta Code** es un proyecto personal educativo e interactivo diseñado como un **mapa de misiones 2.5D estilo videojuego** para acompañar a jóvenes de **11 a 13 años** en su transición desde Scratch hacia la programación con **Python** y el uso responsable y creativo de la **Inteligencia Artificial**.

En lugar de bloques largos de teoría, la plataforma propone avanzar paso a paso por días y semanas con videos cortos/Shorts curados, mini-quizzes interactivos, bitácora escrita y retos prácticos en Visual Studio Code.

![Vista previa de Ruta Code](./public/inicio.png)

---

## ✨ Características principales

- **Mapa de misiones 2.5D sobre universo 3D**: recorrido curvo en SVG con brillo neón animado proporcional al progreso, flotando sobre un fondo espacial interactivo creado con Three.js (y vista en zigzag optimizada para móviles).
- **12 etapas en 2 Mundos + Portal Jefe Final 🏆**: contenido progresivo que cubre desde cómo funciona un computador hasta Python intermedio, ejercicios prácticos e Inteligencia Artificial.
- **Modal interactivo de 3 pasos (`MissionDeckModal`)**:
  1. **Idea Visual**: resumen visual con 3 tarjetas clave y plan sugerido en días o semanas.
  2. **Plan y Videos**: playlist organizada por **Días** o **Semanas → Días**, con badges de acción (`👀 Solo ver y entender`, `💻 Ver y programar en VS Code`, `🎮 Juega y experimenta`), notas guía y reproductor adaptado a formato panorámico (`16:9`) o vertical tipo smartphone (`9:16`) para YouTube Shorts.
  3. **Quiz y Bitácora**: mini-evaluación con feedback inmediato (por módulo o por semana) y bitácora escrita con guardado automático.
- **Gamificación ligera**: sistema de experiencia (`XP`), 4 rangos de nivel (`Explorador`, `Constructor`, `Coder Python`, `Creador IA`), indicador flotante de misión actual y celebraciones con confeti (respetando `prefers-reduced-motion`).
- **Modo Mentor**: panel lateral discreto con consejos de acompañamiento y la pestaña **Respuestas de Elías** para revisar videos vistos, reflexiones semanales y la idea del Proyecto Jefe Final.
- **Persistencia local + Respaldo sin backend**: todo el progreso se guarda automáticamente en `localStorage` y puede exportarse o restaurarse en cualquier navegador mediante archivos `.json`.

---

## 🗺️ Recorrido de aprendizaje

### Mundo 1 · Fundamentos y Python
1. **El computador por dentro** — Hardware, software y sistema operativo.
2. **¿Qué es programar?** — Instrucciones, algoritmos y lógica paso a paso.
3. **El mapa de lenguajes** — Qué es un lenguaje de programación y para qué sirve cada uno.
4. **Tu taller de creador** — Instalación y primeros pasos con Visual Studio Code y Python.
5. **Bases de Python** — 4 semanas guiadas: variables, operadores, strings, colecciones, condicionales, bucles, funciones, excepciones y retos.
6. **Python Medium** — Fechas con `datetime`, List Comprehension y funciones `lambda`.
7. **Ejercicios de Python** — 5 semanas de entrenamiento lógico resolviendo 50 ejercicios paso a paso en VS Code.
8. **Proyecto: Tu Calculadora** — Aplicación práctica integrando `input()`, condicionales y funciones.

### Mundo 2 · Era Moderna e IA
9. **¿Cómo aprende una IA?** — Reglas fijas vs Machine Learning y Deep Learning.
10. **Superpoder del Prompting** — Fórmula del buen prompt y cómo usar la IA como tutor.
11. **IA Creativa y Copiloto** — Modelos de IA, creatividad, agentes y programación asistida.
12. **Criterio Digital** — Alucinaciones, detección de fakes y cuidado de la privacidad.

### 🏆 Portal Jefe Final
Espacio interactivo para elegir y diseñar un proyecto de cierre (Mini-Juego en Python, Bot Temático en Consola o Proyecto Creativo Código + IA).

---

## 🛠️ Stack tecnológico

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (transiciones, sliders y micro-interacciones)
- **Three.js** (fondo espacial 3D con paralaje)
- **Lucide React** (iconografía)
- **Canvas Confetti** (celebraciones de logro)

---

## 📁 Estructura del proyecto

```text
src/
├── components/
│   ├── layout/
│   │   └── GameHud.tsx             # HUD superior con rango, progreso, XP y acceso a Guía Mentor
│   ├── map/
│   │   ├── RoadmapMap.tsx          # Mapa curvo 2.5D (desktop) y zigzag vertical (móvil)
│   │   ├── MissionDeckModal.tsx    # Modal de 3 pasos: Idea Visual, Playlist y Quiz/Bitácora
│   │   └── FinalBossModal.tsx      # Modal interactivo del Proyecto Jefe Final
│   └── three/
│       └── SpaceBackground3D.tsx   # Fondo espacial 3D fijo con estrellas y wireframes
├── data/
│   └── roadmapData.ts              # Definición de las 12 etapas, videos, quizzes y consejos mentor
├── hooks/
│   └── useProgress.ts              # Persistencia en localStorage, XP, niveles y Exportar/Importar JSON
├── types/
│   └── roadmap.ts                  # Interfaces TypeScript del roadmap y evaluaciones
├── utils/
│   └── confetti.ts                 # Efectos de confeti respetando prefers-reduced-motion
├── App.tsx
├── index.css
└── main.tsx
```

---

## 💻 Cómo ejecutarlo en local

### Requisitos
- Node.js 18 o superior
- npm

### Instalación y desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Build de producción

```bash
npm run build
npm run preview
```

---

## ☁️ Despliegue

El proyecto es 100% estático (sin backend) y está listo para desplegarse directamente en **Vercel** o **Netlify** usando:
- **Build command:** `npm run build`
- **Output directory:** `dist`

---

> Proyecto personal creado con el propósito de enseñar a pensar, experimentar y construir tecnología paso a paso.
