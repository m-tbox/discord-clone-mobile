// styles for the main app layout 

import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createAppStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        safeAreaContainer: {
            flex: 1,
            backgroundColor: colors.bg,
        },
        contentContainer: {
            backgroundColor: colors.bg,
            backgroundImage: `linear-gradient(180deg, ${colors.gradients.background[0]} 0%, ${colors.gradients.background[1]} 100%)`,
        },
        banner: {
            borderWidth: 1,
            borderRadius: 14,
            paddingHorizontal: 14,
            paddingVertical: 10,
            marginBottom: 12,
        },
        bannerMessage: {
            fontSize: 13,
            textAlign: "center",
            fontWeight: "500",
        },
    });


    return styles;
}

