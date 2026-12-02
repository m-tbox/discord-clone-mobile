import { StyleSheet, View } from "react-native";

interface GoogleIconProps {
  size?: number;
}

/**
 * Pure React Native 4-color Google "G" mark (no external SVG runtime required).
 */
export default function GoogleIcon({ size = 20 }: GoogleIconProps) {
  const borderWidth = Math.max(3, Math.round(size * 0.18));

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth,
          },
        ]}
      />
      {/* Cutout opening on the upper-right of the G */}
      <View
        style={[
          styles.cutout,
          {
            top: Math.round(size * 0.14),
            right: 0,
            width: Math.round(size * 0.45),
            height: Math.round(size * 0.34),
          },
        ]}
      />
      {/* Blue horizontal bar of the G */}
      <View
        style={[
          styles.bar,
          {
            top: Math.round((size - borderWidth) / 2),
            right: 0,
            width: Math.round(size * 0.5),
            height: borderWidth,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
  },
  ring: {
    borderTopColor: "#EA4335",
    borderLeftColor: "#FBBC05",
    borderBottomColor: "#34A853",
    borderRightColor: "#4285F4",
  },
  cutout: {
    position: "absolute",
    backgroundColor: "#FFFFFF",
  },
  bar: {
    position: "absolute",
    backgroundColor: "#4285F4",
    borderBottomRightRadius: 2,
  },
});
