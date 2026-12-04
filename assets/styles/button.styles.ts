import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createButtonStyles = (colors: ColorScheme) => {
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
        primary: {
            backgroundColor: colors.primary,
            backgroundImage: `linear-gradient(90deg, ${colors.gradients.primary[0]} 0%, ${colors.gradients.primary[1]} 50%, ${colors.gradients.primary[2]} 100%)`,
            shadowColor: colors.gradients.primary[1],
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.35,
            shadowRadius: 12,
            elevation: 6,
        },
        secondary: {
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
        },
        light: {
            backgroundColor: "#FFFFFF",
            borderWidth: 1,
            borderColor: colors.border,
            shadowColor: colors.shadow,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 8,
            elevation: 3,
        },
        outline: {
            backgroundColor: "transparent",
            borderWidth: 1,
            borderColor: colors.border,
        },
        ghost: {
            backgroundColor: "transparent",
            height: "auto",
            paddingHorizontal: 8,
        }
    });

    return styles;
}
