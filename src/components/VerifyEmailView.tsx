import Button from "@/components/Button";
import Input from "@/components/Input";
import StatusBanner from "@/components/StatusBanner";
import useTheme from "@/hooks/useTheme";
import { SymbolView } from "expo-symbols";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export interface VerifyEmailViewProps {
  email: string;
  code: string;
  codeError?: string;
  serverError?: string;
  isSubmitting: boolean;
  resendCooldown: number;
  resendSuccess?: boolean;
  onChangeCode: (value: string) => void;
  onVerify: () => void;
  onResend: () => void;
  onBack: () => void;
}

/**
 * Email OTP verification step shown after initiating Clerk sign-up.
 */
export default function VerifyEmailView({
  email,
  code,
  codeError,
  serverError,
  isSubmitting,
  resendCooldown,
  resendSuccess = false,
  onChangeCode,
  onVerify,
  onResend,
  onBack,
}: VerifyEmailViewProps) {
  const { colors, isDarkMode } = useTheme();
  const accentColor = isDarkMode ? "#5B8CFF" : colors.primary;
  const iconColor = isDarkMode ? "#8E96B8" : colors.textMuted;

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor: colors.bg,
          backgroundImage: `linear-gradient(180deg, ${colors.gradients.background[0]} 0%, ${colors.gradients.background[1]} 100%)`,
        },
      ]}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.badgeOuter}>
            <View
              style={[
                styles.badgeInner,
                {
                  backgroundColor: isDarkMode ? "#171E45" : colors.surface,
                  borderColor: isDarkMode ? "#2E3872" : colors.border,
                },
              ]}
            >
              <SymbolView
                name={{
                  ios: "checkmark.seal",
                  android: "mark_email_read",
                  web: "mark_email_read",
                }}
                size={34}
                tintColor={accentColor}
              />
            </View>
          </View>

          <Text style={[styles.brand, { color: colors.text }]}>CHATTER</Text>

          <Text style={[styles.title, { color: colors.text }]}>
            Verify your{" "}
            <Text style={{ color: accentColor }}>email</Text>
          </Text>

          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            We sent a 6-digit verification code to{"\n"}
            <Text style={[styles.emailHighlight, { color: colors.text }]}>
              {email}
            </Text>
          </Text>

          {serverError ? <StatusBanner message={serverError} tone="error" /> : null}

          {resendSuccess && !serverError ? (
            <StatusBanner
              message="A new verification code has been sent."
              tone="success"
            />
          ) : null}

          <View style={styles.form}>
            <Input
              value={code}
              onChangeText={(text) => onChangeCode(text.replace(/[^0-9]/g, ""))}
              placeholder="Enter 6-digit code"
              keyboardType="number-pad"
              maxLength={6}
              textContentType="oneTimeCode"
              autoComplete="one-time-code"
              returnKeyType="done"
              onSubmitEditing={onVerify}
              error={codeError}
              leftIcon={
                <SymbolView
                  name={{
                    ios: "key",
                    android: "key",
                    web: "key",
                  }}
                  size={18}
                  tintColor={iconColor}
                />
              }
            />

            <Button
              title="Verify & Continue"
              variant="primary"
              loading={isSubmitting}
              onPress={onVerify}
              style={styles.verifyButton}
            />
          </View>

          <View style={styles.resendRow}>
            <Text style={[styles.resendPrompt, { color: colors.textMuted }]}>
              Didn&apos;t receive the code?{" "}
            </Text>
            <Pressable
              disabled={resendCooldown > 0 || isSubmitting}
              onPress={onResend}
              hitSlop={8}
            >
              <Text
                style={[
                  styles.resendLink,
                  {
                    color:
                      resendCooldown > 0 ? colors.textMuted : accentColor,
                  },
                ]}
              >
                {resendCooldown > 0
                  ? `Resend in ${resendCooldown}s`
                  : "Resend code"}
              </Text>
            </Pressable>
          </View>

          <Button
            title="Back to sign up"
            variant="ghost"
            disabled={isSubmitting}
            onPress={onBack}
            leftIcon={
              <SymbolView
                name={{
                  ios: "arrow.left",
                  android: "arrow_back",
                  web: "arrow_back",
                }}
                size={16}
                tintColor={colors.primary}
              />
            }
            style={styles.backButton}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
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
  },
  brand: {
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 3.5,
    textAlign: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    marginBottom: 24,
  },
  emailHighlight: {
    fontWeight: "600",
  },
  form: {
    gap: 14,
  },
  verifyButton: {
    marginTop: 4,
  },
  resendRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 22,
  },
  resendPrompt: {
    fontSize: 14,
  },
  resendLink: {
    fontSize: 14,
    fontWeight: "600",
  },
  backButton: {
    marginTop: 14,
    alignSelf: "center",
  },
});
