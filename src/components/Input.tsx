import { createInputStyles } from "@/assets/styles/input.styles";
import useTheme from "@/hooks/useTheme";
import Ionicons from '@react-native-vector-icons/ionicons';
import { useState, type ComponentRef, type ReactNode, type Ref } from "react";
import {
  Pressable,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle
} from "react-native";

export interface InputProps extends Omit<TextInputProps, "style"> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  isPassword?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputWrapperStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  ref?: Ref<ComponentRef<typeof TextInput>>;
}

/**
 * Reusable pill-style text input with theme-aware focus/error states,
 * optional leading/trailing icons, and built-in password visibility toggle.
 */
export default function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  isPassword = false,
  containerStyle,
  inputWrapperStyle,
  inputStyle,
  secureTextEntry,
  onFocus,
  onBlur,
  ref,
  ...textInputProps
}: InputProps) {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const inputStyles = createInputStyles(colors);

  const borderColor = error
    ? colors.danger
    : isFocused
      ? colors.primary
      : colors.border;

  return (
    <View style={[inputStyles.container, containerStyle]}>
      {label && (
        <Text style={inputStyles.label}>{label}</Text>
      )}

      <View
        style={[
          inputStyles.inputWrapper,
          {
            borderColor,
          },
          inputWrapperStyle,
        ]}
      >
        {leftIcon && <View style={inputStyles.leftIcon}>{leftIcon}</View>}

        <TextInput
          ref={ref}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={isPassword ? !isPasswordVisible : secureTextEntry}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={[inputStyles.input, inputStyle]}
          {...textInputProps}
        />

        {isPassword ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible ? "Hide password" : "Show password"
            }
            hitSlop={10}
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            style={inputStyles.eyeButton}
          >
            <Ionicons
              name={isPasswordVisible ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={colors.textMuted}
            />
          </Pressable>
        ) : rightIcon ? (
          <View style={inputStyles.rightIcon}>{rightIcon}</View>
        ) : null}
      </View>

      {error && (
        <Text style={inputStyles.errorText}>
          {error}
        </Text>
      )}

    </View>
  );
}