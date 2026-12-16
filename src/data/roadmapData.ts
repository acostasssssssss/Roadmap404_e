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
    coords: { x: 23, y: 13 },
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
    coords: { x: 39, y: 21 },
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
    coords: { x: 55, y: 13 },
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
    submodules: [
      {
        id: 'm4-v1',
        week: 1,
        weekLabel: 'Semana 1 · Tu editor (VS Code)',
        day: 1,
        dayLabel: 'Día 1',
        title: '¿Qué es Visual Studio Code?',
        type: 'video',
        youtubeId: '58sN_PEE9BI',
        duration: '~2 min',
        tag: 'Video Corto',
        actionMode: 'watch',
      },
      {
        id: 'm4-v2',
        week: 1,
        weekLabel: 'Semana 1 · Tu editor (VS Code)',
        day: 2,
        dayLabel: 'Día 2',
        title: 'Cómo instalar Visual Studio Code en Windows',
        type: 'video',
        youtubeId: 'E9mRYrrDHJY',
        duration: '~3 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm4-v3',
        week: 1,
        weekLabel: 'Semana 1 · Tu editor (VS Code)',
        day: 3,
        dayLabel: 'Día 3',
        title: 'Las extensiones más divertidas de VS Code',
        type: 'video',
        youtubeId: 'Wmq31ugxbyY',
        duration: '~3 min',
        tag: 'Video Corto',
        actionMode: 'play',
        tipNote:
          'Prueba VS Code Pets o el dinosaurio. Evita Subway Surfers porque tiene anuncios molestos.',
      },
      {
        id: 'm4-v4',
        week: 2,
        weekLabel: 'Semana 2 · Python listo para despegar',
        day: 1,
        dayLabel: 'Día 1',
        title: '¿Qué es Python? Explicado desde cero',
        type: 'short',
        youtubeId: 'sEnvFfhyEEw',
        duration: '1 min',
        tag: 'Short Visual',
        actionMode: 'watch',
      },
      {
        id: 'm4-v5',
        week: 2,
        weekLabel: 'Semana 2 · Python listo para despegar',
        day: 2,
        dayLabel: 'Día 2',
        title:
          'Instalar Python + extensiones en VS Code y tu primer Hola Mundo',
        type: 'video',
        youtubeId: 'MKCgenjrVVQ',
        duration: '~6 min',
        tag: 'Guiado',
        actionMode: 'code',
        tipNote:
          'No olvides marcar las dos casillas de PATH al instalar Python. Como ya tienes VS Code, adelanta esa parte.',
      },
    ],
    quiz: [
      {
        question: '¿Qué es y para qué sirve Visual Studio Code?',
        options: [
          'Es un editor profesional donde escribimos, organizamos y ejecutamos código',
          'Es un navegador web para ver videos de YouTube',
          'Es un sistema operativo como Windows',
        ],
        correctIndex: 0,
        feedback:
          '¡Exacto! VS Code es tu taller de código: colorea tus instrucciones, te avisa si hay errores y te deja agregar extensiones.',
      },
      {
        question:
          '¿Por qué debemos instalar la extensión de Python dentro de VS Code?',
        options: [
          'Solo para cambiar el fondo de pantalla del computador',
          'Para que VS Code entienda código Python, te dé ayudas y lo ejecute fácil',
          'Para descargar videojuegos gratis',
        ],
        correctIndex: 1,
        feedback:
          '¡Muy bien! La extensión conecta VS Code con Python para autocompletar, detectar errores y correr tus programas con un clic.',
      },
      {
        question: '¿Qué hace la instrucción print("Hola mundo") en Python?',
        options: [
          'Imprime una hoja en papel',
          'Borra el archivo actual',
          'Muestra el mensaje "Hola mundo" en la consola',
        ],
        correctIndex: 2,
        feedback:
          '¡Correcto! print() le dice a Python que muestre ese texto directamente en la consola.',
      },
    ],
    reflectionPrompt:
      "¿Qué extensión divertida instalaste en VS Code y lograste ver tu primer 'Hola mundo' en la consola? Cuéntame qué pasó.",
    xp: 120,
    coords: { x: 71, y: 21 },
  },
  {
    id: 'flujo',
    number: '05',
    phase: 1,
    title: 'Bases de Python',
    subtitle: 'Variables, colecciones, decisiones, bucles, funciones y retos.',
    emoji: '🐍',
    accentColor: '#EC4899',
    imageUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    highlights: [
      {
        emoji: '📦',
        label: 'Variables y Datos',
        caption: 'Strings, operadores, listas y diccionarios.',
      },
      {
        emoji: '🔀',
        label: 'Decisiones y Bucles',
        caption: 'Controla el flujo con if/else y for.',
      },
      {
        emoji: '🧩',
        label: 'Funciones y Retos',
        caption: 'Crea bloques reutilizables y resuelve problemas.',
      },
    ],
    miniChallenge:
      'Completa las 4 semanas del minicurso de Python resolviendo los retos en VS Code.',
    media: {
      type: 'video',
      title: '#1 Hola mundo y Variables en VS Code',
      youtubeId: '-F2-CMWhmXw',
      searchQuery: 'bases de python variables condicionales bucles y funciones',
      duration: '~7 min',
      tag: 'Guiado',
    },
    submodules: [
      {
        id: 'm5-v1',
        week: 1,
        weekLabel: 'Semana 1 · Primeros pasos y Strings',
        day: 1,
        dayLabel: 'Día 1',
        title: '#1 Hola mundo y Variables en VS Code',
        type: 'video',
        youtubeId: '-F2-CMWhmXw',
        duration: '~7 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm5-v2',
        week: 1,
        weekLabel: 'Semana 1 · Primeros pasos y Strings',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Complemento: Pedir datos con input()',
        type: 'short',
        youtubeId: 'fNR7IfWXVLI',
        duration: '1 min',
        tag: 'Short Visual',
        actionMode: 'code',
      },
      {
        id: 'm5-v3',
        week: 1,
        weekLabel: 'Semana 1 · Primeros pasos y Strings',
        day: 2,
        dayLabel: 'Día 2',
        title: '#2 Operadores matemáticos, comparativos y lógicos',
        type: 'video',
        youtubeId: 'yJjuAVXf910',
        duration: '~14 min',
        tag: 'Guiado',
        actionMode: 'code',
        tipNote:
          'Puedes dividir este video en dos sesiones cortas mientras pruebas los ejemplos.',
      },
      {
        id: 'm5-v4',
        week: 1,
        weekLabel: 'Semana 1 · Primeros pasos y Strings',
        day: 3,
        dayLabel: 'Día 3',
        title: '#3 Strings (Textos) y cómo unir variables',
        type: 'video',
        youtubeId: 'Pr-9wkSJDJk',
        duration: '~6 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm5-v5',
        week: 2,
        weekLabel: 'Semana 2 · Listas, Tuplas, Sets y Diccionarios',
        day: 1,
        dayLabel: 'Día 1',
        title: '#4 Listas y Tuplas en Python',
        type: 'video',
        youtubeId: 'PogXFDqR770',
        duration: '~10 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm5-v6',
        week: 2,
        weekLabel: 'Semana 2 · Listas, Tuplas, Sets y Diccionarios',
        day: 2,
        dayLabel: 'Día 2',
        title: '#5 Sets y Diccionarios en Python',
        type: 'video',
        youtubeId: 'AaGGZsPaKNg',
        duration: '~6 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm5-v7',
        week: 3,
        weekLabel: 'Semana 3 · Condicionales, Bucles y Funciones',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Complemento: if, elif y else en 1 min',
        type: 'short',
        youtubeId: 'uSuzaJiAKiE',
        duration: '51 s',
        tag: 'Short Visual',
        actionMode: 'watch',
      },
      {
        id: 'm5-v8',
        week: 3,
        weekLabel: 'Semana 3 · Condicionales, Bucles y Funciones',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Complemento: ¿Qué es un Bucle FOR?',
        type: 'short',
        youtubeId: 'c7Wvw7m0nKk',
        duration: '1 min',
        tag: 'Short Visual',
        actionMode: 'watch',
      },
      {
        id: 'm5-v9',
        week: 3,
        weekLabel: 'Semana 3 · Condicionales, Bucles y Funciones',
        day: 2,
        dayLabel: 'Día 2',
        title: '#6 Condicionales y Bucles en VS Code',
        type: 'video',
        youtubeId: 'eU5L7HtwSWM',
        duration: '~11 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm5-v10',
        week: 3,
        weekLabel: 'Semana 3 · Condicionales, Bucles y Funciones',
        day: 3,
        dayLabel: 'Día 3',
        title: 'Complemento: ¿Qué es una Función en Python?',
        type: 'short',
        youtubeId: 'QYKNyi2DTpI',
        duration: '1 min',
        tag: 'Short Visual',
        actionMode: 'watch',
      },
      {
        id: 'm5-v11',
        week: 3,
        weekLabel: 'Semana 3 · Condicionales, Bucles y Funciones',
        day: 3,
        dayLabel: 'Día 3',
        title: '#7 Funciones y Clases en Python',
        type: 'video',
        youtubeId: 'eVdoWDVgCIY',
        duration: '~11 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm5-v12',
        week: 4,
        weekLabel: 'Semana 4 · Excepciones, Módulos y Retos',
        day: 1,
        dayLabel: 'Día 1',
        title: '#8 Excepciones (try/except) y Módulos (import)',
        type: 'video',
        youtubeId: 'lBdjr0hz_p0',
        duration: '~13 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm5-v13',
        week: 4,
        weekLabel: 'Semana 4 · Excepciones, Módulos y Retos',
        day: 2,
        dayLabel: 'Día 2',
        title: '#9 Retos de programación (¡Pon a prueba tu lógica!)',
        type: 'video',
        youtubeId: 'n72X4gDIWPs',
        duration: '~9 min',
        tag: 'Guiado',
        actionMode: 'play',
        tipNote:
          'Intenta pensar cómo resolver cada reto antes de ver la solución en el video.',
      },
    ],
    weeklyAssessments: [
      {
        week: 1,
        weekLabel: 'Semana 1 · Primeros pasos y Strings',
        quiz: [
          {
            question:
              '¿Qué operador usamos en Python para comprobar si dos valores son iguales?',
            options: ['==', '=', '!='],
            correctIndex: 0,
            feedback:
              '¡Exacto! Un solo "=" guarda un valor en una variable, mientras que "==" compara si dos valores son iguales.',
          },
          {
            question: '¿Qué es un String (str) en Python?',
            options: [
              'Un número con decimales',
              'Una cadena de texto escrita entre comillas',
              'Un botón del teclado',
            ],
            correctIndex: 1,
            feedback:
              '¡Muy bien! Los Strings guardan textos como nombres, mensajes o saludos entre comillas.',
          },
        ],
        reflectionPrompt:
          'Escribe en VS Code un programa que pregunte tu nombre y tu videojuego favorito con input() y los una en una frase divertida con print(). Cuéntame aquí qué imprimió tu programa.',
      },
      {
        week: 2,
        weekLabel: 'Semana 2 · Listas, Tuplas, Sets y Diccionarios',
        quiz: [
          {
            question:
              '¿Cuál es la diferencia principal entre una Lista [ ] y una Tupla ( )?',
            options: [
              'La Lista se puede modificar después de crearla; la Tupla no',
              'La Tupla solo guarda números y la Lista solo textos',
              'No existe ninguna diferencia',
            ],
            correctIndex: 0,
            feedback:
              '¡Correcto! Las listas son mutables (puedes agregar o quitar elementos), mientras que las tuplas son fijas.',
          },
          {
            question: '¿Cómo guarda la información un Diccionario { } en Python?',
            options: [
              'En una fila sin nombres',
              'En pares de clave y valor (ej. "nombre": "Elías")',
              'Solo en orden alfabético',
            ],
            correctIndex: 1,
            feedback:
              '¡Genial! Los diccionarios guardan datos con etiquetas (clave: valor) para encontrarlos súper rápido.',
          },
        ],
        reflectionPrompt:
          'Crea en VS Code una lista con tus 3 comidas o juegos favoritos y un diccionario con datos de un personaje inventado (nombre, poder, nivel). Escribe aquí cómo quedó tu personaje.',
      },
      {
        week: 3,
        weekLabel: 'Semana 3 · Condicionales, Bucles y Funciones',
        quiz: [
          {
            question: '¿Para qué sirve un bucle FOR en Python?',
            options: [
              'Para repetir una acción varias veces o recorrer una lista elemento por elemento',
              'Para cerrar VS Code automáticamente',
              'Para borrar una variable',
            ],
            correctIndex: 0,
            feedback:
              '¡Exacto! El bucle for ahorra mucho trabajo cuando necesitas repetir pasos o recorrer una colección.',
          },
          {
            question: '¿Con qué palabra clave creamos una función propia en Python?',
            options: ['func', 'def', 'make'],
            correctIndex: 1,
            feedback:
              '¡Muy bien! Usamos def seguido del nombre de la función para crear bloques de código reutilizables.',
          },
        ],
        reflectionPrompt:
          'Crea una función con def que reciba un nombre y lo salude, o un bucle for que cuente del 1 al 10. Cuéntame aquí qué probaste y qué parte te gustó más.',
      },
      {
        week: 4,
        weekLabel: 'Semana 4 · Excepciones, Módulos y Retos',
        quiz: [
          {
            question: '¿Para qué sirve usar try / except en Python?',
            options: [
              'Para atrapar errores y evitar que tu programa se cierre de golpe',
              'Para hacer que el código corra más lento',
              'Para cambiar el nombre del archivo',
            ],
            correctIndex: 0,
            feedback:
              '¡Correcto! try / except protege tu programa cuando ocurre algo inesperado (como escribir letras en vez de un número).',
          },
          {
            question: '¿Para qué sirve la instrucción import en Python?',
            options: [
              'Para imprimir texto en pantalla',
              'Para traer módulos con herramientas y funciones ya hechas',
              'Para apagar el computador',
            ],
            correctIndex: 1,
            feedback:
              '¡Excelente! Con import puedes usar módulos súper útiles como math, random o datetime sin programar todo desde cero.',
          },
        ],
        reflectionPrompt:
          'De los retos de programación del video #9, ¿cuál intentaste resolver primero por tu cuenta y cómo pensaste la solución?',
      },
    ],
    xp: 200,
    coords: { x: 87, y: 16 },
  },
  {
    id: 'python-medium',
    number: '06',
    phase: 1,
    title: 'Python Medium',
    subtitle: 'Sube de nivel: fechas, listas en una línea y lambdas.',
    emoji: '⚡',
    accentColor: '#A855F7',
    imageUrl:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    highlights: [
      {
        emoji: '📅',
        label: 'Fechas y tiempo',
        caption: 'Calcula días y horas con datetime.',
      },
      {
        emoji: '⚡',
        label: 'List Comprehension',
        caption: 'Crea listas completas en una sola línea.',
      },
      {
        emoji: '🧩',
        label: 'Funciones Lambda',
        caption: 'Mini-funciones rápidas para tareas puntuales.',
      },
    ],
    miniChallenge:
      'Calcula cuántos días faltan para tu cumpleaños y crea una lista en una línea con Python.',
    media: {
      type: 'video',
      title: 'Intermedio #1: Trabajar con fechas (datetime, date y time)',
      youtubeId: '3LRA4bkIH1c',
      searchQuery: 'python intermedio datetime list comprehension lambdas',
      duration: '~6 min',
      tag: 'Guiado',
    },
    submodules: [
      {
        id: 'm6m-v1',
        week: 1,
        weekLabel: 'Semana 1 · Fechas y Tiempo',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Intermedio #1: Trabajar con fechas (datetime, date y time)',
        type: 'video',
        youtubeId: '3LRA4bkIH1c',
        duration: '~6 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm6m-v2',
        week: 2,
        weekLabel: 'Semana 2 · Código compacto y Pro',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Intermedio #2: List Comprehension y Lambdas',
        type: 'video',
        youtubeId: 'gzpl8KhFbkw',
        duration: '~6 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
    ],
    weeklyAssessments: [
      {
        week: 1,
        weekLabel: 'Semana 1 · Fechas y Tiempo',
        quiz: [
          {
            question: '¿Qué nos devuelve datetime.now() en Python?',
            options: [
              'La fecha y hora exacta de este momento',
              'Un número aleatorio del 1 al 10',
              'El nombre de tu carpeta actual',
            ],
            correctIndex: 0,
            feedback:
              '¡Exacto! datetime.now() captura el año, mes, día, hora, minuto y segundo actuales del computador.',
          },
          {
            question: '¿Qué puedes obtener cuando restas dos fechas en Python?',
            options: [
              'Un error obligatorio',
              'La diferencia exacta de tiempo (por ejemplo, cuántos días faltan)',
              'Una lista vacía',
            ],
            correctIndex: 1,
            feedback:
              '¡Muy bien! Restar dos fechas devuelve un timedelta que te dice exactamente cuántos días hay entre ellas.',
          },
        ],
        reflectionPrompt:
          'Escribe en VS Code un pequeño script que calcule cuántos días faltan para tu próximo cumpleaños y anota aquí cuántos días te dio.',
      },
      {
        week: 2,
        weekLabel: 'Semana 2 · Código compacto y Pro',
        quiz: [
          {
            question: '¿Qué ventaja tiene una List Comprehension en Python?',
            options: [
              'Permite crear o transformar una lista en una sola línea limpia y rápida',
              'Borra todos los archivos de tu PC',
              'Solo funciona con diccionarios vacíos',
            ],
            correctIndex: 0,
            feedback:
              '¡Genial! Una List Comprehension te permite reemplazar un bucle for largo por una línea compacta y muy legible.',
          },
          {
            question: '¿Para qué sirve una función lambda en Python?',
            options: [
              'Para instalar librerías externas',
              'Para crear una función pequeña y rápida en una sola línea sin usar def',
              'Para cambiar el idioma del teclado',
            ],
            correctIndex: 1,
            feedback:
              '¡Correcto! Las funciones lambda son mini-funciones anónimas perfectas para operaciones cortas.',
          },
        ],
        reflectionPrompt:
          'Crea una List Comprehension que genere los números del 1 al 10 multiplicados por 2 y cuéntame aquí cómo te pareció escribirlo en una sola línea.',
      },
    ],
    xp: 180,
    coords: { x: 86, y: 45 },
  },
  {
    id: 'python-ejercicios',
    number: '07',
    phase: 1,
    title: 'Ejercicios de Python',
    subtitle: 'Entrena tu lógica resolviendo 50 retos paso a paso en VS Code.',
    emoji: '🏋️',
    accentColor: '#14B8A6',
    imageUrl:
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=900&q=80',
    highlights: [
      {
        emoji: '🧠',
        label: '50 retos reales',
        caption: 'Sube tu lógica desde lo básico hasta retos pro.',
      },
      {
        emoji: '⏸️',
        label: 'Pausa e intenta solo',
        caption: 'Piensa tu propia solución antes de ver la respuesta.',
      },
      {
        emoji: '💻',
        label: 'Práctica en VS Code',
        caption: 'Escribe, ejecuta y corrige cada ejercicio en vivo.',
      },
    ],
    miniChallenge:
      'Resuelve los 50 ejercicios de entrenamiento en VS Code pausando antes de ver cada solución.',
    media: {
      type: 'video',
      title: 'Episodio 1/20 — Ejercicios 1 al 5',
      youtubeId: 'a2me1FApVLA',
      searchQuery: 'entrenamiento python 100 ejercicios resueltos paso a paso',
      duration: '~8 min',
      tag: 'Guiado',
    },
    submodules: [
      {
        id: 'm7-v1',
        week: 1,
        weekLabel: 'Semana 1 · Ejercicios 1 al 10',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Episodio 1/20 — Ejercicios 1 al 5',
        type: 'video',
        youtubeId: 'a2me1FApVLA',
        duration: '~8 min',
        tag: 'Guiado',
        actionMode: 'code',
        tipNote:
          'Al ver cada enunciado, pausa el video 2 minutos e inténtalo en VS Code antes de ver la solución.',
      },
      {
        id: 'm7-v2',
        week: 1,
        weekLabel: 'Semana 1 · Ejercicios 1 al 10',
        day: 2,
        dayLabel: 'Día 2',
        title: 'Episodio 2/20 — Ejercicios 6 al 10',
        type: 'video',
        youtubeId: 'PPHQ8yECRzs',
        duration: '~5 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm7-v3',
        week: 2,
        weekLabel: 'Semana 2 · Ejercicios 11 al 20',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Episodio 3/20 — Ejercicios 11 al 15',
        type: 'video',
        youtubeId: 'XExjlZbuPeI',
        duration: '~5 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm7-v4',
        week: 2,
        weekLabel: 'Semana 2 · Ejercicios 11 al 20',
        day: 2,
        dayLabel: 'Día 2',
        title: 'Episodio 4/20 — Ejercicios 16 al 20',
        type: 'video',
        youtubeId: 'h9eSedVC4XY',
        duration: '~4 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm7-v5',
        week: 3,
        weekLabel: 'Semana 3 · Ejercicios 21 al 30',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Episodio 5/20 — Ejercicios 21 al 25',
        type: 'video',
        youtubeId: 'rvE6Al4V_Go',
        duration: '~4 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm7-v6',
        week: 3,
        weekLabel: 'Semana 3 · Ejercicios 21 al 30',
        day: 2,
        dayLabel: 'Día 2',
        title: 'Episodio 6/20 — Ejercicios 26 al 30',
        type: 'video',
        youtubeId: 'GRwUmHqmVBk',
        duration: '~5 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm7-v7',
        week: 4,
        weekLabel: 'Semana 4 · Ejercicios 31 al 40',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Episodio 7/20 — Ejercicios 31 al 35',
        type: 'video',
        youtubeId: 'o5lRhZXNvdo',
        duration: '~9 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm7-v8',
        week: 4,
        weekLabel: 'Semana 4 · Ejercicios 31 al 40',
        day: 2,
        dayLabel: 'Día 2',
        title: 'Episodio 8/20 — Ejercicios 36 al 40',
        type: 'video',
        youtubeId: 'yMiEGDOO6DA',
        duration: '~11 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm7-v9',
        week: 5,
        weekLabel: 'Semana 5 · Ejercicios 41 al 50',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Episodio 9/20 — Ejercicios 41 al 45',
        type: 'video',
        youtubeId: 'ay-x1r3P7II',
        duration: '~12 min',
        tag: 'Guiado',
        actionMode: 'code',
      },
      {
        id: 'm7-v10',
        week: 5,
        weekLabel: 'Semana 5 · Ejercicios 41 al 50',
        day: 2,
        dayLabel: 'Día 2',
        title: 'Episodio 10/20 — Ejercicios 46 al 50',
        type: 'video',
        youtubeId: 'FPzgs0cI6Ug',
        duration: '~14 min',
        tag: 'Guiado',
        actionMode: 'play',
        tipNote:
          '¡Último bloque de entrenamiento! Al terminar esto ya tienes nivel de sobra para construir tu Calculadora.',
      },
    ],
    weeklyAssessments: [
      {
        week: 1,
        weekLabel: 'Semana 1 · Ejercicios 1 al 10',
        quiz: [
          {
            question:
              '¿Qué es lo mejor que puedes hacer cuando sale un error en rojo en la consola de VS Code?',
            options: [
              'Leer el número de línea y el mensaje de error para encontrar qué falló',
              'Cerrar VS Code y borrar todo el archivo',
              'Ignorarlo y esperar a que se arregle solo',
            ],
            correctIndex: 0,
            feedback:
              '¡Exacto! Los mensajes de error son pistas súper útiles: te dicen la línea exacta y qué tipo de problema ocurrió.',
          },
          {
            question:
              '¿Por qué ayuda pausar el video 2 minutos antes de ver la solución de un ejercicio?',
            options: [
              'Porque así el video dura más',
              'Porque obligas a tu cerebro a entrenar la lógica y aprender de verdad',
              'Para que el computador descanse',
            ],
            correctIndex: 1,
            feedback:
              '¡Muy bien! Programar es como un deporte: intentar resolverlo por tu cuenta es lo que te hace mejorar.',
          },
        ],
        reflectionPrompt:
          'De los ejercicios 1 al 10 de esta semana: ¿cuál te gustó más, cuál fue el más difícil y cómo lograste resolverlo?',
      },
      {
        week: 2,
        weekLabel: 'Semana 2 · Ejercicios 11 al 20',
        quiz: [
          {
            question:
              '¿Para qué sirve probar tu código con distintos datos (por ejemplo, números positivos, cero y negativos)?',
            options: [
              'Para comprobar que tu programa funciona bien en todos los casos posibles',
              'Para gastar más memoria RAM',
              'No sirve de nada si funcionó una vez',
            ],
            correctIndex: 0,
            feedback:
              '¡Correcto! Probar varios casos te ayuda a descubrir errores ocultos antes de dar un ejercicio por terminado.',
          },
          {
            question:
              'Si un ejercicio pide comparar si un número es mayor que otro, ¿qué herramienta de Python usas?',
            options: [
              'Solo un comentario con #',
              'Operadores de comparación (>, <, ==) junto con if / else',
              'Un archivo de imagen',
            ],
            correctIndex: 1,
            feedback:
              '¡Genial! Los operadores de comparación combinados con if / else permiten que tu programa tome decisiones.',
          },
        ],
        reflectionPrompt:
          'De los ejercicios 11 al 20 de esta semana: ¿cuál te gustó más, cuál fue el más difícil y cómo lograste resolverlo?',
      },
      {
        week: 3,
        weekLabel: 'Semana 3 · Ejercicios 21 al 30',
        quiz: [
          {
            question:
              '¿Cuándo conviene usar un bucle (for o while) en un ejercicio de Python?',
            options: [
              'Cuando necesitas repetir una operación varias veces sin copiar y pegar el mismo código',
              'Cuando solo quieres imprimir una palabra una vez',
              'Cuando quieres apagar la pantalla',
            ],
            correctIndex: 0,
            feedback:
              '¡Exacto! Los bucles evitan repetir líneas y hacen que tu solución funcione para 5, 50 o 1000 elementos.',
          },
          {
            question:
              '¿Qué pasa si dos programadores resuelven el mismo ejercicio con códigos ligeramente distintos que dan el mismo resultado correcto?',
            options: [
              'Uno de los dos tiene que estar mal',
              '¡Ambas soluciones pueden ser válidas! En programación suele haber más de un camino',
              'Python borra una de las dos',
            ],
            correctIndex: 1,
            feedback:
              '¡Tal cual! Mientras tu código sea claro y resuelva el problema correctamente, tu estilo propio también cuenta.',
          },
        ],
        reflectionPrompt:
          'De los ejercicios 21 al 30 de esta semana: ¿cuál te gustó más, cuál fue el más difícil y cómo lograste resolverlo?',
      },
      {
        week: 4,
        weekLabel: 'Semana 4 · Ejercicios 31 al 40',
        quiz: [
          {
            question:
              'Si un ejercicio largo te parece difícil al principio, ¿cuál es la mejor estrategia?',
            options: [
              'Dividirlo en pasos pequeños y probar cada parte con print()',
              'Escribir 50 líneas sin probar nada hasta el final',
              'Saltarlo sin leer el enunciado',
            ],
            correctIndex: 0,
            feedback:
              '¡Excelente hábito! "Divide y vencerás": resolver paso a paso hace fácil cualquier reto grande.',
          },
          {
            question:
              '¿Para qué sirve elegir nombres claros para tus variables (como "suma_total" en vez de "x1")?',
            options: [
              'Para que Python corra 10 veces más rápido',
              'Para que tú y otros puedan leer y entender el código fácilmente',
              'Porque Python prohíbe usar la letra x',
            ],
            correctIndex: 1,
            feedback:
              '¡Muy bien! Los buenos nombres hacen que tu código se lea casi como una historia.',
          },
        ],
        reflectionPrompt:
          'De los ejercicios 31 al 40 de esta semana: ¿cuál te gustó más, cuál fue el más difícil y cómo lograste resolverlo?',
      },
      {
        week: 5,
        weekLabel: 'Semana 5 · Ejercicios 41 al 50',
        quiz: [
          {
            question:
              '¿Qué ventaja tiene usar funciones y estructuras de datos (listas/diccionarios) en ejercicios más avanzados?',
            options: [
              'Te permiten organizar datos y reutilizar lógica sin repetir código',
              'Hacen que el programa solo funcione en celulares',
              'Reemplazan por completo a print()',
            ],
            correctIndex: 0,
            feedback:
              '¡Exacto! Combinar listas, diccionarios y funciones es la clave para pasar de ejercicios sueltos a proyectos reales.',
          },
          {
            question:
              'Después de completar 50 ejercicios de entrenamiento en Python, ¿qué lograste desarrollar principalmente?',
            options: [
              'Memorizar el teclado sin mirar',
              'Pensamiento lógico para analizar problemas y convertirlos en código',
              'Saber reparar cables de red',
            ],
            correctIndex: 1,
            feedback:
              '¡Felicidades! Esa lógica de resolución de problemas es tu superpoder para crear la Calculadora y todo lo que viene.',
          },
        ],
        reflectionPrompt:
          '¡Llegaste al ejercicio 50! De los ejercicios 41 al 50 de esta semana: ¿cuál te gustó más, cuál fue el más difícil y cómo lograste resolverlo?',
      },
    ],
    xp: 220,
    coords: { x: 60, y: 48 },
  },
  {
    id: 'python-calc',
    number: '08',
    phase: 1,
    title: 'Proyecto: Tu Calculadora',
    subtitle: 'Aplica variables, input, if/else y funciones en tu app.',
    emoji: '🧮',
    accentColor: '#10B981',
    imageUrl:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
    highlights: [
      { emoji: '💬', label: 'print & input', caption: 'Conversa con quien usa tu app.' },
      { emoji: '🔀', label: 'if / elif', caption: 'Elige la operación según cada respuesta.' },
      { emoji: '🧩', label: 'Funciones', caption: 'Ordena suma, resta, multiplicación y división.' },
    ],
    miniChallenge:
      'Construye tu calculadora en Python con funciones para cada operación.',
    media: {
      type: 'short',
      title: 'Cómo hacer una calculadora en Python paso a paso',
      youtubeId: 'JG8BmBOV3x4',
      searchQuery: 'python calculadora con funciones para principiantes',
      duration: '1 min',
      tag: 'Short Visual',
    },
    submodules: [
      {
        id: 'm6-v1',
        week: 1,
        weekLabel: 'Semana 1 · Calculadora Básica',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Cómo hacer una calculadora en Python paso a paso',
        type: 'short',
        youtubeId: 'JG8BmBOV3x4',
        duration: '1 min',
        tag: 'Short Visual',
        actionMode: 'watch',
      },
      {
        id: 'm6-v2',
        week: 2,
        weekLabel: 'Semana 2 · Calculadora Pro con Funciones',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Proyecto: Calculadora con funciones en VS Code',
        type: 'video',
        youtubeId: 'QLwMqnujMYg',
        duration: '~8 min',
        tag: 'Guiado',
        actionMode: 'code',
        tipNote:
          'Aplica todo lo que aprendiste en la Etapa 05: variables, input, if/else y funciones.',
      },
    ],
    quiz: [
      {
        question:
          '¿Por qué debemos convertir el resultado de input() con int() o float() en una calculadora?',
        options: [
          'Porque input() siempre devuelve texto (str) y necesitamos números para operar',
          'Porque Python no permite escribir números en el teclado',
          'Para que el texto salga en color verde',
        ],
        correctIndex: 0,
        feedback:
          '¡Exacto! Si no conviertes el texto a int() o float(), Python uniría "2" + "3" como "23" en vez de sumar 5.',
      },
      {
        question:
          '¿Qué estructura usamos para elegir entre sumar (+), restar (-), multiplicar (*) o dividir (/)?',
        options: [
          'Solo print() uno debajo del otro',
          'Condicionales if / elif / else',
          'Un comentario con #',
        ],
        correctIndex: 1,
        feedback:
          '¡Correcto! Con if / elif / else tu calculadora ejecuta exactamente la operación que eligió el usuario.',
      },
      {
        question:
          '¿Por qué es buena idea separar cada operación (sumar, restar...) en su propia función?',
        options: [
          'Porque hace que el código sea más largo sin motivo',
          'Porque si no usas funciones VS Code se cierra',
          'Porque mantiene el código ordenado, fácil de leer y sencillo de ampliar',
        ],
        correctIndex: 2,
        feedback:
          '¡Excelente! Separar cada operación en funciones hace tu proyecto profesional y muy fácil de mejorar.',
      },
    ],
    reflectionPrompt:
      '¡Felicidades, cerraste el Mundo 1! Cuenta aquí qué operaciones tiene tu calculadora y qué función extra loca te gustaría agregarle (como calcular tu edad en años perro o el puntaje de un juego).',
    xp: 160,
    coords: { x: 34, y: 46 },
  },

  // =========================================================
  // FASE 2 — Mundo 2 · Era Moderna e IA
  // =========================================================
  {
    id: 'que-es-ia',
    number: '09',
    phase: 2,
    title: '¿Cómo aprende una IA?',
    subtitle: 'Reglas fijas vs modelos inteligentes.',
    emoji: '🤖',
    accentColor: '#8B5CF6',
    imageUrl:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    highlights: [
      {
        emoji: '🧠',
        label: 'Aprende con ejemplos',
        caption: 'No sigue solo reglas fijas.',
      },
      {
        emoji: '📊',
        label: 'Machine Learning',
        caption: 'Detecta patrones en millones de datos.',
      },
      {
        emoji: '🕸️',
        label: 'Deep Learning',
        caption: 'Redes neuronales inspiradas en el cerebro.',
      },
    ],
    miniChallenge:
      'Explica en una frase la diferencia entre una calculadora y una IA.',
    media: {
      type: 'video',
      title: '¿Cómo aprende la Inteligencia Artificial? Explicado en 2 min',
      youtubeId: 'MZY-nw_uwbA',
      searchQuery: 'como funciona la inteligencia artificial explicado para niños',
      duration: '~2 min',
      tag: 'Video Corto',
    },
    submodules: [
      {
        id: 'm9-v1',
        week: 1,
        weekLabel: 'Semana 1 · ¿Qué es la IA y cómo aprende?',
        day: 1,
        dayLabel: 'Día 1',
        title: '¿Cómo aprende la Inteligencia Artificial? Explicado en 2 min',
        type: 'video',
        youtubeId: 'MZY-nw_uwbA',
        duration: '~2 min',
        tag: 'Video Corto',
        actionMode: 'watch',
      },
      {
        id: 'm9-v2',
        week: 1,
        weekLabel: 'Semana 1 · ¿Qué es la IA y cómo aprende?',
        day: 2,
        dayLabel: 'Día 2',
        title: '¿Qué es la Inteligencia Artificial y dónde la usamos?',
        type: 'video',
        youtubeId: 'UKncFg0PyEk',
        duration: '~3 min',
        tag: 'Video Corto',
        actionMode: 'watch',
      },
      {
        id: 'm9-v3',
        week: 2,
        weekLabel: 'Semana 2 · Machine Learning y Deep Learning',
        day: 1,
        dayLabel: 'Día 1',
        title: '¿Qué es el Machine Learning y Deep Learning?',
        type: 'short',
        youtubeId: 'uBLdIrvIzIc',
        duration: '1 min',
        tag: 'Short Visual',
        actionMode: 'watch',
      },
      {
        id: 'm9-v4',
        week: 2,
        weekLabel: 'Semana 2 · Machine Learning y Deep Learning',
        day: 2,
        dayLabel: 'Día 2',
        title: 'Diferencias entre IA, Machine Learning y Deep Learning',
        type: 'video',
        youtubeId: '6kDGzmyLDsA',
        duration: '~8 min',
        tag: 'Video Corto',
        actionMode: 'watch',
        tipNote:
          'No hace falta memorizar nombres raros: enfócate en entender que la IA aprende viendo patrones.',
      },
    ],
    weeklyAssessments: [
      {
        week: 1,
        weekLabel: 'Semana 1 · ¿Qué es la IA y cómo aprende?',
        quiz: [
          {
            question:
              '¿Cuál es la gran diferencia entre un programa normal (como Scratch o una calculadora) y una IA moderna?',
            options: [
              'La IA aprende patrones a partir de muchos ejemplos en lugar de seguir solo reglas fijas',
              'La IA funciona sin electricidad ni computador',
              'Un programa normal no usa código y la IA sí',
            ],
            correctIndex: 0,
            feedback:
              '¡Exacto! Mientras un programa clásico sigue reglas exactas paso a paso, una IA aprende patrones analizando montones de ejemplos.',
          },
          {
            question:
              '¿Dónde usamos Inteligencia Artificial sin darnos cuenta todos los días?',
            options: [
              'En un cuaderno de papel y un lápiz',
              'En recomendaciones de YouTube/Netflix, asistentes de voz y traductores',
              'En una regla de plástico',
            ],
            correctIndex: 1,
            feedback:
              '¡Muy bien! Muchas apps que usas a diario usan IA para recomendar videos, traducir idiomas o entender tu voz.',
          },
        ],
        reflectionPrompt:
          'Si pudieras entrenar una IA desde cero con fotos o ejemplos, ¿qué te gustaría enseñarle a reconocer o hacer?',
      },
      {
        week: 2,
        weekLabel: 'Semana 2 · Machine Learning y Deep Learning',
        quiz: [
          {
            question:
              '¿Qué hace el Machine Learning (aprendizaje automático) para reconocer un gato en una foto?',
            options: [
              'Analiza miles o millones de fotos de gatos para aprender sus patrones',
              'Le pregunta por teléfono a una persona cada vez',
              'Dibuja un gato desde cero con Paint',
            ],
            correctIndex: 0,
            feedback:
              '¡Correcto! El Machine Learning detecta rasgos repetidos (orejas, bigotes, formas) a partir de miles de ejemplos.',
          },
          {
            question:
              '¿Por qué el Deep Learning usa el concepto de "redes neuronales"?',
            options: [
              'Porque conecta cables físicos al cerebro humano',
              'Porque se inspira en cómo se conectan las neuronas en capas para aprender patrones más complejos',
              'Porque solo funciona de noche',
            ],
            correctIndex: 1,
            feedback:
              '¡Genial! Las redes neuronales artificiales organizan muchas capas matemáticas inspiradas en el cerebro para entender imágenes, voz y texto.',
          },
        ],
        reflectionPrompt:
          'Explica con tus propias palabras (como si se lo contaras a un amigo) qué diferencia hay entre programar con reglas exactas en Python y entrenar una IA con ejemplos.',
      },
    ],
    xp: 120,
    coords: { x: 15, y: 72 },
  },
  {
    id: 'prompting',
    number: '10',
    phase: 2,
    title: 'Superpoder del Prompting',
    subtitle: 'Usar la IA como tutor, no para copiar.',
    emoji: '🪄',
    accentColor: '#38BDF8',
    imageUrl:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
    highlights: [
      {
        emoji: '🎯',
        label: 'Contexto y Rol',
        caption: 'Dile a la IA quién es y qué necesitas.',
      },
      {
        emoji: '🧩',
        label: 'Pide paso a paso',
        caption: 'Instrucciones claras = mejores respuestas.',
      },
      {
        emoji: '📚',
        label: 'Tutor, no trampa',
        caption: 'Úsala para entender, no solo para copiar.',
      },
    ],
    miniChallenge:
      'Pídele a una IA que te explique qué es una variable usando fútbol o videojuegos.',
    media: {
      type: 'short',
      title: 'Así se crea un prompt perfecto',
      youtubeId: 'zUi-bFM_WXw',
      searchQuery: 'como escribir buenos prompts para estudiar inteligencia artificial',
      duration: '1 min',
      tag: 'Short Visual',
    },
    submodules: [
      {
        id: 'm10-v1',
        week: 1,
        weekLabel: 'Semana 1 · La fórmula del buen Prompt',
        day: 1,
        dayLabel: 'Día 1',
        title: 'Así se crea un prompt perfecto',
        type: 'short',
        youtubeId: 'zUi-bFM_WXw',
        duration: '1 min',
        tag: 'Short Visual',
        actionMode: 'watch',
      },
      {
        id: 'm10-v2',
        week: 1,
        weekLabel: 'Semana 1 · La fórmula del buen Prompt',
        day: 2,
        dayLabel: 'Día 2',
        title: '¿Cómo hacer el prompt perfecto? (Guía rápida)',
        type: 'short',
        youtubeId: 'Injke7IghMg',
        duration: '1 min',
        tag: 'Short Visual',
        actionMode: 'play',
        tipNote:
          'Prueba escribir un prompt malo (muy corto) y luego mejóralo dando contexto y rol para comparar las respuestas.',
      },
      {
        id: 'm10-v3',
        week: 2,
        weekLabel: 'Semana 2 · La IA como tu tutor personal',
        day: 1,
        dayLabel: 'Día 1',
        title: 'El secreto para mejorar cualquier prompt',
        type: 'short',
        youtubeId: '7bCjWGZAIkI',
        duration: '30 s',
        tag: 'Short Visual',
        actionMode: 'watch',
      },
      {
        id: 'm10-v4',
        week: 2,
        weekLabel: 'Semana 2 · La IA como tu tutor personal',
        day: 2,
        dayLabel: 'Día 2',
        title: '7 formas de estudiar mejor con IA sin hacer trampa',
        type: 'short',
        youtubeId: 'sjkapS1FexQ',
        duration: '~2 min',
        tag: 'Short Visual',
        actionMode: 'play',
        tipNote:
          'Pídele a una IA que te explique un tema de Python o del colegio con ejemplos de videojuegos y te haga 3 preguntas.',
      },
    ],
    weeklyAssessments: [
      {
        week: 1,
        weekLabel: 'Semana 1 · La fórmula del buen Prompt',
        quiz: [
          {
            question: '¿Qué es un "prompt" en Inteligencia Artificial?',
            options: [
              'La instrucción o pregunta que le escribes a la IA para guiar su respuesta',
              'Un virus de computadora',
              'El botón de encendido del monitor',
            ],
            correctIndex: 0,
            feedback:
              '¡Exacto! El prompt es el mensaje que le das a la IA: cuanto más claro sea, mucho mejor será el resultado.',
          },
          {
            question: '¿Qué suele mejorar más la respuesta de una IA?',
            options: [
              'Escribir solo una palabra suelta sin explicar nada',
              'Darle contexto claro, un rol y decirle en qué formato quieres la respuesta',
              'Escribir todo en mayúsculas sin espacios',
            ],
            correctIndex: 1,
            feedback:
              '¡Muy bien! Decirle quién es (rol), para quién explica (contexto) y cómo lo quieres (formato) transforma la calidad de la respuesta.',
          },
        ],
        reflectionPrompt:
          'Escribe aquí el mejor prompt que hayas inventado esta semana (incluyendo rol + tema + ejemplo que le pediste) y cuéntame si la IA te respondió mejor que con una pregunta corta.',
      },
      {
        week: 2,
        weekLabel: 'Semana 2 · La IA como tu tutor personal',
        quiz: [
          {
            question:
              '¿Cuál es la forma más inteligente de usar una IA para estudiar programación o tareas?',
            options: [
              'Pedirle que te explique paso a paso, te dé pistas y te haga preguntas de práctica',
              'Copiar y pegar todo sin leerlo ni entenderlo',
              'No hacerle ninguna pregunta nunca',
            ],
            correctIndex: 0,
            feedback:
              '¡Correcto! Cuando la usas como tutor que te reta con pistas y preguntas, aprendes el doble de rápido.',
          },
          {
            question:
              'Si la primera respuesta de la IA es muy complicada o aburrida, ¿qué deberías hacer?',
            options: [
              'Cerrar la página y rendirte',
              'Responderle pidiendo que la simplifique o use ejemplos que te gusten, como videojuegos o fútbol',
              'Repetir exactamente el mismo mensaje sin cambiar nada',
            ],
            correctIndex: 1,
            feedback:
              '¡Excelente! Conversar con la IA y pedirle que ajuste el nivel o los ejemplos es parte del superpoder del prompting.',
          },
        ],
        reflectionPrompt:
          'Usa una IA como tutor para repasar algo de Python (por ejemplo listas o bucles) pidiéndole 3 preguntas tipo quiz. Cuéntame aquí qué le pediste y qué aprendiste nuevo.',
      },
    ],
    xp: 130,
    coords: { x: 34, y: 81 },
  },
  {
    id: 'ia-creativa',
    number: '11',
    phase: 2,
    title: 'IA Creativa y Copiloto',
    subtitle: 'Crear arte/sonidos y probar código asistido.',
    emoji: '🎨',
    accentColor: '#F472B6',
    imageUrl:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
    highlights: [
      {
        emoji: '🧭',
        label: 'Mapa de modelos',
        caption: 'Gemini, Claude, ChatGPT y para qué sirve cada uno.',
      },
      {
        emoji: '🎨',
        label: 'Arte y Música',
        caption: 'Crea visuales y canciones con tus ideas.',
      },
      {
        emoji: '🤖',
        label: 'Copiloto y Agentes',
        caption: 'Programa y automatiza entendiendo cada paso.',
      },
    ],
    miniChallenge:
      'Imagina un minijuego y diseña su personaje principal con ayuda de IA.',
    media: {
      type: 'video',
      title: 'Todos los modelos de IA explicados (Gemini, Claude, ChatGPT y más)',
      youtubeId: 'TS0_V5LcUWk',
      searchQuery: 'crear videojuegos y codigo con inteligencia artificial para principiantes',
      duration: '~18 min',
      tag: 'Video Corto',
    },
    submodules: [
      {
        id: 'm11-v1',
        week: 1,
        weekLabel: 'Semana 1 · Modelos de IA y Creatividad',
        day: 1,
        dayLabel: 'Día 1',
        title:
          'Todos los modelos de IA explicados (Gemini, Claude, ChatGPT y más)',
        type: 'video',
        youtubeId: 'TS0_V5LcUWk',
        duration: '~18 min',
        tag: 'Video Corto',
        actionMode: 'watch',
        tipNote:
          'Video clave: como dura 18 min, míralo en dos partes. Hoy conoce ChatGPT, Gemini y Claude; mañana imágenes, música y agentes.',
      },
      {
        id: 'm11-v2',
        week: 1,
        weekLabel: 'Semana 1 · Modelos de IA y Creatividad',
        day: 2,
        dayLabel: 'Día 2',
        title: 'Crea canciones con IA en segundos (Suno)',
        type: 'short',
        youtubeId: 'aKt1aoLeufA',
        duration: '59 s',
        tag: 'Short Visual',
        actionMode: 'play',
      },
      {
        id: 'm11-v3',
        week: 2,
        weekLabel: 'Semana 2 · Agentes y Programar con Copiloto',
        day: 1,
        dayLabel: 'Día 1',
        title: '¿Qué es un Agente de IA? Explicado fácil',
        type: 'video',
        youtubeId: 'V8Wb3aijSdc',
        duration: '~5 min',
        tag: 'Video Corto',
        actionMode: 'watch',
      },
      {
        id: 'm11-v4',
        week: 2,
        weekLabel: 'Semana 2 · Agentes y Programar con Copiloto',
        day: 2,
        dayLabel: 'Día 2',
        title: '¿Cómo programar con IA en 2026?',
        type: 'short',
        youtubeId: 'o2KIVzQW448',
        duration: '34 s',
        tag: 'Short Visual',
        actionMode: 'play',
        tipNote:
          'Pídele a Gemini o Claude que te sugiera una mejora para tu calculadora en Python, pero lee y entiende cada línea antes de usarla.',
      },
    ],
    weeklyAssessments: [
      {
        week: 1,
        weekLabel: 'Semana 1 · Modelos de IA y Creatividad',
        quiz: [
          {
            question:
              '¿Por qué existen distintos modelos de IA como Gemini, Claude, ChatGPT o Suno?',
            options: [
              'Porque cada uno se especializa en distintas tareas: código, investigación, imágenes, música o uso cotidiano',
              'Porque todos hacen exactamente lo mismo sin ninguna diferencia',
              'Porque solo funciona uno distinto cada día de la semana',
            ],
            correctIndex: 0,
            feedback:
              '¡Exacto! Así como tienes distintas herramientas en un taller, cada modelo brilla más en ciertos tipos de tareas.',
          },
          {
            question: '¿Qué significa usar una IA como herramienta creativa?',
            options: [
              'Dejar de pensar ideas propias para siempre',
              'Combinar tus propias ideas y prompts con la IA para crear imágenes, música o prototipos',
              'Usarla únicamente para sumar 2 + 2',
            ],
            correctIndex: 1,
            feedback:
              '¡Muy bien! Tú eres el director creativo: la IA te ayuda a dar vida a tus ideas mucho más rápido.',
          },
        ],
        reflectionPrompt:
          'De todos los modelos que viste (Gemini, Claude, ChatGPT, generadores de imágenes o música), ¿cuál te llamó más la atención y para qué proyecto lo usarías?',
      },
      {
        week: 2,
        weekLabel: 'Semana 2 · Agentes y Programar con Copiloto',
        quiz: [
          {
            question:
              '¿En qué se diferencia un Agente de IA de un chat normal?',
            options: [
              'El agente no solo responde texto: puede usar herramientas y ejecutar pasos para completar una tarea',
              'El agente solo puede responder con emojis',
              'El agente no necesita internet ni computadora',
            ],
            correctIndex: 0,
            feedback:
              '¡Correcto! Un agente planifica pasos, usa herramientas y trabaja de forma más autónoma para ayudarte a cumplir un objetivo.',
          },
          {
            question:
              'Al programar en Python con ayuda de un copiloto de IA, ¿qué es lo más importante?',
            options: [
              'Copiar y pegar sin leer nunca lo que escribió',
              'Entender el código que genera y probarlo tú mismo para aprender y corregir errores',
              'Borrar tus archivos cada vez que algo falla',
            ],
            correctIndex: 1,
            feedback:
              '¡Excelente! Si entiendes cada línea y la pruebas en VS Code, la IA te vuelve un programador mucho más fuerte.',
          },
        ],
        reflectionPrompt:
          'Pídele a una IA una idea para agregarle una función nueva a tu calculadora o a un mini-juego en Python. Cuéntame aquí qué te propuso y si lograste entender cómo funciona.',
      },
    ],
    xp: 150,
    coords: { x: 53, y: 73 },
  },
  {
    id: 'criterio-digital',
    number: '12',
    phase: 2,
    title: 'Criterio Digital',
    subtitle: 'Detectar errores de la IA y cuidar tu privacidad.',
    emoji: '🛡️',
    accentColor: '#2DD4BF',
    imageUrl:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
    highlights: [
      {
        emoji: '🧐',
        label: 'Verifica siempre',
        caption: 'La IA puede "alucinar" e inventar datos seguros.',
      },
      {
        emoji: '🔍',
        label: 'Detecta Fakes',
        caption: 'Revisa detalles, fuentes y señales en videos/audios.',
      },
      {
        emoji: '🛡️',
        label: 'Cuida tu privacidad',
        caption: 'Nunca compartas contraseñas ni datos personales.',
      },
    ],
    miniChallenge:
      'Lista 3 datos personales que jamás deberías escribir en un chat de IA.',
    media: {
      type: 'video',
      title: 'Uso responsable de la Inteligencia Artificial',
      youtubeId: 'yq_9LGdveVA',
      searchQuery: 'pensamiento critico y privacidad con inteligencia artificial para jovenes',
      duration: '~5 min',
      tag: 'Video Corto',
    },
    submodules: [
      {
        id: 'm12-v1',
        week: 1,
        weekLabel: 'Semana 1 · Alucinaciones y Pensamiento Crítico',
        day: 1,
        dayLabel: 'Día 1',
        title: '¿Qué es una alucinación de la IA? Explicado fácil',
        type: 'short',
        youtubeId: 'vVOI5sNnhXQ',
        duration: '54 s',
        tag: 'Short Visual',
        actionMode: 'watch',
      },
      {
        id: 'm12-v2',
        week: 1,
        weekLabel: 'Semana 1 · Alucinaciones y Pensamiento Crítico',
        day: 2,
        dayLabel: 'Día 2',
        title: 'Uso responsable de la Inteligencia Artificial',
        type: 'video',
        youtubeId: 'yq_9LGdveVA',
        duration: '~5 min',
        tag: 'Video Corto',
        actionMode: 'watch',
      },
      {
        id: 'm12-v3',
        week: 2,
        weekLabel: 'Semana 2 · Detectar Fakes y Privacidad',
        day: 1,
        dayLabel: 'Día 1',
        title: '¿Es real o hecho con IA? 8 trucos para reconocer fakes',
        type: 'video',
        youtubeId: 'Q1S1uKy-J7U',
        duration: '~5 min',
        tag: 'Video Corto',
        actionMode: 'watch',
      },
      {
        id: 'm12-v4',
        week: 2,
        weekLabel: 'Semana 2 · Detectar Fakes y Privacidad',
        day: 2,
        dayLabel: 'Día 2',
        title: '¿Cómo identificar cuando un video está hecho con IA?',
        type: 'video',
        youtubeId: 'rbPNG5iAK-I',
        duration: '~3 min',
        tag: 'Video Corto',
        actionMode: 'play',
        tipNote:
          'La próxima vez que veas un video increíble o sorprendente en redes, aplica al menos 2 de estos trucos antes de compartirlo.',
      },
    ],
    weeklyAssessments: [
      {
        week: 1,
        weekLabel: 'Semana 1 · Alucinaciones y Pensamiento Crítico',
        quiz: [
          {
            question:
              '¿Qué es una "alucinación" en una Inteligencia Artificial?',
            options: [
              'Cuando la IA inventa un dato falso pero lo responde sonando muy segura',
              'Cuando el computador se queda sin batería',
              'Cuando una imagen tiene muchos colores',
            ],
            correctIndex: 0,
            feedback:
              '¡Exacto! Las IAs predicen palabras y a veces inventan datos con mucha seguridad; por eso siempre hay que revisar.',
          },
          {
            question:
              '¿Qué debes hacer si la IA te da un dato importante para el colegio o un proyecto?',
            options: [
              'Creerlo al 100% sin comprobarlo nunca',
              'Verificarlo en fuentes confiables o contrastarlo antes de darlo por hecho',
              'Compartirlo de inmediato en todos los grupos',
            ],
            correctIndex: 1,
            feedback:
              '¡Muy bien! Contrastar datos con fuentes confiables es la marca de un verdadero creador digital.',
          },
        ],
        reflectionPrompt:
          '¿Qué tipo de información personal NUNCA deberías escribirle a un chat de IA y cómo puedes comprobar si una respuesta de la IA es verdadera?',
      },
      {
        week: 2,
        weekLabel: 'Semana 2 · Detectar Fakes y Privacidad',
        quiz: [
          {
            question:
              'Si ves un video viral muy impactante que te provoca mucha emoción o urgencia, ¿qué es lo más inteligente?',
            options: [
              'Revisar quién lo publicó, buscar detalles raros y confirmarlo en medios confiables antes de creerlo',
              'Reenviarlo rápido a todos tus amigos sin pensar',
              'Asumir que todo lo que aparece en video es real',
            ],
            correctIndex: 0,
            feedback:
              '¡Correcto! Hacer una pausa, mirar detalles y comprobar la fuente te protege de los fakes y desinformación.',
          },
          {
            question:
              'Si recibes un audio o video sospechoso de un conocido pidiendo dinero o datos urgentes, ¿qué debes hacer?',
            options: [
              'Enviar los datos de inmediato por chat',
              'Colgar y confirmar directamente con esa persona o con un adulto de confianza por otro medio',
              'Publicarlo en redes sociales',
            ],
            correctIndex: 1,
            feedback:
              '¡Excelente! Hoy existen imitaciones de voz y video con IA, así que confirmar por otro medio con un adulto es clave.',
          },
        ],
        reflectionPrompt:
          'Escribe 3 reglas de oro personales que vas a seguir desde hoy para usar la IA de forma inteligente, segura y creativa.',
      },
    ],
    xp: 200,
    coords: { x: 72, y: 81 },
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
