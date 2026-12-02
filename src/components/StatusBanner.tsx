import useTheme from "@/hooks/useTheme";
import { StyleSheet, Text, View } from "react-native";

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
  const { colors, isDarkMode } = useTheme();

  const isError = tone === "error";
  const borderColor = isError ? colors.danger : colors.success;
  const backgroundColor = isError
    ? isDarkMode
      ? "rgba(255, 120, 150, 0.14)"
      : "rgba(217, 68, 104, 0.1)"
    : isDarkMode
      ? "rgba(69, 214, 174, 0.14)"
      : "rgba(15, 159, 120, 0.1)";

  return (
    <View style={[styles.banner, { backgroundColor, borderColor }]}>
      <Text style={[styles.text, { color: borderColor }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
  },
  text: {
    fontSize: 13,
    textAlign: "center",
    fontWeight: "500",
  },
});
