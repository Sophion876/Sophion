# PRD — [Sophion OS]

## Problema

La mayoría de sistemas de productividad tratan las tareas como items aislados: una lista de pendientes sin conexión a nada más profundo. Los sistemas más completos (como los templates de Notion tipo "Life OS") sí conectan identidad con acción, pero tienen tres fallas prácticas:

1. **Viven en herramientas genéricas** (Notion, spreadsheets) que no fueron diseñadas para esto — requieren configuración manual pesada antes de poder usarse, y no dan feedback activo, solo estructura pasiva que hay que mantener a mano.
2. **No viven en el bolsillo.** Revisar tu "sistema de vida" requiere abrir la laptop y navegar una base de datos de Notion — fricción suficiente para que la mayoría lo abandone después de la primera semana de emoción inicial.
3. **Miden actividad, no identidad.** Marcar 10 tareas completadas no te dice si te estás convirtiendo en la persona que quieres ser. Falta el puente entre "qué hice hoy" y "quién estoy siendo".

Sophion existe para cerrar ese puente: cada meta y hábito está anclado a una identidad específica que la persona está construyendo activamente, y vive como app nativa de uso diario, no como un documento que hay que mantener.

## Usuario objetivo

**Perfil primario:** personas en desarrollo personal intencional y activo — founders, creativos independientes, profesionales en transición de carrera — que ya intentaron sistemas tipo Notion/Life OS Dashboard (o algo similar hecho a mano) y sintieron la fricción de mantenerlo, pero no quieren volver a un to-do list genérico sin propósito.

**Contexto de uso:** revisiones rápidas varias veces al día (captura de tareas, marcar hábitos) desde el celular; sesiones más largas y reflexivas 1-2 veces por semana (journal, revisión de metas) posiblemente desde cualquier dispositivo.

**Lo que NO es el usuario objetivo (por ahora):** equipos o uso colaborativo — Sophion es de uso individual en el MVP; alguien buscando solo un habit tracker simple sin el componente de identidad — hay herramientas más ligeras para eso y no es el diferenciador de Sophion.

## MVP — Features core (máximo 5)

### 1. Identity & Vision
Definir y mantener "identidades" activas (quién quieres ser) vinculadas a un Life Bucket (área de vida).

**Criterios de aceptación:**
- El usuario puede crear una identidad con: título, bucket asociado, core shift (la declaración central), traits, skills, beliefs, habits deseados, limiting beliefs y bad habits a eliminar.
- Cada identidad tiene un estado visible (ej. Activa/En desarrollo) y se puede editar o archivar.
- El progreso de una identidad se calcula automáticamente como el promedio del progreso de sus metas vinculadas — no es un número que el usuario declara a mano.
- Vista de Vision general (radar/resumen) muestra las identidades activas y su bucket asociado de un vistazo, sin necesidad de entrar a cada una.

### 2. Goals
Metas concretas, vinculadas obligatoriamente a una identidad y a un bucket.

**Criterios de aceptación:**
- No se puede crear una meta sin asignarle una identidad — esto es intencional, fuerza la conexión identidad→acción.
- El progreso de una meta se calcula automáticamente según el % de tareas vinculadas completadas (no editable manualmente).
- Las metas se pueden filtrar/agrupar por bucket.
- Eliminar una meta pide confirmación explícita.

### 3. Tasks
Captura rápida con triage tipo GTD.

**Criterios de aceptación:**
- Captura de una tarea nueva toma máximo 2 toques desde cualquier pantalla del dashboard principal.
- Toda tarea nueva entra a un estado "Inbox" hasta que se procese.
- Procesar una tarea = decidir en segundos entre: hacer ahora, vincular a una meta, delegar, archivar como referencia, o posponer (someday).
- Una tarea puede vincularse a una meta y heredar automáticamente su bucket.
- Marcar una tarea como completada se refleja visualmente al instante (actualización optimista), con sincronización en segundo plano.

### 4. Habits
Tracking diario simple, vinculado opcionalmente a una identidad.

**Criterios de aceptación:**
- Crear un hábito toma menos de 30 segundos (nombre + icono, nada más obligatorio para el MVP).
- Marcar un hábito como hecho hoy es 1 toque, sin confirmación adicional.
- El sistema registra streaks (rachas) pero nunca penaliza visualmente una racha rota con lenguaje o iconografía negativa.
- Vista de hábitos del día visible directo en el dashboard principal, sin navegar a otra pantalla.

### 5. Journal básico + Finance básico
Journal: captura diaria/semanal con métricas simples. Finance: tracking simple de cuentas y transacciones.

**Criterios de aceptación (Journal):**
- Solo niveles daily y weekly en el MVP (monthly/quarterly/yearly quedan fuera).
- Captura de texto libre + dos métricas simples (productividad y energía, escala 0-100).
- No requiere completarse para poder usar el resto de la app — es opcional, nunca bloqueante.

**Criterios de aceptación (Finance):**
- Cuentas simples (nombre + balance), transacciones (ingreso/gasto con categoría), sin reportes elaborados ni Profit First.
- Los montos se pueden ocultar con un toggle de privacidad rápido (principio de UX ya definido en design-system.md).
- El balance de cada cuenta se actualiza automáticamente al registrar una transacción.

## Explícitamente fuera de alcance (por ahora)

- Comunidad
- IA coach / reportes de IA en cascada (diario→semanal→mensual→trimestral→anual)
- Journal de niveles monthly/quarterly/yearly
- Finance OS completo (Profit First, subscription autopilot avanzado, buckets de inversión)
- Fitness OS completo (nutrición, ejercicios, sleep) conectar apple watch y dispositivos
- Second Brain / knowledge library (libros, podcasts, artículos)
- Gamification / Skill Tree
- Notas/Neural Sync como feature separada (evaluar si se fusiona con Journal o se pospone)
- Projects como entidad separada de Goals (evaluar en v1.1 si Tasks+Goals no bastan en la práctica)
- Multi-usuario / colaboración
- Insigths de IA como feature separada (evaluar si se fusiona con Journal o se pospone) 

## Criterio de éxito

**Métrica primaria:** el usuario (tú, inicialmente, luego un grupo cerrado de 5-10 personas) abre la app y realiza al menos una acción (marcar hábito, capturar tarea, o revisar metas) en **20 de 30 días consecutivos** tras el lanzamiento del MVP — esto mide retención real de uso diario, no solo instalación.

**Métricas secundarias (cualitativas, revisadas en las revisiones semanales de `decisions-log.md`):**
- Ninguna meta activa se queda sin tareas vinculadas por más de 7 días (señal de que el puente identidad→acción está funcionando, no solo de que existe el campo).
- El inbox de tareas sin procesar no acumula más de 10 items sin tocar — señal de que el triage es lo suficientemente rápido como para no evitarlo.
- Cero pérdida de datos por fallos de sincronización reportados (validación de que las actualizaciones optimistas + revert en caso de error funcionan como se diseñó).

**Lo que NO cuenta como éxito del MVP:** número de features construidas, o que "se vea bien" — el criterio es uso sostenido real.

## Roadmap post-MVP (opcional, solo lista, sin detalle)

- IA coach (weekly report primero, no los 5 niveles de golpe)
- Comunidad
- Finance OS completo (Profit First)
- Second Brain
- Journal completo (5 niveles)
- Notificaciones push inteligentes
- Multi-usuario / colaboración
- Insigths de IA como feature separada (evaluar si se fusiona con Journal o se pospone) 
- Fitness OS completo (nutrición, ejercicios, sleep) conectar apple watch y dispositivos
- Second Brain / knowledge library (libros, podcasts, artículos)
- Gamification / Skill Tree
- Notas/Neural Sync como feature separada (evaluar si se fusiona con Journal o se pospone)
- Projects como entidad separada de Goals (evaluar en v1.1 si Tasks+Goals no bastan en la práctica)
- Multi-usuario / colaboración
- Insigths de IA como feature separada (evaluar si se fusiona con Journal o se pospone) 
