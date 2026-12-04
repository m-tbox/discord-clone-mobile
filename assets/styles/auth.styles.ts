import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createAuthStyles = (colors: ColorScheme) => {

    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },
        flex: {
            flex: 1,
        },
        scrollContent: {
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingTop: 20,
            paddingBottom: 28,
            justifyContent: "center",
        },
        header: {
            alignItems: "center",
            marginBottom: 22,
        },
        logoContainer: {
            width: 72,
            height: 72,
            borderRadius: 22,
            overflow: "hidden",
            marginBottom: 12,
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.35,
            shadowRadius: 16,
            elevation: 8,
        },
        logo: {
            width: "100%",
            height: "100%",
        },
        brand: {
            fontSize: 20,
            fontWeight: "800",
            letterSpacing: 3.5,
            marginBottom: 14,
            color: colors.text,
            textAlign: 'center'
        },
        title: {
            fontSize: 28,
            fontWeight: "800",
            letterSpacing: -0.3,
            textAlign: "center",
            marginBottom: 8,
            color: colors.text
        },
        subtitle: {
            fontSize: 14,
            lineHeight: 20,
            textAlign: "center",
            marginBottom: 16,
            color: colors.textMuted
        },
        signInRow: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
        },
        signInPrompt: {
            fontSize: 13.5,
            color: colors.textMuted
        },
        signInLink: {
            fontSize: 13.5,
            fontWeight: "600",
            color: colors.accentColor
        },
        dividerRow: {
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            marginVertical: 16,
        },
        dividerLine: {
            flex: 1,
            height: StyleSheet.hairlineWidth,
            backgroundColor: colors.dividerLineColor
        },
        dividerText: {
            fontSize: 13,
            fontWeight: "500",
            color: colors.textMuted
        },
        emailOptionButton: {
            marginBottom: 16,
        },
        form: {
            gap: 12,
        },
        submitButton: {
            marginTop: 4,
        },
        legalText: {
            fontSize: 12,
            lineHeight: 18,
            textAlign: "center",
            marginTop: 18,
        },
        legalLink: {
            fontWeight: "600",
            color: colors.accentColor
        },
        accentText: {
            color: colors.accentColor,
            backgroundImage: `linear-gradient(180deg, ${colors.gradients.primary[0]} 0%, ${colors.gradients.primary[1]} 100%)`,
        },
        screen: {
            flex: 1,
        },
        verfiyCodeScrollContent: {
            flexGrow: 1,
            justifyContent: "center",
            paddingHorizontal: 24,
            paddingVertical: 32,
        },
        badgeOuter: {
            alignItems: "center",
            marginBottom: 14,
        },
        badgeInner: {
            width: 72,
            height: 72,
            borderRadius: 24,
            borderWidth: 1,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.surface,
            borderColor: colors.border,
        },
        verifyEmailHighlight: {
            fontWeight: "600",
            color: colors.text
        },
        verifyButton: {
            marginTop: 4,
        },
        resendCodeRow: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 22,
        },
        resendCodePrompt: {
            fontSize: 14,
            color: colors.textMuted 
        },
        resendCodeLink: {
            fontSize: 14,
            fontWeight: "600",
        },
        backButton: {
            marginTop: 14,
            alignSelf: "center",
        },
    });

    return styles;
}