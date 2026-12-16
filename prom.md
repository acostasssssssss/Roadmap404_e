Actúa como un desarrollador frontend senior especializado en React, TypeScript y UX educativo gamificado.

Vamos a hacer 3 ajustes puntuales sobre el Bloque 1 (sin dañar los demás módulos):

1. Reemplaza los 2 primeros videos de la Etapa 01 (`computador`) en `src/data/roadmapData.ts`:
   - `m1-v1`: `day: 1`, `dayLabel: 'Día 1 · Conoce el PC'`, `title: '¿Qué es una PC y para qué sirve?'`, `type: 'short'`, `youtubeId: '28uCtxfVtcE'`, `duration: '1 min'`, `tag: 'Short Visual'`.
   - `m1-v2`: `day: 1`, `dayLabel: 'Día 1 · Conoce el PC'`, `title: '¿Cómo funciona una PC por dentro?'`, `type: 'short'`, `youtubeId: 'x3ykGqS1G50'`, `duration: '54 s'`, `tag: 'Short Visual'`.
   - Conserva intactos `m1-v3` y `m1-v4` del Día 2.

2. Completa la Etapa 03 (`lenguajes` — El mapa de lenguajes) en `src/data/roadmapData.ts` para que tenga 4 videos (2 por día) e incluya explícitamente qué es un lenguaje de programación:
   - `m3-v1`: `day: 1`, `dayLabel: 'Día 1 · ¿Qué es un lenguaje?'`, `title: '¿Qué son los lenguajes de programación y para qué sirven?'`, `type: 'video'`, `youtubeId: 'pWw4UtQhdek'`, `duration: '~2 min'`, `tag: 'Video Corto'`.
   - `m3-v2`: `day: 1`, `dayLabel: 'Día 1 · ¿Qué es un lenguaje?'`, `title: '¿Qué lenguaje de programación elegir?'`, `type: 'short'`, `youtubeId: '5QNvBv35PGw'`, `duration: '1 min'`, `tag: 'Short Visual'`.
   - `m3-v3`: `day: 2`, `dayLabel: 'Día 2 · Estructura vs Lógica'`, `title: 'HTML no programa, HTML estructura'`, `type: 'short'`, `youtubeId: 'FzM7ZInQ_Rk'`, `duration: '1 min'`, `tag: 'Short Visual'`.
   - `m3-v4`: `day: 2`, `dayLabel: 'Día 2 · Estructura vs Lógica'`, `title: 'Hay algo más importante que el lenguaje'`, `type: 'short'`, `youtubeId: 'NNIcojlMp2c'`, `duration: '42 s'`, `tag: 'Short Visual'`.
   - Asegúrate también de que la primera pregunta del `quiz` de la Etapa 03 evalúe directamente el concepto de "¿Qué es un lenguaje de programación?" (ej. el idioma que usamos para darle instrucciones al computador).

3. Verifica y mejora el feedback visual del Quiz en `src/components/map/MissionDeckModal.tsx`:
   - Cada pregunta tiene una única opción correcta (`correctIndex`).
   - Al seleccionar la opción correcta: resalta el botón en verde menta (`border-mint bg-mint/15 text-emerald-200`), muestra un icono de check (`CheckCircle2` de `lucide-react`) a la derecha y despliega el texto de `feedback` en verde.
   - Al seleccionar una opción incorrecta: resalta esa opción en rojo suave (`border-rose-400/70 bg-rose-500/15 text-rose-200`), muestra una **X** (`XCircle` de `lucide-react`) a la derecha, muestra un mensaje amigable `"¡Casi! Prueba con otra opción 💡"` y permite seguir intentando hasta seleccionar la correcta.

4. Ejecuta `npx tsc --noEmit` y `npm run build` para confirmar 0 errores.