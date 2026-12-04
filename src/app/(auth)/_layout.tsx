import { createAppStyles } from "@/assets/styles/app.styles";
import useTheme from "@/hooks/useTheme";
import { Stack } from "expo-router";

export default function AuthLayout() {
    const { colors } = useTheme();
    const appStyles = createAppStyles(colors);

    return (
        <Stack screenOptions={{
            headerShown: false,
            contentStyle: appStyles.contentContainer,
        }}>
            <Stack.Screen name="signup" />
            <Stack.Screen name="signin" />
        </Stack>
    );
}