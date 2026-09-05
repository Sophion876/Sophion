# CLAUDE.md — Contexto Permanente del Proyecto

> Este archivo lo lee la IA al inicio de cada sesión. Es tu "memoria persistente".
> Mantenlo actualizado — es más importante que cualquier prompt individual.

## 1. Qué es este proyecto

**Nombre:** Sophion

**Una línea (elevator pitch):** Una app de desarrollo personal que conecta quién quieres ser (identidad y visión) con lo que haces cada día (metas, tareas, hábitos), en vez de tratarlos como sistemas separados.

**Usuario objetivo:** Personas en desarrollo personal serio — founders, creativos, profesionales orientados a crecimiento — que ya usan algún sistema de productividad pero quieren uno que viva en su bolsillo como app nativa, conecte identidad con ejecución diaria, y dé seguimiento constante en vez de ser solo estructura pasiva tipo Notion.

## 2. Stack técnico (decisiones tomadas, no negociables sin discutirlo)

- Framework: React Native + Expo
- Lenguaje: TypeScript
- Navegación: Expo Router (basado en archivos, ver estructura de carpetas)
- Estilos: NativeWind (Tailwind adaptado a React Native) — permite reusar intuición de clases utilitarias sin heredar el problema de "hardcodear" colores, siempre referenciando `/src/theme/tokens.ts`
- Backend / DB: Supabase (Postgres + Auth + Realtime), ya en uso, se mantiene
- Auth: Supabase Auth
- Estado global/local: React state + hooks propios por feature (evaluar Zustand solo si el estado compartido entre features crece demasiado — no agregar sin necesidad real)
- Hosting / deploy: EAS Build + EAS Submit (Expo) para las builds de iOS/Android y publicación a las tiendas
- Gestor de paquetes: npm

## 3. Estructura de carpetas

/sophion
/app → pantallas y navegación (Expo Router: cada archivo = una ruta)
/(tabs) → las pantallas de la barra inferior (Dashboard, Strategic, Finance, etc.)
/(modals) → pantallas que se abren como modal (crear tarea, crear meta, etc.)
/src
/features → un folder POR FEATURE del PRD, cada una autocontenida
/identity → componentes, hooks y lógica SOLO de Identity/Vision
/goals
/tasks
/habits
/journal
/finance
/components → componentes de UI genéricos y reutilizables (Button, Card, Input, Chip)
→ estos NO conocen features específicas — un <Card> no sabe qué es una "meta"
/lib
/supabase.ts → cliente de Supabase (uno solo, se importa en todos lados)
/queries → funciones de lectura/escritura a Supabase, agrupadas por tabla
/hooks → hooks compartidos entre features (useAuth, useOfflineSync)
/theme
/tokens.ts → AQUÍ viven los colores, tipografía, espaciado del design-system.md
→ nunca un hex directo en un componente, siempre desde aquí
/types → tipos compartidos (ya existen en tu código actual, se migran tal cual)
/docs → PRD, design-system, decisions-log (ya existen)

## 4. Convenciones

- Componentes: PascalCase (`TaskCard.tsx`, `HabitGrid.tsx`)
- Hooks: camelCase con prefijo `use` (`useTasks.ts`, `useGoalProgress.ts`)
- Un componente = un archivo. Si pasa de ~150 líneas, se divide.
- Cada feature tiene máximo estos archivos: `index.tsx` (pantalla principal), `components/` (sub-componentes propios), `hooks.ts` (lógica de datos), `types.ts` (si necesita tipos propios además de los globales)
- Nunca un componente de `/src/components` (genéricos) importa algo de `/src/features` — la dependencia va siempre en un solo sentido: features usan components, nunca al revés
- Todo color, tamaño de fuente, espaciado o radio de borde se toma de `/src/theme/tokens.ts` — nunca un valor hardcodeado (`"#7C6AEF"`) directo en un componente
- Comentarios solo donde el "por qué" no sea obvio — no comentar lo obvio

## 5. Design system (resumen — detalle en docs/design-system.md)

- Paleta: base en escala de grises (negro `#0A0A0A` / blanco `#FAFAFA` según modo), color solo como acento semántico — violeta `#7C6AEF` (foco/interacción), verde `#34C77B` (progreso), ámbar `#E8A33D` (pendiente), rojo `#FF6B5B` (alerta/destructivo), dorado tenue `#C9A876` (exclusivo de Identity/Vision)
- Tipografía: Geist (UI y cuerpo), Instrument Serif (títulos y momentos reflexivos, uso puntual), Geist Mono (cifras y datos), fuente pixel (micro-badges de logro, uso muy restringido)
- Escala de espaciado: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px
- Radios de borde: 12px en tarjetas, pill (9999px) en botones/chips, 10px en inputs — estilo suave/redondeado tipo Framer
- Filosofía: el color nunca es decorativo, solo comunica significado. Máximo un acento visible por vista. Ver `docs/design-system.md` para principios de UX completos (offline-first, accesibilidad táctil, privacidad de datos financieros, manejo honesto de rachas de hábitos).

## 6. Reglas para la IA (qué NO hacer sin preguntar)

- No modificar el esquema de base de datos en Supabase sin confirmar.
- No instalar dependencias nuevas sin decir cuál y por qué.
- No refactorizar código existente "de paso" — si ves algo mejorable, coméntalo, no lo cambies sin que se pida.
- Una feature por sesión — no intentes resolver todo el roadmap en un solo prompt.
- No modificar `/src/theme/tokens.ts` sin confirmar — cualquier ajuste de color/tipografía se avisa explícitamente porque afecta toda la app.
- No agregar queries a Supabase sin `.eq('user_id', ...)` — pendiente resolver el problema de seguridad que detectamos en el código original (todas las tablas se leían sin filtrar por usuario).
- Al migrar lógica del código web original, adaptar (no copiar tal cual) cualquier cosa que use clases de Tailwind, `framer-motion`, o hover states — no existen en React Native.

## 7. Estado actual del proyecto

**Última actualización:** 28 de agosto, 2026

- Lo que ya funciona: existe un prototipo web (Next.js) con Identity, Goals, Projects, Tasks (con triage GTD), Habits, Notes, y un módulo de Finance completo, conectado a Supabase. Sirvió para validar la lógica de datos, pero no es la base de UI final.
- En lo que se está trabajando ahora: definición de arquitectura completa (PRD, design-system, estructura de carpetas) antes de iniciar la migración a React Native/Expo.
- Bloqueadores conocidos:
  - Queries a Supabase sin filtro de `user_id` (riesgo de seguridad, resolver antes de multi-usuario real)
  - `profile` nunca se carga en el código original (bug a no repetir)
  - Código original 100% web-only, requiere reescritura completa de UI para React Native

  - Bloqueadores conocidos:
  - RLS apagado en `life_buckets` — cualquier lectura anónima puede ver esas filas hoy. No urgente mientras seas el único usuario; resolver antes de invitar al grupo cerrado del PRD. Policy lista para aplicar, ver decisions-log.md 2026-08-31.

## 8. Decisiones importantes tomadas (log corto — detalle en docs/decisions-log.md)

- (fecha) — decisión — por qué
