import useTheme from "@/hooks/useTheme";
import { type ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "light"
  | "outline"
  | "ghost";

export interface ButtonProps extends Omit<PressableProps, "style" | "children"> {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

/**
 * Reusable pill button supporting gradient primary, dark secondary,
 * light social auth, outline, and ghost variants.
 */
export default function Button({
  title,
  variant = "primary",
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  ...pressableProps
}: ButtonProps) {
  const { colors, isDarkMode } = useTheme();
  const isDisabled = disabled || loading;

  const variantContainerStyle: ViewStyle = (() => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor: colors.primary,
          backgroundImage: `linear-gradient(90deg, ${colors.gradients.primary[0]} 0%, ${colors.gradients.primary[1]} 50%, ${colors.gradients.primary[2]} 100%)`,
          shadowColor: colors.gradients.primary[1],
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.35,
          shadowRadius: 12,
          elevation: 6,
        };
      case "secondary":
        return {
          backgroundColor: isDarkMode ? "#171E45" : colors.surface,
          borderWidth: 1,
          borderColor: isDarkMode ? "#283264" : colors.border,
        };
      case "light":
        return {
          backgroundColor: "#FFFFFF",
          borderWidth: isDarkMode ? 0 : 1,
          borderColor: colors.border,
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: isDarkMode ? 0.25 : 0.08,
          shadowRadius: 8,
          elevation: 3,
        };
      case "outline":
        return {
          backgroundColor: "transparent",
          borderWidth: 1,
          borderColor: colors.border,
        };
      case "ghost":
        return {
          backgroundColor: "transparent",
          height: "auto",
          paddingHorizontal: 8,
        };
    }
  })();

  const variantTextColor = (() => {
    switch (variant) {
      case "primary":
        return "#FFFFFF";
      case "light":
        return "#111827";
      case "secondary":
      case "outline":
        return colors.text;
      case "ghost":
        return colors.primary;
    }
  })();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        variantContainerStyle,
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
      {...pressableProps}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variantTextColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon ? <View style={styles.iconSlot}>{leftIcon}</View> : null}
          <Text
            style={[
              styles.label,
              variant === "ghost" && styles.ghostLabel,
              { color: variantTextColor },
              textStyle,
            ]}
          >
            {title}
          </Text>
          {rightIcon ? <View style={styles.iconSlot}>{rightIcon}</View> : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 54,
    borderRadius: 27,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  iconSlot: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  ghostLabel: {
    fontSize: 14,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.55,
  },
});
