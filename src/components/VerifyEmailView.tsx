import { createAuthStyles } from "@/assets/styles/auth.styles";
import Button from "@/components/Button";
import Input from "@/components/Input";
import StatusBanner from "@/components/StatusBanner";
import { APP_STRINGS } from "@/constants/strings";
import useTheme from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View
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
  const authStyles = createAuthStyles(colors);

  return (
    <View
      style={authStyles.screen}>
      <KeyboardAvoidingView
        style={authStyles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={authStyles.verfiyCodeScrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={authStyles.badgeOuter}>
            <View
              style={authStyles.badgeInner}>
              <Ionicons name={"shield-checkmark-outline"}
                size={34}
                color={accentColor}
              />
            </View>
          </View>

          <Text style={authStyles.brand}> {APP_STRINGS.appName} </Text>

          <Text style={authStyles.title}>
            Verify your{" "}
            <Text style={authStyles.accentText}>email</Text>
          </Text>

          <Text style={authStyles.subtitle}>
            We sent a 6-digit verification code to{"\n"}
            <Text style={authStyles.verifyEmailHighlight}>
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

          <View style={authStyles.form}>
            <Input
              value={code}
              onChangeText={(text) => onChangeCode(text.replace(/[^0-9]/g, ""))}
              placeholder="Enter 6-digit code"
              keyboardType="number-pad"
              maxLength={6}
              textContentType="oneTimeCode"
              autoComplete="one-time-code"
              onSubmitEditing={onVerify}
              error={codeError}
              leftIcon={
                <Ionicons name={"key-outline"}
                  size={18}
                  color={iconColor}
                />
              }
            />

            <Button
              title="Verify & Continue"
              variant="primary"
              loading={isSubmitting}
              onPress={onVerify}
              style={authStyles.verifyButton}
            />
          </View>

          <View style={authStyles.resendCodeRow}>
            <Text style={authStyles.resendCodePrompt}>
              Didn&apos;t receive the code?{" "}
            </Text>
            <Pressable
              disabled={resendCooldown > 0 || isSubmitting}
              onPress={onResend}
              hitSlop={8}
            >
              <Text
                style={[
                  authStyles.resendCodeLink,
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
              <Ionicons name={"arrow-back"}
                size={16}
                color={colors.primary}
              />

            }
            style={authStyles.backButton}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}