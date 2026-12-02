// styles for the main app layout 

import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createAppStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        safeAreaContainer: {
            flex: 1,
            backgroundColor: colors.surface,
        },
        contentContainer: {
            backgroundColor: colors.surface,
        }
    });


    return styles;
}

