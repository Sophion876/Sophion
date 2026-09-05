import { Feather } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { Dimensions, Modal, Pressable, useColorScheme, View } from 'react-native';

import { colors, radii, spacing } from '@/theme/tokens';

type FeatherIconName = React.ComponentProps<typeof Feather>['name'];

export interface OverflowAction {
  label: string;
  onPress: () => void;
  destructive?: boolean;
  /** Ícono a mostrar — si no se especifica, usa 'trash-2' para acciones
   *  destructivas y 'archive' para el resto. */
  icon?: FeatherIconName;
}

interface CardOverflowMenuProps {
  actions: OverflowAction[];
}

interface Anchor {
  x: number;
  y: number;
  width: number;
  height: number;
}

const ICON_SIZE = 18;
const BUTTON_SIZE = 36;
const SCREEN_MARGIN = spacing.md;

function computePopoverPosition(anchor: Anchor, popoverWidth: number, popoverHeight: number) {
  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

  const fitsAbove = anchor.y - spacing.xs - popoverHeight >= SCREEN_MARGIN;
  const top = fitsAbove
    ? anchor.y - spacing.xs - popoverHeight
    : Math.min(anchor.y + anchor.height + spacing.xs, screenHeight - popoverHeight - SCREEN_MARGIN);

  const preferredLeft = anchor.x + anchor.width - popoverWidth;
  const left = Math.min(
    Math.max(preferredLeft, SCREEN_MARGIN),
    screenWidth - popoverWidth - SCREEN_MARGIN
  );

  return { top, left };
}

/**
 * Botón de overflow genérico para cards — abre un popover compacto, solo
 * íconos, anclado junto al botón que lo disparó. No conoce ninguna feature:
 * Identity y Goals lo reusan cada uno con sus propias acciones.
 */
export function CardOverflowMenu({ actions }: CardOverflowMenuProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const [visible, setVisible] = useState(false);
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const triggerRef = useRef<View>(null);

  if (actions.length === 0) return null;

  const openMenu = () => {
    triggerRef.current?.measureInWindow((x, y, width, height) => {
      setAnchor({ x, y, width, height });
      setVisible(true);
    });
  };

  const popoverWidth = actions.length * BUTTON_SIZE + spacing.xs * (actions.length - 1) + spacing.xs * 2;
  const popoverHeight = BUTTON_SIZE + spacing.xs * 2;
  const position = anchor ? computePopoverPosition(anchor, popoverWidth, popoverHeight) : null;

  return (
    <>
      <View ref={triggerRef} collapsable={false}>
        <Pressable
          onPress={openMenu}
          hitSlop={12}
          style={{ minWidth: 32, minHeight: 32, alignItems: 'center', justifyContent: 'center' }}
        >
          <Feather name="more-horizontal" size={20} color={palette.textTertiary} />
        </Pressable>
      </View>

      <Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
        <Pressable style={{ flex: 1 }} onPress={() => setVisible(false)}>
          {position && (
            <View
              style={{
                position: 'absolute',
                top: position.top,
                left: position.left,
                width: popoverWidth,
                height: popoverHeight,
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.xs,
                paddingHorizontal: spacing.xs,
                backgroundColor: palette.surface,
                borderColor: palette.border,
                borderWidth: 1,
                borderRadius: radii.input,
                shadowColor: '#000',
                shadowOpacity: 0.2,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 4 },
                elevation: 6,
              }}
            >
              {actions.map((action) => (
                <Pressable
                  key={action.label}
                  onPress={() => {
                    setVisible(false);
                    action.onPress();
                  }}
                  hitSlop={4}
                  style={{
                    width: BUTTON_SIZE,
                    height: BUTTON_SIZE,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Feather
                    name={action.icon ?? (action.destructive ? 'trash-2' : 'archive')}
                    size={ICON_SIZE}
                    color={action.destructive ? colors.accent.destructive : palette.textSecondary}
                  />
                </Pressable>
              ))}
            </View>
          )}
        </Pressable>
      </Modal>
    </>
  );
}
