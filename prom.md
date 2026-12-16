Actúa como un desarrollador frontend senior y diseñador UI/UX especializado en plataformas educativas gamificadas (React, TypeScript, Tailwind CSS, Framer Motion).

Vamos a insertar una nueva etapa práctica en "Ruta Code v2.0": **Etapa 07 — Ejercicios de Python**, ubicada justo después de **06. Python Medium** y antes de **Proyecto: Tu Calculadora** (que pasará a ser la etapa 08). Esto llevará el mapa a **12 etapas** en total.

No modifiques el contenido de las etapas 01 a 06 ni rompas las etapas de Mundo 2 (IA).

Implementa exactamente lo siguiente:

1. Actualiza `src/data/roadmapData.ts`:
   - Inserta el nuevo nodo `python-ejercicios` en la posición **07** (`phase: 1` / Mundo 1):
     - `id: 'python-ejercicios'`
     - `number: '07'`
     - `phase: 1`
     - `title: 'Ejercicios de Python'`
     - `subtitle: 'Entrena tu lógica resolviendo 50 retos paso a paso en VS Code.'`
     - `emoji: '🏋️'`
     - `accentColor`: elige un tono vibrante acorde a Mundo 1 (ej. `#22C55E` o `#14B8A6`) y una `imageUrl` de Unsplash relacionada con código/práctica.
     - `xp: 220`
     - `highlights`: 3 tarjetas cortas (`🧠 50 retos reales`, `⏸️ Pausa e intenta solo`, `💻 Práctica en VS Code`).
     - `submodules` (5 semanas · los 10 primeros episodios de "Entrenamiento Python con 100 Ejercicios", 2 episodios por semana):
       - **Semana 1 · Ejercicios 1 al 10:**
         1. `{ id: 'm7-v1', week: 1, weekLabel: 'Semana 1 · Ejercicios 1 al 10', day: 1, dayLabel: 'Día 1', title: 'Episodio 1/20 — Ejercicios 1 al 5', type: 'video', youtubeId: 'a2me1FApVLA', duration: '~8 min', tag: 'Guiado', actionMode: 'code', tipNote: 'Al ver cada enunciado, pausa el video 2 minutos e inténtalo en VS Code antes de ver la solución.' }`
         2. `{ id: 'm7-v2', week: 1, weekLabel: 'Semana 1 · Ejercicios 1 al 10', day: 2, dayLabel: 'Día 2', title: 'Episodio 2/20 — Ejercicios 6 al 10', type: 'video', youtubeId: 'PPHQ8yECRzs', duration: '~5 min', tag: 'Guiado', actionMode: 'code' }`
       - **Semana 2 · Ejercicios 11 al 20:**
         3. `{ id: 'm7-v3', week: 2, weekLabel: 'Semana 2 · Ejercicios 11 al 20', day: 1, dayLabel: 'Día 1', title: 'Episodio 3/20 — Ejercicios 11 al 15', type: 'video', youtubeId: 'XExjlZbuPeI', duration: '~5 min', tag: 'Guiado', actionMode: 'code' }`
         4. `{ id: 'm7-v4', week: 2, weekLabel: 'Semana 2 · Ejercicios 11 al 20', day: 2, dayLabel: 'Día 2', title: 'Episodio 4/20 — Ejercicios 16 al 20', type: 'video', youtubeId: 'h9eSedVC4XY', duration: '~4 min', tag: 'Guiado', actionMode: 'code' }`
       - **Semana 3 · Ejercicios 21 al 30:**
         5. `{ id: 'm7-v5', week: 3, weekLabel: 'Semana 3 · Ejercicios 21 al 30', day: 1, dayLabel: 'Día 1', title: 'Episodio 5/20 — Ejercicios 21 al 25', type: 'video', youtubeId: 'rvE6Al4V_Go', duration: '~4 min', tag: 'Guiado', actionMode: 'code' }`
         6. `{ id: 'm7-v6', week: 3, weekLabel: 'Semana 3 · Ejercicios 21 al 30', day: 2, dayLabel: 'Día 2', title: 'Episodio 6/20 — Ejercicios 26 al 30', type: 'video', youtubeId: 'GRwUmHqmVBk', duration: '~5 min', tag: 'Guiado', actionMode: 'code' }`
       - **Semana 4 · Ejercicios 31 al 40:**
         7. `{ id: 'm7-v7', week: 4, weekLabel: 'Semana 4 · Ejercicios 31 al 40', day: 1, dayLabel: 'Día 1', title: 'Episodio 7/20 — Ejercicios 31 al 35', type: 'video', youtubeId: 'o5lRhZXNvdo', duration: '~9 min', tag: 'Guiado', actionMode: 'code' }`
         8. `{ id: 'm7-v8', week: 4, weekLabel: 'Semana 4 · Ejercicios 31 al 40', day: 2, dayLabel: 'Día 2', title: 'Episodio 8/20 — Ejercicios 36 al 40', type: 'video', youtubeId: 'yMiEGDOO6DA', duration: '~11 min', tag: 'Guiado', actionMode: 'code' }`
       - **Semana 5 · Ejercicios 41 al 50:**
         9. `{ id: 'm7-v9', week: 5, weekLabel: 'Semana 5 · Ejercicios 41 al 50', day: 1, dayLabel: 'Día 1', title: 'Episodio 9/20 — Ejercicios 41 al 45', type: 'video', youtubeId: 'ay-x1r3P7II', duration: '~12 min', tag: 'Guiado', actionMode: 'code' }`
         10. `{ id: 'm7-v10', week: 5, weekLabel: 'Semana 5 · Ejercicios 41 al 50', day: 2, dayLabel: 'Día 2', title: 'Episodio 10/20 — Ejercicios 46 al 50', type: 'video', youtubeId: 'FPzgs0cI6Ug', duration: '~14 min', tag: 'Guiado', actionMode: 'play', tipNote: '¡Último bloque de entrenamiento! Al terminar esto ya tienes nivel de sobra para construir tu Calculadora.' }`
     - `weeklyAssessments`: crea 5 evaluaciones semanales (una por cada semana):
       - En cada semana incluye 2 preguntas cortas de lógica/hábitos de programación (ej. qué hacer cuando sale un error en consola, para qué sirve probar el código paso a paso, diferenciar tipos de datos/condicionales/bucles) y un `reflectionPrompt` práctico pidiéndole que cuente **cuál de los 10 ejercicios de esa semana le gustó más, cuál fue el más difícil y cómo lo resolvió**.

   - **Renumeración y coordenadas del mapa (ahora 12 nodos en total):**
     - `python-calc` ("Proyecto: Tu Calculadora") pasa a `number: '08'` (`phase: 1`).
     - Los 4 nodos de Mundo 2 (IA) pasan a `number: '09'`, `'10'`, `'11'` y `'12'`.
     - Reajusta suavemente los `coords` (`x`, `y`) de los 12 nodos en `roadmapData.ts` (y revisa `RoadmapMap.tsx` si la curva o el espaciado necesitan un pequeño ajuste) para que los 12 círculos + el portal de inicio + el portal final se vean equilibrados, limpios y sin solaparse ni en desktop ni en móvil.

2. Verifica el HUD (`GameHud.tsx`) y `useProgress.ts`:
   - Confirma que el contador de misiones muestre dinámicamente `X/12 misiones` sin números quemados.

3. Verificación final:
   - Ejecuta `npx tsc --noEmit` y `npm run build` para garantizar 0 errores de TypeScript y build limpio.