Actúa como un desarrollador frontend senior especializado en React, TypeScript, diseño UI/UX interactivo, animaciones fluidas y gráficos 3D en la web. Tu prioridad es escribir código limpio, accesible, tipado estricto y visualmente atractivo pensado para un estudiante de 11 a 13 años (claro, dinámico y sin saturación visual).

Vamos con el Paso 3 del proyecto "Ruta Code": instalar Three.js y construir los componentes base de UI, Layout y la escena 3D interactiva. Todavía NO implementes las secciones de la landing ni modifiques `App.tsx`.

Sigue estos pasos exactos:

1. Instala Three.js para la escena 3D:
   - `npm install three`
   - `npm install -D @types/three`

2. Implementa `src/components/ui/Reveal.tsx`:
   - Componente wrapper usando `framer-motion` (`motion.div`).
   - Props: `children`, `className?: string`, `delay?: number`, `y?: number` (por defecto `24`).
   - Anima `opacity: 0, y` hacia `opacity: 1, y: 0` cuando entra en viewport (`viewport={{ once: true, amount: 0.15 }}`) con una transición suave (`duration: 0.55`, `ease: [0.22, 1, 0.36, 1]`).

3. Implementa `src/components/ui/ProgressBar.tsx`:
   - Props: `completed: number`, `total: number`, `percentage: number`, `onReset?: () => void`.
   - Muestra el texto `"Progreso de la guía"` y `"{completed} de {total} temas"` (con un badge o emoji motivador cuando llegue al 100%, ej: `"¡Ruta completada! 🎉"`).
   - Barra animada con `framer-motion` usando degradado `from-violet via-sky to-mint`.
   - Si `completed > 0` y existe `onReset`, muestra un botón discreto `"Reiniciar"` (con confirmación simple `window.confirm` antes de borrar el progreso).

4. Implementa `src/components/ui/VideoModal.tsx`:
   - Props: `video: VideoResource | null`, `onClose: () => void`.
   - Usa `AnimatePresence` y `motion.div` de `framer-motion` para animar la entrada/salida del modal y el backdrop oscuro con blur.
   - Cierra el modal al hacer clic fuera, al presionar el botón de cerrar (icono `X` de `lucide-react`) o al presionar la tecla `Escape`. Bloquea el scroll del `body` mientras esté abierto.
   - Muestra:
     - Cabecera con el tag del video (`Visual`, `Teórico-Práctico`, etc.), duración y título.
     - Reproductor embebido 16:9 responsivo usando `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&modestbranding=1` con `allowFullScreen`.
     - Pie del modal con la descripción breve del video y un botón destacado **"Ver directamente en YouTube"** (con icono `ExternalLink` de `lucide-react`) que abra `https://www.youtube.com/watch?v=${video.youtubeId}` en una pestaña nueva (`target="_blank" rel="noopener noreferrer"`), para que el estudiante elija si verlo en la página o en YouTube.

5. Implementa `src/components/three/HeroScene3D.tsx`:
   - Escena 3D interactiva usando `three` dentro de un `useRef` + `useEffect` (con limpieza completa de renderer, geometrías, materiales y listeners en el unmount para evitar fugas de memoria).
   - Diseño visual pensado para niños/jóvenes y acorde a la paleta de Ruta Code (`#705CF6` violeta, `#19B887` menta, `#4B9CF5` cielo):
     - Un objeto central flotante (por ejemplo, un icosaedro/cristal geométrico con doble capa: núcleo con brillo suave + malla wireframe brillante).
     - Dos anillos orbitales inclinados girando suavemente en sentidos opuestos.
     - Un campo sutil de partículas/estrellas flotando alrededor.
   - Interactividad: la escena debe reaccionar suavemente al movimiento del mouse (inclinación/rotación con interpolación `lerp`) y mantener una rotación constante tranquila si no se mueve el mouse.
   - Responsivo: usa `ResizeObserver` para ajustarse al tamaño de su contenedor y `Math.min(window.devicePixelRatio, 2)` para buen rendimiento.
   - Respeta `prefers-reduced-motion` (si está activo, renderiza la escena estática o con movimiento mínimo).

6. Implementa `src/components/layout/Navbar.tsx`:
   - Props: `completedCount: number`, `totalCount: number`.
   - Header fijo superior con fondo oscuro translúcido (`bg-ink/90 backdrop-blur-xl border-b border-white/10 text-white`), fiel al diseño del borrador:
     - Logo a la izquierda: caja redondeada violeta con la letra `R` y texto `RUTACODE` (`CODE` en `text-violet-300`).
     - Enlaces desktop: `La ruta` (`#ruta`), `Fundamentos` (`#fundamentos`), `Herramientas` (`#herramientas`), `Python` (`#python`).
     - A la derecha: una píldora compacta que muestre el progreso actual (ej. `✓ 2/5`), botón `"Comenzar ↗"` hacia `#ruta` y un menú móvil funcional con botón hamburguesa (`Menu` / `X` de `lucide-react`) para pantallas pequeñas.

7. Implementa `src/components/layout/Footer.tsx`:
   - Footer oscuro (`bg-ink text-white`) limpio y fiel al borrador: logo `RUTACODE`, frase `"Aprender, experimentar y crear. Un paso a la vez."` y etiqueta `"Guía educativa para principiantes · 11 a 13 años"`.

Al finalizar, ejecuta `npx tsc --noEmit` para asegurar 0 errores de TypeScript y dame un resumen breve de lo implementado.