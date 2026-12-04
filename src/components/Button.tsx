import { createButtonStyles } from "@/assets/styles/button.styles";
import useTheme from "@/hooks/useTheme";
import { type ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle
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
  const { colors } = useTheme();
  const isDisabled = disabled || loading;
  const buttonStyles = createButtonStyles(colors);


  const variantContainerStyle: ViewStyle = (() => {
    switch (variant) {
      case "primary":
        return buttonStyles.primary;
      case "secondary":
        return buttonStyles.secondary;
      case "light":
        return buttonStyles.light;
      case "outline":
        return buttonStyles.outline;
      case "ghost":
        return buttonStyles.ghost;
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
        buttonStyles.base,
        variantContainerStyle,
        isDisabled && buttonStyles.disabled,
        pressed && !isDisabled && buttonStyles.pressed,
        style,
      ]}
      {...pressableProps}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variantTextColor} />
      ) : (
        <View style={buttonStyles.content}>
          {leftIcon ? <View style={buttonStyles.iconSlot}>{leftIcon}</View> : null}
          <Text
            style={[
              buttonStyles.label,
              variant === "ghost" && buttonStyles.ghostLabel,
              { color: variantTextColor },
              textStyle,
            ]}
          >
            {title}
          </Text>
          {rightIcon ? <View style={buttonStyles.iconSlot}>{rightIcon}</View> : null}
        </View>
      )}
    </Pressable>
  );
}
