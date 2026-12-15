import type {
  ExampleCard,
  MentorTip,
  PurposeCard,
  PythonStep,
  RoadmapTopic,
  VideoResource,
} from '../types/roadmap'

export const PURPOSE_CARDS: PurposeCard[] = [
  {
    emoji: '🎯',
    title: 'Meta clara',
    description: 'Entender qué es programar y cómo se construye un programa.',
  },
  {
    emoji: '🛠️',
    title: 'Práctica primero',
    description: 'Pequeñas actividades para experimentar, probar y corregir.',
  },
  {
    emoji: '🌱',
    title: 'A su ritmo',
    description: 'No avanzar por cumplir fechas: avanzar cuando comprenda.',
  },
]

export const ROADMAP_TOPICS: RoadmapTopic[] = [
  {
    id: 'conocer-el-computador',
    stepNumber: '01',
    badge: '01 · Conceptos',
    badgeClass: 'bg-violet/10 text-violet',
    emoji: '🖥️',
    title: 'Conocer el computador',
    description:
      'Descubrir qué partes tiene un computador y qué papel cumple cada una.',
    bullets: [
      'Hardware: partes físicas.',
      'Software: programas y aplicaciones.',
      'Sistema operativo: Windows, Linux y macOS.',
    ],
    miniChallenge:
      'Señala 3 partes de hardware y nombra 3 programas de software que uses todos los días.',
    video: {
      title: 'Hardware y Software explicado fácil',
      youtubeId: 'kV1WwKzSdnI',
      duration: '~4 min',
      tag: 'Visual',
      description:
        'Descubre de forma visual la diferencia entre las partes físicas del computador y los programas que lo hacen funcionar.',
    },
  },
  {
    id: 'entender-la-programacion',
    stepNumber: '02',
    badge: '02 · Fundamentos',
    badgeClass: 'bg-sky/10 text-sky',
    emoji: '⌨️',
    title: 'Entender la programación',
    description:
      'Conocer cómo una persona convierte una idea en instrucciones para el computador.',
    bullets: [
      'Qué es programar.',
      'Qué es un lenguaje de programación.',
      'Código fuente y rol del programador.',
    ],
    miniChallenge:
      'Escribe en 4 pasos exactos las instrucciones para preparar tu desayuno favorito como si fueras un robot.',
    video: {
      title: 'Programación para niños: conceptos básicos',
      youtubeId: 'VZe9tjqa9xw',
      duration: '~5 min',
      tag: 'Visual',
      description:
        'Aprende qué significa dar instrucciones paso a paso a un computador y cómo nace el código.',
    },
  },
  {
    id: 'explorar-los-lenguajes',
    stepNumber: '03',
    badge: '03 · Lenguajes',
    badgeClass: 'bg-mint/10 text-emerald-700',
    emoji: '🌎',
    title: 'Explorar los lenguajes',
    description:
      'Entender que hay distintas herramientas para resolver distintos tipos de problemas.',
    languages: [
      { name: 'Python', description: 'Automatización, juegos y datos.' },
      { name: 'JavaScript', description: 'Web y aplicaciones.' },
      { name: 'HTML + CSS', description: 'Estructura y diseño web.' },
      { name: 'Java / C++', description: 'Aplicaciones y sistemas.' },
    ],
    miniChallenge:
      'Elige tu app o videojuego favorito e imagina qué lenguaje crees que se usó para construirlo.',
    video: {
      title: 'Los lenguajes de programación explicados fácil',
      youtubeId: 'kQU3eYtcy6A',
      duration: '~7 min',
      tag: 'Visual',
      description:
        'Un recorrido claro por los lenguajes más usados en tecnología y para qué sirve cada uno.',
    },
  },
  {
    id: 'herramientas',
    stepNumber: '04',
    badge: '04 · Herramientas',
    badgeClass: 'bg-orange-100 text-orange-700',
    emoji: '🧰',
    title: 'Conocer el entorno de trabajo',
    description:
      'Ver qué herramientas utilizan los desarrolladores y para qué sirven.',
    tools: [
      {
        name: 'Visual Studio Code',
        description: 'Editor para escribir código.',
        iconUrl:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
      },
      {
        name: 'Python',
        description: 'Lenguaje para crear programas.',
        iconUrl:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      },
      {
        name: 'GitHub',
        description: 'Compartir y guardar proyectos.',
        iconUrl:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
      },
    ],
    miniChallenge:
      'Abre Visual Studio Code, crea una carpeta llamada "mi-ruta" y guarda tu primer archivo vacío dentro.',
    video: {
      title: '¿Qué es Visual Studio Code? En 5 minutos',
      youtubeId: '4Em-y9J8oXs',
      duration: '~5 min',
      tag: 'Teórico-Práctico',
      description:
        'Conoce el editor de código favorito de los desarrolladores y cómo te ayuda a escribir programas.',
    },
  },
  {
    id: 'fundamentos',
    stepNumber: '05',
    badge: '05 · Lógica de programas',
    badgeClass: 'bg-pink-100 text-pink-700',
    emoji: '🔄',
    title: '¿Cómo funciona un programa?',
    description:
      'Comprender el ciclo básico que sigue una aplicación para transformar datos en resultados.',
    steps: [
      {
        emoji: '⌨️',
        title: 'Entrada',
        description: 'El usuario introduce información.',
        bgClass: 'bg-sky-50',
      },
      {
        emoji: '⚙️',
        title: 'Proceso',
        description: 'El programa realiza operaciones.',
        bgClass: 'bg-violet-50',
      },
      {
        emoji: '✨',
        title: 'Salida',
        description: 'Se muestra el resultado.',
        bgClass: 'bg-emerald-50',
      },
    ],
    miniChallenge:
      'Piensa en una máquina expendedora: identifica cuál es la entrada, cuál es el proceso y cuál es la salida.',
    video: {
      title: 'Algoritmos: Entrada, Proceso y Salida',
      youtubeId: 'zj1eI3WBMFY',
      duration: '~5 min',
      tag: 'Teórico-Práctico',
      description:
        'Entiende con ejemplos cotidianos cómo cualquier programa recibe datos, los procesa y entrega un resultado.',
    },
    fullWidth: true,
  },
]

export const EXAMPLE_CARDS: ExampleCard[] = [
  {
    title: 'Videojuegos',
    description: 'Reglas, personajes, puntos, niveles y decisiones.',
    imageUrl:
      'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Videojuego en pantalla',
  },
  {
    title: 'Aplicaciones',
    description: 'Programas que ayudan a resolver tareas cotidianas.',
    imageUrl:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Persona trabajando en computador',
  },
  {
    title: 'Páginas web',
    description: 'Sitios que combinan estructura, diseño e interacción.',
    imageUrl:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Código en una pantalla',
  },
]

export const PYTHON_STEPS: PythonStep[] = [
  { number: '01', text: 'Mostrar información con', code: 'print()' },
  { number: '02', text: 'Guardar datos en variables' },
  { number: '03', text: 'Recibir información con', code: 'input()' },
  { number: '04', text: 'Tomar decisiones con', code: 'if / else' },
  { number: '05', text: 'Repetir acciones y crear funciones' },
]

export const PYTHON_INTRO_VIDEO: VideoResource = {
  title: 'Python desde cero: primeros pasos',
  youtubeId: '29E2LuPA2CQ',
  duration: '~6 min',
  tag: 'Guiado',
  description:
    'Da tus primeros pasos en Python viendo cómo escribir y ejecutar código real paso a paso.',
}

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
