import { LabeledTextArea } from '@/components/LabeledTextArea';
import { colors } from '@/theme/tokens';

import type { IdentityFormValues } from './IdentityForm';

interface IdentityTraitFieldsProps {
  values: IdentityFormValues;
  set: <K extends keyof IdentityFormValues>(key: K, value: IdentityFormValues[K]) => void;
}

/**
 * Los 7 campos de texto libre del formulario (core shift, traits, skills,
 * beliefs, habits, limiting beliefs, bad habits) — separado de IdentityForm
 * para mantenerlo dentro del límite de ~150 líneas.
 */
export function IdentityTraitFields({ values, set }: IdentityTraitFieldsProps) {
  return (
    <>
      <LabeledTextArea
        label="Core shift (la declaración central)"
        value={values.core_shift}
        onChangeText={(t) => set('core_shift', t)}
        minHeight={80}
        icon="compass"
        placeholder="La frase que resume el cambio de identidad"
        focusHint="Una declaración corta y personal — no una meta, sino quién decides ser."
        example="No estoy aquí para pasar el examen; estoy aquí para dominar la materia."
        accentColor={colors.accent.identity}
      />
      <LabeledTextArea
        label="Traits"
        value={values.traits}
        onChangeText={(t) => set('traits', t)}
        icon="user"
        placeholder="Cualidades que definen a esta identidad"
        focusHint="Rasgos de carácter, no acciones — cómo eres, no qué haces."
        example="Disciplinado, paciente, resiliente ante la incomodidad."
        accentColor={colors.accent.identity}
      />
      <LabeledTextArea
        label="Skills"
        value={values.skills}
        onChangeText={(t) => set('skills', t)}
        icon="zap"
        placeholder="Habilidades que esta identidad domina o está construyendo"
        focusHint="Capacidades concretas y entrenables — lo que sabes hacer."
        example="Programación en Python, hablar en público, análisis financiero."
        accentColor={colors.accent.identity}
      />
      <LabeledTextArea
        label="Beliefs"
        value={values.beliefs}
        onChangeText={(t) => set('beliefs', t)}
        icon="book-open"
        placeholder="Ideas que sostienen esta forma de ser"
        focusHint="Convicciones profundas que guían tus decisiones."
        example="Ownership intelectual: si algo me afecta, puedo entenderlo y cambiarlo."
        accentColor={colors.accent.identity}
      />
      <LabeledTextArea
        label="Habits deseados"
        value={values.habits}
        onChangeText={(t) => set('habits', t)}
        icon="repeat"
        placeholder="Rutinas que quieres construir"
        focusHint="Comportamientos repetibles, no logros — lo que haces todos los días."
        example="Entrenar 5 veces por semana, leer 20 minutos antes de dormir."
        accentColor={colors.accent.identity}
      />
      <LabeledTextArea
        label="Limiting beliefs"
        value={values.limiting_beliefs}
        onChangeText={(t) => set('limiting_beliefs', t)}
        icon="lock"
        placeholder="Ideas que te frenan y quieres soltar"
        focusHint="Creencias que sabes falsas o que ya no te sirven."
        example="No tengo tiempo para esto / ya es demasiado tarde para empezar."
        accentColor={colors.accent.identity}
      />
      <LabeledTextArea
        label="Bad habits a eliminar"
        value={values.bad_habits}
        onChangeText={(t) => set('bad_habits', t)}
        icon="slash"
        placeholder="Comportamientos que quieres eliminar"
        focusHint="Patrones concretos, no juicios generales sobre ti mismo."
        example="Revisar el celular al despertar, posponer tareas importantes."
        accentColor={colors.accent.identity}
      />
    </>
  );
}
