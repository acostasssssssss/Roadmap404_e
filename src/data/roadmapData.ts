import type { MentorTip, MissionNode } from '../types/roadmap'

export const MISSION_NODES: MissionNode[] = [
  // =========================================================
  // FASE 1 — Mundo 1 · Fundamentos y Python
  // =========================================================
  {
    id: 'computador',
    number: '01',
    phase: 1,
    title: 'El computador por dentro',
    subtitle: 'Hardware, Software y Sistema Operativo.',
    emoji: '🖥️',
    accentColor: '#705CF6',
    imageUrl:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '🔌', label: 'Hardware', caption: 'Piezas físicas que puedes tocar.' },
      { emoji: '📱', label: 'Software', caption: 'Apps y juegos que dan vida.' },
      { emoji: '🧭', label: 'Sistema Operativo', caption: 'El director que coordina todo.' },
    ],
    miniChallenge:
      'Nombra 3 partes de hardware y 3 apps de software que uses hoy.',
    media: {
      type: 'video',
      title: 'Hardware vs Software explicado fácil',
      youtubeId: '-ftxw36Av5o',
      searchQuery: 'hardware y software explicado facil para niños',
      duration: '~4 min',
      tag: 'Video Corto',
    },
    submodules: [
      {
        id: 'm1-v1',
        day: 1,
        dayLabel: 'Día 1 · Conoce el PC',
        title: '¿Qué es una PC y para qué sirve?',
        type: 'short',
        youtubeId: '28uCtxfVtcE',
        duration: '1 min',
        tag: 'Short Visual',
      },
      {
        id: 'm1-v2',
        day: 1,
        dayLabel: 'Día 1 · Conoce el PC',
        title: '¿Cómo funciona una PC por dentro?',
        type: 'short',
        youtubeId: 'x3ykGqS1G50',
        duration: '54 s',
        tag: 'Short Visual',
      },
      {
        id: 'm1-v3',
        day: 2,
        dayLabel: 'Día 2 · Hardware, Software y SO',
        title: 'Hardware vs Software explicado fácil',
        type: 'video',
        youtubeId: 'K2DXKb-nFwY',
        duration: '~5 min',
        tag: 'Video Corto',
      },
      {
        id: 'm1-v4',
        day: 2,
        dayLabel: 'Día 2 · Hardware, Software y SO',
        title: '¿Qué es un Sistema Operativo (Windows)?',
        type: 'video',
        youtubeId: 'xi_PAhNzPtA',
        duration: '~5 min',
        tag: 'Video Corto',
      },
    ],
    quiz: [
      {
        question: '¿Cuál de estos es un ejemplo de Hardware (parte física)?',
        options: ['El teclado y la pantalla', 'YouTube y Minecraft', 'Windows y macOS'],
        correctIndex: 0,
        feedback:
          '¡Exacto! El hardware es todo lo físico que puedes tocar, como el teclado, el mouse o la pantalla.',
      },
      {
        question: '¿Qué hace el Sistema Operativo (como Windows o macOS)?',
        options: [
          'Solo sirve para jugar videojuegos',
          'Coordina el hardware y permite que funcionen las apps',
          'Es el cable que conecta el PC a la corriente',
        ],
        correctIndex: 1,
        feedback:
          '¡Muy bien! El sistema operativo es como el director de orquesta que organiza todas las partes y programas.',
      },
    ],
    reflectionPrompt:
      'Con tus propias palabras: nombra 3 partes físicas (hardware) que ves frente a ti y 3 programas (software) que uses seguido.',
    xp: 100,
    coords: { x: 19, y: 18 },
  },
  {
    id: 'programar',
    number: '02',
    phase: 1,
    title: '¿Qué es programar?',
    subtitle: 'Instrucciones, código fuente y lógica.',
    emoji: '⌨️',
    accentColor: '#4B9CF5',
    imageUrl:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '📋', label: 'Instrucciones', caption: 'Pasos claros en orden exacto.' },
      { emoji: '💻', label: 'Código fuente', caption: 'El texto que entiende la máquina.' },
      { emoji: '🧠', label: 'Lógica', caption: 'Resolver retos dividiéndolos en partes.' },
    ],
    miniChallenge:
      'Escribe en 4 pasos exactos cómo preparar tu snack favorito.',
    media: {
      type: 'short',
      title: '¿Qué es programar? Explicado rápido',
      youtubeId: '7icl1iqPfcs',
      searchQuery: 'que es la programacion explicado para niños',
      duration: '1 min',
      tag: 'Short Visual',
    },
    submodules: [
      {
        id: 'm2-v1',
        day: 1,
        dayLabel: 'Día 1 · El poder de programar',
        title: 'Qué es la programación en 1 minuto',
        type: 'short',
        youtubeId: '7icl1iqPfcs',
        duration: '1 min',
        tag: 'Short Visual',
      },
      {
        id: 'm2-v2',
        day: 1,
        dayLabel: 'Día 1 · El poder de programar',
        title: '¿Qué es programar? (Por qué las PC son literales)',
        type: 'video',
        youtubeId: 'm3XlbyHMkAg',
        duration: '~5 min',
        tag: 'Video Corto',
      },
      {
        id: 'm2-v3',
        day: 2,
        dayLabel: 'Día 2 · Pensar paso a paso',
        title: 'Qué es un Algoritmo explicado muy fácil',
        type: 'short',
        youtubeId: 'OqyrrneS-3I',
        duration: '1 min',
        tag: 'Short Visual',
      },
    ],
    quiz: [
      {
        question: '¿Qué es un algoritmo?',
        options: [
          'Un tipo de teclado gamer',
          'Una lista ordenada de pasos claros para resolver un problema',
          'Una contraseña secreta de internet',
        ],
        correctIndex: 1,
        feedback:
          '¡Correcto! Un algoritmo es como una receta paso a paso para lograr un objetivo.',
      },
      {
        question: 'Cuando le das instrucciones a un computador, ¿qué hace?',
        options: [
          'Adivina lo que quisiste decir aunque esté confuso',
          'Sigue exactamente las instrucciones al pie de la letra',
          'Cambia el orden de los pasos por su cuenta',
        ],
        correctIndex: 1,
        feedback:
          '¡Tal cual! Los computadores son súper literales, por eso debemos darles pasos precisos.',
      },
    ],
    reflectionPrompt:
      'Imagina que eres un robot: escribe en 4 pasos exactos las instrucciones para prepararte un sándwich o lavarte los dientes.',
    xp: 100,
    coords: { x: 34, y: 29 },
  },
  {
    id: 'lenguajes',
    number: '03',
    phase: 1,
    title: 'El mapa de lenguajes',
    subtitle: 'Python, JS, HTML/CSS y C++.',
    emoji: '🌎',
    accentColor: '#19B887',
    imageUrl:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '🐍', label: 'Python', caption: 'Juegos, datos e inteligencia artificial.' },
      { emoji: '🌐', label: 'JS + HTML/CSS', caption: 'Páginas y aplicaciones web.' },
      { emoji: '⚡', label: 'C++ / Java', caption: 'Videojuegos 3D y sistemas rápidos.' },
    ],
    miniChallenge:
      'Elige tu juego favorito y adivina qué lenguaje lo impulsa.',
    media: {
      type: 'short',
      title: 'Lenguajes de programación en 1 minuto',
      youtubeId: '5QNvBv35PGw',
      searchQuery: 'lenguajes de programacion explicados facil para principiantes',
      duration: '1 min',
      tag: 'Short Visual',
    },
    submodules: [
      {
        id: 'm3-v1',
        day: 1,
        dayLabel: 'Día 1 · ¿Qué es un lenguaje?',
        title: '¿Qué son los lenguajes de programación y para qué sirven?',
        type: 'video',
        youtubeId: 'pWw4UtQhdek',
        duration: '~2 min',
        tag: 'Video Corto',
      },
      {
        id: 'm3-v2',
        day: 1,
        dayLabel: 'Día 1 · ¿Qué es un lenguaje?',
        title: '¿Qué lenguaje de programación elegir?',
        type: 'short',
        youtubeId: '5QNvBv35PGw',
        duration: '1 min',
        tag: 'Short Visual',
      },
      {
        id: 'm3-v3',
        day: 2,
        dayLabel: 'Día 2 · Estructura vs Lógica',
        title: 'HTML no programa, HTML estructura',
        type: 'short',
        youtubeId: 'FzM7ZInQ_Rk',
        duration: '1 min',
        tag: 'Short Visual',
      },
      {
        id: 'm3-v4',
        day: 2,
        dayLabel: 'Día 2 · Estructura vs Lógica',
        title: 'Hay algo más importante que el lenguaje',
        type: 'short',
        youtubeId: 'NNIcojlMp2c',
        duration: '42 s',
        tag: 'Short Visual',
      },
    ],
    quiz: [
      {
        question: '¿Qué es un lenguaje de programación?',
        options: [
          'El idioma especial que usamos para darle instrucciones al computador',
          'Un traductor de inglés a español para videojuegos',
          'El cable que conecta el teclado con la pantalla',
        ],
        correctIndex: 0,
        feedback:
          '¡Exacto! Es el idioma que usamos para comunicarnos con el computador y decirle paso a paso qué debe hacer.',
      },
      {
        question:
          '¿Cuál es la diferencia entre HTML y un lenguaje como Python?',
        options: [
          'HTML da estructura a una web; Python sirve para lógica, juegos e IA',
          'HTML solo sirve para videojuegos 3D y Python solo para fotos',
          'No hay diferencia, ambos hacen exactamente lo mismo',
        ],
        correctIndex: 0,
        feedback:
          '¡Genial! HTML organiza el esqueleto de una página web, mientras que Python ejecuta lógica, programas, juegos e inteligencia artificial.',
      },
    ],
    reflectionPrompt:
      'Si pudieras crear tu primer proyecto (un juego, una página web o una app), ¿qué crearías y qué lenguaje te llamó más la atención?',
    xp: 100,
    coords: { x: 49, y: 17 },
  },
  {
    id: 'herramientas',
    number: '04',
    phase: 1,
    title: 'Tu taller de creador',
    subtitle: 'VS Code, Python y GitHub.',
    emoji: '🧰',
    accentColor: '#F59E0B',
    imageUrl:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '📝', label: 'VS Code', caption: 'Tu editor profesional para escribir código.' },
      { emoji: '🐍', label: 'Python', caption: 'El motor que ejecuta tus ideas.' },
      { emoji: '🐙', label: 'GitHub', caption: 'Tu mochila en la nube para proyectos.' },
    ],
    miniChallenge:
      'Abre VS Code y crea una carpeta llamada "mi-taller" con un archivo.',
    media: {
      type: 'short',
      title: 'Conoce tu taller de código en 1 minuto',
      youtubeId: 'gu11cfAVLiM',
      searchQuery: 'que es visual studio code explicado en 5 minutos',
      duration: '1 min',
      tag: 'Short Visual',
    },
    xp: 120,
    coords: { x: 65, y: 28 },
  },
  {
    id: 'flujo',
    number: '05',
    phase: 1,
    title: 'Entrada → Proceso → Salida',
    subtitle: 'Cómo piensa un programa paso a paso.',
    emoji: '🔄',
    accentColor: '#EC4899',
    imageUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '⌨️', label: 'Entrada', caption: 'Recibe datos del usuario o sensores.' },
      { emoji: '⚙️', label: 'Proceso', caption: 'Calcula, compara y toma decisiones.' },
      { emoji: '✨', label: 'Salida', caption: 'Muestra el resultado en pantalla.' },
    ],
    miniChallenge:
      'Identifica entrada, proceso y salida en una máquina expendedora.',
    media: {
      type: 'short',
      title: 'Algoritmos: Entrada, Proceso y Salida',
      youtubeId: 'OqyrrneS-3I',
      searchQuery: 'entrada proceso y salida algoritmos explicado facil',
      duration: '1 min',
      tag: 'Short Visual',
    },
    xp: 120,
    coords: { x: 80, y: 18 },
  },
  {
    id: 'python-calc',
    number: '06',
    phase: 1,
    title: 'Python y tu Calculadora',
    subtitle: 'print, input, if/else + reto calculadora.',
    emoji: '🐍',
    accentColor: '#10B981',
    imageUrl:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '💬', label: 'print & input', caption: 'Conversa con quien usa tu app.' },
      { emoji: '🔀', label: 'if / else', caption: 'Elige caminos según cada respuesta.' },
      { emoji: '🧮', label: 'Reto final', caption: 'Arma tu primera calculadora real.' },
    ],
    miniChallenge:
      'Haz que Python pregunte dos números y muestre su suma en pantalla.',
    media: {
      type: 'short',
      title: 'Tu primer programa en Python',
      youtubeId: 'T2PS9QtcFjM',
      searchQuery: 'python desde cero primeros pasos para niños calculadora',
      duration: '1 min',
      tag: 'Short Visual',
    },
    xp: 160,
    coords: { x: 90, y: 40 },
  },

  // =========================================================
  // FASE 2 — Mundo 2 · Era Moderna e IA
  // =========================================================
  {
    id: 'que-es-ia',
    number: '07',
    phase: 2,
    title: '¿Cómo aprende una IA?',
    subtitle: 'Reglas fijas vs modelos inteligentes.',
    emoji: '🤖',
    accentColor: '#8B5CF6',
    imageUrl:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '📐', label: 'Reglas fijas', caption: 'Sigue solo lo que programaste.' },
      { emoji: '🧩', label: 'Patrones', caption: 'La IA aprende viendo miles de ejemplos.' },
      { emoji: '🎯', label: 'Predicción', caption: 'Adivina la mejor respuesta posible.' },
    ],
    miniChallenge:
      'Explica en una frase la diferencia entre una calculadora y una IA.',
    media: {
      type: 'video',
      title: '¿Cómo funciona la IA? Explicado fácil',
      youtubeId: 'hhOFqA1fhHU',
      searchQuery: 'como funciona la inteligencia artificial explicado para niños',
      duration: '~5 min',
      tag: 'Video Corto',
    },
    xp: 120,
    coords: { x: 77, y: 67 },
  },
  {
    id: 'prompting',
    number: '08',
    phase: 2,
    title: 'Superpoder del Prompting',
    subtitle: 'Usar la IA como tutor, no para copiar.',
    emoji: '🪄',
    accentColor: '#38BDF8',
    imageUrl:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '🎭', label: 'Da contexto', caption: 'Dile qué rol tomar y tu nivel.' },
      { emoji: '❓', label: 'Pide pistas', caption: 'Mejor que te guíe a que te copie.' },
      { emoji: '🔁', label: 'Mejora', caption: 'Ajusta tu pregunta hasta lograr claridad.' },
    ],
    miniChallenge:
      'Pídele a una IA que te explique qué es una variable usando fútbol o videojuegos.',
    media: {
      type: 'short',
      title: 'Cómo hacer buenos prompts para aprender',
      youtubeId: '3tfbX85zoSQ',
      searchQuery: 'como escribir buenos prompts para estudiar inteligencia artificial',
      duration: '1 min',
      tag: 'Short Visual',
    },
    xp: 130,
    coords: { x: 59, y: 79 },
  },
  {
    id: 'ia-creativa',
    number: '09',
    phase: 2,
    title: 'IA Creativa y Copiloto',
    subtitle: 'Crear arte/sonidos y probar código asistido.',
    emoji: '🎨',
    accentColor: '#F472B6',
    imageUrl:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '🖼️', label: 'Arte y audio', caption: 'Genera sprites, fondos y efectos.' },
      { emoji: '🧑‍✈️', label: 'Copiloto', caption: 'Te sugiere código y encuentra bugs.' },
      { emoji: '🚀', label: 'Tu sello', caption: 'Tú diriges la idea y decides.' },
    ],
    miniChallenge:
      'Imagina un minijuego y diseña su personaje principal con ayuda de IA.',
    media: {
      type: 'short',
      title: 'Crea proyectos con IA como copiloto',
      youtubeId: 'Pwwxhsjlyqw',
      searchQuery: 'crear videojuegos y codigo con inteligencia artificial para principiantes',
      duration: '1 min',
      tag: 'Short Visual',
    },
    xp: 150,
    coords: { x: 41, y: 67 },
  },
  {
    id: 'criterio-digital',
    number: '10',
    phase: 2,
    title: 'Criterio Digital',
    subtitle: 'Detectar errores de la IA y cuidar tu privacidad.',
    emoji: '🛡️',
    accentColor: '#2DD4BF',
    imageUrl:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '🔍', label: 'Verifica siempre', caption: 'La IA a veces inventa datos.' },
      { emoji: '🔒', label: 'Privacidad', caption: 'Nunca compartas datos personales reales.' },
      { emoji: '⭐', label: 'Pensar propio', caption: 'Tu criterio vale más que cualquier chat.' },
    ],
    miniChallenge:
      'Lista 3 datos personales que jamás deberías escribir en un chat de IA.',
    media: {
      type: 'video',
      title: 'Seguridad y criterio en la era de la IA',
      youtubeId: 'yq_9LGdveVA',
      searchQuery: 'pensamiento critico y privacidad con inteligencia artificial para jovenes',
      duration: '~4 min',
      tag: 'Video Corto',
    },
    xp: 200,
    coords: { x: 23, y: 79 },
  },
]

export const MENTOR_TIPS: MentorTip[] = [
  {
    emoji: '⏱️',
    title: 'Sesiones cortas',
    description: '30–45 minutos suelen ser suficientes.',
  },
  {
    emoji: '🧪',
    title: 'Dejar probar',
    description: 'Permite que cambie cosas y observe resultados.',
  },
  {
    emoji: '🐞',
    title: 'Normalizar errores',
    description: 'Equivocarse y depurar también es aprender.',
  },
  {
    emoji: '🎉',
    title: 'Celebrar avances',
    description: 'Cada proyecto terminado cuenta.',
  },
]
