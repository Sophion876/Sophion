import { Platform, View } from 'react-native';

interface GoalGlowProps {
  color: string;
  borderRadius: number;
  children: React.ReactNode;
}

/**
 * Halo sutil para el acento cyan de Goals. En iOS usa `shadowColor` real
 * (colored shadow, buen resultado). RN en Android no soporta sombras de
 * color vía `elevation` (solo gris), así que ahí se simula con una capa
 * translúcida detrás, ligeramente más grande — un halo plano, no un blur
 * real, pero evita instalar una dependencia nueva solo para esto.
 */
export function GoalGlow({ color, borderRadius, children }: GoalGlowProps) {
  return (
    <View>
      {Platform.OS === 'android' && (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: -4,
            left: -4,
            right: -4,
            bottom: -4,
            borderRadius: borderRadius + 4,
            backgroundColor: color,
            opacity: 0.16,
          }}
        />
      )}
      <View
        style={{
          borderRadius,
          shadowColor: color,
          shadowOpacity: Platform.OS === 'ios' ? 0.45 : 0,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 0 },
        }}
      >
        {children}
      </View>
    </View>
  );
}
