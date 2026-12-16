Actúa como un desarrollador frontend senior y diseñador UI/UX especializado en React, TypeScript, Tailwind CSS, Framer Motion y Three.js.

Vamos a aplicar los últimos 2 ajustes visuales y funcionales a "Ruta Code v2.0" antes de desplegarlo en Vercel:

1. **Mapa flotante directo sobre el universo 3D (sin recuadro contenedor):**
   - En `src/components/map/RoadmapMap.tsx`:
     - Elimina el recuadro exterior del mapa (quita el fondo opaco/translúcido, el borde y el `backdrop-blur` del contenedor principal) para que el camino curvo y los 12 nodos floten directamente sobre `<SpaceBackground3D />`.
     - Asegúrate de que las etiquetas de texto debajo de cada nodo y las píldoras de `"MUNDO 1 · FUNDAMENTOS Y PYTHON"` y `"MUNDO 2 · ERA MODERNA E IA"` conserven un fondo oscuro sutil (`bg-[#0B1020]/75 backdrop-blur-md border border-white/10`) para mantener contraste perfecto sobre las partículas 3D.
     - Corrige el pequeño solapamiento entre la píldora `"MUNDO 1 · FUNDAMENTOS Y PYTHON"` y el badge flotante del cohete `"AQUÍ VAS"` cuando está en el Nodo 01 (dándole un poco más de espacio superior al mapa o subiendo ligeramente la posición de la píldora de Mundo 1).
   - Opcional en `src/components/three/SpaceBackground3D.tsx`:
     - Ya que ahora el fondo 3D se verá en toda la pantalla, verifica que la opacidad de las partículas y figuras wireframe se vea elegante y nítida sin distraer del camino principal.

2. **Respaldo de progreso sin backend (Exportar / Importar JSON):**
   - En `src/hooks/useProgress.ts`:
     - Agrega dos funciones:
       - `exportProgress()`: genera un objeto JSON con `{ version: 2, exportedAt: new Date().toISOString(), completedIds, watchedVideos, completedWeeks, answers }` y dispara la descarga automática de un archivo llamado `rutacode-progreso-elias.json`.
       - `importProgress(rawJson: string): { ok: boolean; message: string }`: parsea el JSON con `try/catch`, valida que contenga arreglos/objetos válidos (`completedIds`, `watchedVideos`, `completedWeeks`, `answers`), actualiza el estado y `localStorage` bajo `'rutacode-v2-progress'` y devuelve el resultado.
   - En el Modal de **"Guía Mentor"** (`MentorModal.tsx` o `src/App.tsx`):
     - Agrega un bloque limpio de **"Respaldo de Progreso"** (puede ir al final de la pestaña "Respuestas de Elías" o como un bloque compacto en el footer del modal) con dos botones:
       - **"Exportar respaldo (.json)"** (icono `Download` de `lucide-react`).
       - **"Importar respaldo (.json)"** (icono `Upload` de `lucide-react` conectado a un `<input type="file" accept=".json" className="hidden" />`).
     - Muestra un mensaje breve de confirmación en verde (ej. `"¡Progreso restaurado correctamente! ✓"`) o de error en rojo si el archivo no es válido.

3. Verificación final:
   - Ejecuta `npx tsc --noEmit` y `npm run build` para garantizar 0 errores de TypeScript y un build de producción limpio listo para subir a Vercel.