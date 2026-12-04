import { createAppStyles } from "@/assets/styles/app.styles";
import useTheme from "@/hooks/useTheme";
import { Text, View } from "react-native";

interface StatusBannerProps {
  message: string;
  tone?: "error" | "success";
}

/**
 * Compact inline banner for form-level validation or server status feedback.
 */
export default function StatusBanner({
  message,
  tone = "error",
}: StatusBannerProps) {
  const { colors } = useTheme();
  const appStyles = createAppStyles(colors);

  const isError = tone === "error";
  const borderColor = isError ? colors.danger : colors.success;
  const backgroundColor = isError ? colors.bannerErrorBg : colors.bannerSuccessBg;

  return (
    <View style={[appStyles.banner, { backgroundColor, borderColor }]}>
      <Text style={[appStyles.bannerMessage, { color: borderColor }]}>{message}</Text>
    </View>
  );
}
