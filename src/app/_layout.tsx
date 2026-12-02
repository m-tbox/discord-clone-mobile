import { createAppStyles } from "@/assets/styles/app.styles";
import SafeScreen from "@/components/SafeScreen";
import useTheme, { ThemeProvider } from "@/hooks/useTheme";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

const isLoggedIn = false;

export default function RootLayout() {

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <SafeScreen>
          <AppNavigator />
        </SafeScreen>
      </SafeAreaProvider>
    </ThemeProvider>
  )
}


function AppNavigator() {
  const { colors } = useTheme();
  const appStyles = createAppStyles(colors);

  return (
    <Stack
      screenOptions={{
        contentStyle: appStyles.contentContainer,
      }}
    >
      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  );
}