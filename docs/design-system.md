# Design System — [Sophion OS]

## Paleta

### Base (modo oscuro — default)


| Uso                           | Color           | Hex                      |
| ----------------------------- | --------------- | ------------------------ |
| Fondo principal               | Negro casi puro | `#0A0A0A`                |
| Fondo de tarjetas/paneles     | Gris muy oscuro | `#121212`                |
| Bordes sutiles                | Blanco al 5-8%  | `rgba(255,255,255,0.06)` |
| Texto principal               | Blanco suave    | `#EDEDED`                |
| Texto secundario              | Gris medio      | `#8C8C8C`                |
| Texto terciario/deshabilitado | Gris oscuro     | `#4A4A4A`                |


### Base (modo claro)


| Uso                           | Color            | Hex                |
| ----------------------------- | ---------------- | ------------------ |
| Fondo principal               | Blanco casi puro | `#FAFAFA`          |
| Fondo de tarjetas/paneles     | Blanco           | `#FFFFFF`          |
| Bordes sutiles                | Negro al 6-8%    | `rgba(0,0,0,0.07)` |
| Texto principal               | Negro suave      | `#1A1A1A`          |
| Texto secundario              | Gris medio       | `#6B6B6B`          |
| Texto terciario/deshabilitado | Gris claro       | `#B0B0B0`          |




### Acentos semánticos (uso RRESTRINGIDO — preguntar antes de usar)

| Progreso / crecimiento | Verde esmeralda | `#34C77B` | streaks de hábitos, metas completadas |
| Atención / pendiente | Ámbar | `#E8A33D` | tareas sin procesar, journal pendiente |
| Alerta / eliminar | Rojo coral | `#FF6B5B` | confirmaciones destructivas, gastos |
| Identidad / momentos reflexivos | Dorado tenue | `#C9A876` | solo en vistas de Identity/Vision — el único lugar donde se permite un toque "cálido" heredado del diseño original |

**Regla dura:** máximo un acento visible por vista, salvo cuando el color codifica categorías distintas (ej. income=verde vs expense=rojo en Finance).

## Tipografía

- **UI / cuerpo de texto:** Geist (sans-serif geométrica, la misma familia de Vercel)
- **Títulos grandes, citas, momentos de identidad/reflexión:** Instrument Serif — se usa con moderación: encabezados de sección tipo "Good Morning, [nombre]", frases de identidad, no en botones ni labels
- **Números, timestamps, datos financieros:** Geist Mono — para que las cifras se alineen y se sientan "precisas"
- **Micro-acentos, logros, badges especiales:** fuente pixel — uso muy puntual (ej. un badge de racha de hábito de 30 días), nunca en texto de lectura extendida



### Escala

`11 / 13 / 15 / 18 / 24 / 32 / 48px`

## Espaciado

Escala base: `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px`

## Bordes y sombras

- Radio de borde estándar: `12px` (tarjetas), `9999px` (botones tipo pill, chips de estado)
- Radio en inputs: `10px`
- Sombra estándar: ninguna por default (el diseño es plano); solo en modales/overlays: `0 20px 40px rgba(0,0,0,0.3)`
- Los bordes sutiles (no las sombras) son los que dan profundidad — `1px solid` con el color de "Bordes sutiles" de la tabla de paleta

## Principios de UX para este proyecto

### Simplicidad ante la densidad

- El color nunca es decorativo — si un elemento tiene un acento de color, debe poder explicar qué significa en una frase.
- Cada vista muestra una cosa a la vez — nunca todo el sistema en una sola pantalla. Progressive disclosure sobre densidad.
- Máximo una fuente serif por pantalla, y solo para un elemento.
- Si una pantalla necesita más de 2 acciones primarias visibles a la vez, probablemente necesita dividirse.

### Velocidad y fricción

- Ninguna pantalla de carga mayor a 300ms sin skeleton (no spinners genéricos).
- La captura rápida (agregar tarea, marcar hábito) debe tomar máximo 2 toques desde cualquier pantalla — es lo que más se usa a diario, no puede tener fricción.
- Actualizaciones optimistas: cuando el usuario marca algo (tarea, hábito), se refleja visualmente al instante, y se sincroniza con Supabase en segundo plano — nunca hacer esperar al usuario a que "guarde" para ver el cambio.

### Confianza y reversibilidad

- Toda acción destructiva pide confirmación explícita.
- Si una sincronización falla (sin internet, error de Supabase), la app debe avisar claramente y revertir el cambio visual — nunca mentirle al usuario mostrando algo como guardado si no lo está.
- El usuario siempre puede deshacer una acción reciente (idealmente con un "Undo" tipo toast, no solo confirmación previa).

### Datos sensibles (Finance)

- Los montos de dinero deben poder ocultarse con un toggle rápido (modo privacidad) — pensando en que se use en público.
- Nunca mostrar cifras financieras como el elemento más prominente de una pantalla compartida o de resumen general; van en su propia sección.

### Consistencia entre modo oscuro y claro

- Modo oscuro y claro deben sentirse igual de intencionales — no "modo claro como afterthought".
- Los acentos semánticos (violeta, verde, ámbar, rojo) deben mantener el mismo significado y legibilidad en ambos modos — probar contraste en los dos, no solo en oscuro.

### Constancia y hábito (el corazón del producto)

- Nunca castigar visualmente una racha rota con lenguaje negativo o iconografía agresiva — el objetivo es que el usuario regrese, no que se sienta culpable y abandone la app.
- El feedback de progreso (barras, streaks, porcentajes) debe sentirse motivador pero honesto — no inflar porcentajes ni ocultar que algo va atrasado.

### Accesibilidad y ergonomía en celular

- Áreas táctiles mínimas de 44x44px (estándar iOS) — nada de botones pequeños "elegantes" que sean difíciles de tocar.
- Contraste de texto mínimo AA (4.5:1) incluso en los tonos de texto secundario/terciario — fácil de romper con grises muy sutiles, hay que verificarlo.
- Elementos de navegación principal alcanzables con el pulgar (zona inferior de la pantalla), no solo arriba.

### Offline-first (realidad de una app de celular)

- La app debe seguir siendo usable sin conexión para lo esencial (ver tareas, marcar hábitos) — sincronizar cuando vuelva la señal, no bloquear al usuario.
- Indicar sutilmente (no con alarma) cuando hay cambios pendientes de sincronizar.

### Notificaciones (cuando lleguen en v2)

- Ninguna notificación sin que el usuario entienda exactamente por qué la recibió y pueda desactivar esa categoría específica sin desactivar todas.

