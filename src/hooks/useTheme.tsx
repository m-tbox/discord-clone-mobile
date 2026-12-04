import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export interface ColorScheme {
    bg: string;
    surface: string;
    text: string;
    textMuted: string;
    border: string;
    primary: string;
    success: string;
    warning: string;
    danger: string;
    shadow: string;
    accentColor: string;
    dividerLineColor: string;
    bannerErrorBg: string;
    bannerSuccessBg: string;
    cardBackground: string;
    gradients: {
        background: [string, string];
        surface: [string, string];
        primary: [string, string, string];
        success: [string, string];
        warning: [string, string];
        danger: [string, string];
        muted: [string, string];
        empty: [string, string];
    };
    backgrounds: {
        input: string;
        editInput: string;
    };
    statusBarStyle: "light-content" | "dark-content";
}

const lightColors: ColorScheme = {
    bg: "#F7F5FF",
    surface: "#FFFFFF",
    text: "#201A3A",
    textMuted: "#716B8A",
    border: "#E6E0F2",
    primary: "#5638F5",
    success: "#0F9F78",
    warning: "#D88716",
    danger: "#D94468",
    shadow: "#21105A",
    accentColor: "#5638F5",
    dividerLineColor: "#E6E0F2",
    bannerErrorBg: "rgba(217, 68, 104, 0.1)",
    bannerSuccessBg: "rgba(15, 159, 120, 0.1)",
    cardBackground: "#eae6fa",
    gradients: {
        background: ["#F7F5FF", "#EEE9FF"],
        surface: ["#FFFFFF", "#F7F3FF"],
        primary: ["#174BFF", "#8538F5", "#E84DDB"],
        success: ["#18B88B", "#0F8F70"],
        warning: ["#F2A93B", "#D88716"],
        danger: ["#F05C7C", "#D94468"],
        muted: ["#AAA3BE", "#817A99"],
        empty: ["#F0EDF7", "#E5E0F0"],
    },
    backgrounds: {
        input: "#FFFFFF",
        editInput: "#FFFFFF",
    },
    statusBarStyle: "dark-content" as const,
};

const darkColors: ColorScheme = {
    bg: "#100B25",
    surface: "#1B1438",
    text: "#F6F2FF",
    textMuted: "#B4AACF",
    border: "#35295B",
    primary: "#9A7BFF",
    success: "#45D6AE",
    warning: "#FFC45C",
    danger: "#FF7896",
    shadow: "#05020D",
    accentColor: "#5B8CFF",
    dividerLineColor: "#232952",
    bannerErrorBg: "rgba(255, 120, 150, 0.14)",
    bannerSuccessBg: "rgba(69, 214, 174, 0.14)",
    cardBackground: "#392c6b",
    gradients: {
        background: ["#100B25", "#1A1040"],
        surface: ["#1B1438", "#271B4D"],
        primary: ["#174BFF", "#8538F5", "#E84DDB"],
        success: ["#29C99B", "#118E72"],
        warning: ["#FFC45C", "#E79224"],
        danger: ["#FF7896", "#D94468"],
        muted: ["#443A61", "#5B5077"],
        empty: ["#241C3D", "#34294F"],
    },
    backgrounds: {
        input: "#1B1438",
        editInput: "#100B25",
    },
    statusBarStyle: "light-content" as const,
};

interface ThemeContextType {
    isDarkMode: boolean;
    toggleDarkMode: () => void;
    colors: ColorScheme;
}

const ThemeContext = createContext<undefined | ThemeContextType>(undefined)

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        // get the user's choice
        AsyncStorage.getItem("darkMode").then((value) => {
            if (value) setIsDarkMode(JSON.parse(value));
        });
    }, []);

    const toggleDarkMode = async () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        await AsyncStorage.setItem("darkMode", JSON.stringify(newMode));
    };

    const colors = isDarkMode ? darkColors : lightColors;

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, colors }}>
            {children}
        </ThemeContext.Provider>
    );
};

const useTheme = () => {
    const context = useContext(ThemeContext)

    if (context === undefined)
        throw new Error("useTheme must be used within a ThemeProvider");

    return context;
}
export default useTheme