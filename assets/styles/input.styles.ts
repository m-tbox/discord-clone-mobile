import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createInputStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        container: {
            width: "100%",
        },
        label: {
            fontSize: 13,
            fontWeight: "600",
            marginBottom: 6,
            marginLeft: 14,
            color: colors.text,
        },
        inputWrapper: {
            height: 54,
            borderRadius: 27,
            borderWidth: 1,
            paddingHorizontal: 18,
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            backgroundColor: colors.backgrounds.input,
        },
        leftIcon: {
            alignItems: "center",
            justifyContent: "center",
        },
        input: {
            flex: 1,
            height: "100%",
            fontSize: 15,
            color: colors.text,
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
            color: colors.danger
        },
    });

    return styles;
}
