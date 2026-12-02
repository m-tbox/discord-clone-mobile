import useTheme from "@/hooks/useTheme";
import { SymbolView } from "expo-symbols";
import { type ComponentRef, type ReactNode, type Ref, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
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
  const { colors, isDarkMode } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const backgroundColor = isDarkMode ? "#131836" : colors.backgrounds.input;
  const idleBorderColor = isDarkMode ? "#252B54" : colors.border;
  const placeholderColor = isDarkMode ? "#7F86AD" : colors.textMuted;

  const borderColor = error
    ? colors.danger
    : isFocused
      ? colors.primary
      : idleBorderColor;

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      ) : null}

      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor,
            borderColor,
          },
          inputWrapperStyle,
        ]}
      >
        {leftIcon ? <View style={styles.leftIcon}>{leftIcon}</View> : null}

        <TextInput
          ref={ref}
          placeholderTextColor={placeholderColor}
          secureTextEntry={isPassword ? !isPasswordVisible : secureTextEntry}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={[styles.input, { color: colors.text }, inputStyle]}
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
            style={styles.eyeButton}
          >
            <SymbolView
              name={{
                ios: isPasswordVisible ? "eye.slash" : "eye",
                android: isPasswordVisible ? "visibility_off" : "visibility",
                web: isPasswordVisible ? "visibility_off" : "visibility",
              }}
              size={20}
              tintColor={placeholderColor}
            />
          </Pressable>
        ) : rightIcon ? (
          <View style={styles.rightIcon}>{rightIcon}</View>
        ) : null}
      </View>

      {error ? (
        <Text style={[styles.errorText, { color: colors.danger }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
    marginLeft: 14,
  },
  inputWrapper: {
    height: 54,
    borderRadius: 27,
    borderWidth: 1,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  leftIcon: {
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    flex: 1,
    height: "100%",
    fontSize: 15,
  },
  rightIcon: {
    alignItems: "center",
    justifyContent: "center",
  },
  eyeButton: {
    padding: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontSize: 12,
    marginTop: 5,
    marginLeft: 16,
  },
});
