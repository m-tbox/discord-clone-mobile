import Button from "@/components/Button";
import GoogleIcon from "@/components/GoogleIcon";
import Input from "@/components/Input";
import StatusBanner from "@/components/StatusBanner";
import VerifyEmailView from "@/components/VerifyEmailView";
import useTheme from "@/hooks/useTheme";
import {
  getClerkErrorMessage,
  parseFullName,
  type SignUpFormErrors,
  validateSignUpForm,
  validateVerificationCode,
} from "@/utils/validation";
import { useSignUp, useSSO } from "@clerk/expo";
import { Image } from "expo-image";
import * as Linking from "expo-linking";
import { Link, useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import * as WebBrowser from "expo-web-browser";
import { type ComponentRef, useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  type TextInput,
  View,
} from "react-native";

WebBrowser.maybeCompleteAuthSession();

const logoDark = require("@/assets/images/logo-dark.jpeg");
const logoLight = require("@/assets/images/logo-light.jpeg");

export default function SignUp() {
  const { colors, isDarkMode } = useTheme();
  const router = useRouter();
  const { isLoaded, signUp, fetchStatus } = useSignUp();
  const { startSSOFlow } = useSSO();

  const fullNameRef = useRef<ComponentRef<typeof TextInput>>(null);
  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [fullName, setFullName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<SignUpFormErrors>({});
  const [serverError, setServerError] = useState<string | undefined>();

  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState<string | undefined>();
  const [resendCooldown, setResendCooldown] = useState(0);
  const [resendSuccess, setResendSuccess] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const accentColor = isDarkMode ? "#5B8CFF" : colors.primary;
  const iconColor = isDarkMode ? "#8E96B8" : colors.textMuted;
  const dividerLineColor = isDarkMode ? "#232952" : colors.border;

  const handleGoogleSignUp = async () => {
    if (isGoogleLoading || isSubmitting) return;
    setServerError(undefined);
    setIsGoogleLoading(true);

    try {
      const redirectUrl = Linking.createURL("/sso-callback");
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
        redirectUrl,
      });

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        router.replace("/");
      }
    } catch (err) {
      setServerError(getClerkErrorMessage(err));
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleContinueWithEmail = () => {
    fullNameRef.current?.focus();
  };

  const handleSignUp = async () => {
    if (!isLoaded || !signUp || isSubmitting || isGoogleLoading) return;

    setServerError(undefined);
    const errors = validateSignUpForm({
      fullName,
      email: emailAddress,
      password,
    });

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const trimmedEmail = emailAddress.trim().toLowerCase();
      const { firstName, lastName } = parseFullName(fullName);

      const { error } = await signUp.password({
        emailAddress: trimmedEmail,
        password,
        firstName,
        ...(lastName ? { lastName } : {}),
      });

      if (error) {
        setServerError(getClerkErrorMessage(error));
        return;
      }

      const { error: sendError } = await signUp.verifications.sendEmailCode();
      if (sendError) {
        setServerError(getClerkErrorMessage(sendError));
        return;
      }

      setCode("");
      setCodeError(undefined);
      setResendSuccess(false);
      setResendCooldown(30);
      setPendingVerification(true);
    } catch (err) {
      setServerError(getClerkErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyCode = async () => {
    if (!isLoaded || !signUp || isSubmitting) return;

    setServerError(undefined);
    setResendSuccess(false);

    const validationError = validateVerificationCode(code);
    if (validationError) {
      setCodeError(validationError);
      return;
    }

    setCodeError(undefined);
    setIsSubmitting(true);

    try {
      const { error } = await signUp.verifications.verifyEmailCode({
        code: code.trim(),
      });

      if (error) {
        setServerError(getClerkErrorMessage(error));
        return;
      }

      if (signUp.status === "complete") {
        await signUp.finalize();
        router.replace("/");
      } else {
        setServerError(
          "Verification could not be completed. Please try again."
        );
      }
    } catch (err) {
      setServerError(getClerkErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendCode = async () => {
    if (!isLoaded || !signUp || resendCooldown > 0 || isSubmitting) return;

    setServerError(undefined);
    setResendSuccess(false);
    setIsSubmitting(true);

    try {
      const { error } = await signUp.verifications.sendEmailCode();
      if (error) {
        setServerError(getClerkErrorMessage(error));
        return;
      }

      setResendCooldown(30);
      setResendSuccess(true);
    } catch (err) {
      setServerError(getClerkErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (pendingVerification) {
    return (
      <VerifyEmailView
        email={emailAddress.trim().toLowerCase()}
        code={code}
        codeError={codeError}
        serverError={serverError}
        isSubmitting={isSubmitting || fetchStatus === "fetching"}
        resendCooldown={resendCooldown}
        resendSuccess={resendSuccess}
        onChangeCode={(value) => {
          setCode(value);
          if (codeError) setCodeError(undefined);
          if (serverError) setServerError(undefined);
        }}
        onVerify={handleVerifyCode}
        onResend={handleResendCode}
        onBack={() => {
          setPendingVerification(false);
          setServerError(undefined);
          setCodeError(undefined);
        }}
      />
    );
  }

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
          <View style={styles.header}>
            <View
              style={[
                styles.logoContainer,
                {
                  shadowColor: colors.gradients.primary[1],
                },
              ]}
            >
              <Image
                source={isDarkMode ? logoDark : logoLight}
                style={styles.logo}
                contentFit="cover"
              />
            </View>

            <Text style={[styles.brand, { color: colors.text }]}>CHATTER</Text>

            <Text style={[styles.title, { color: colors.text }]}>
              Create your{" "}
              <Text style={{ color: accentColor }}>account</Text>
            </Text>

            <Text style={[styles.subtitle, { color: colors.textMuted }]}>
              Join our community and start chatting{"\n"}with amazing people.
            </Text>

            <View style={styles.signInRow}>
              <Text style={[styles.signInPrompt, { color: colors.textMuted }]}>
                Already have an account?{" "}
              </Text>
              <Link href="/(auth)/signin" asChild>
                <Pressable hitSlop={8}>
                  <Text style={[styles.signInLink, { color: accentColor }]}>
                    Sign in
                  </Text>
                </Pressable>
              </Link>
            </View>
          </View>

          <Button
            title="Continue with Google"
            variant="light"
            loading={isGoogleLoading}
            disabled={isSubmitting}
            onPress={handleGoogleSignUp}
            leftIcon={<GoogleIcon size={20} />}
          />

          <View style={styles.dividerRow}>
            <View
              style={[styles.dividerLine, { backgroundColor: dividerLineColor }]}
            />
            <Text style={[styles.dividerText, { color: colors.textMuted }]}>
              or
            </Text>
            <View
              style={[styles.dividerLine, { backgroundColor: dividerLineColor }]}
            />
          </View>

          <Button
            title="Continue with email"
            variant="secondary"
            disabled={isSubmitting || isGoogleLoading}
            onPress={handleContinueWithEmail}
            leftIcon={
              <SymbolView
                name={{
                  ios: "envelope",
                  android: "mail",
                  web: "mail",
                }}
                size={18}
                tintColor={colors.text}
              />
            }
            style={styles.emailOptionButton}
          />

          {serverError ? <StatusBanner message={serverError} tone="error" /> : null}

          <View style={styles.form}>
            <Input
              ref={fullNameRef}
              value={fullName}
              onChangeText={(text) => {
                setFullName(text);
                if (fieldErrors.fullName) {
                  setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                }
                if (serverError) setServerError(undefined);
              }}
              placeholder="Full name"
              autoCapitalize="words"
              textContentType="name"
              autoComplete="name"
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
              error={fieldErrors.fullName}
              leftIcon={
                <SymbolView
                  name={{
                    ios: "person",
                    android: "person",
                    web: "person",
                  }}
                  size={18}
                  tintColor={iconColor}
                />
              }
            />

            <Input
              ref={emailRef}
              value={emailAddress}
              onChangeText={(text) => {
                setEmailAddress(text);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }
                if (serverError) setServerError(undefined);
              }}
              placeholder="Email address"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="emailAddress"
              autoComplete="email"
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              error={fieldErrors.email}
              leftIcon={
                <SymbolView
                  name={{
                    ios: "envelope",
                    android: "mail",
                    web: "mail",
                  }}
                  size={18}
                  tintColor={iconColor}
                />
              }
            />

            <Input
              ref={passwordRef}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }
                if (serverError) setServerError(undefined);
              }}
              placeholder="Password"
              isPassword
              textContentType="newPassword"
              autoComplete="new-password"
              returnKeyType="done"
              onSubmitEditing={handleSignUp}
              error={fieldErrors.password}
              leftIcon={
                <SymbolView
                  name={{
                    ios: "lock",
                    android: "lock",
                    web: "lock",
                  }}
                  size={18}
                  tintColor={iconColor}
                />
              }
            />

            <Button
              title="Create account"
              variant="primary"
              loading={isSubmitting || fetchStatus === "fetching"}
              disabled={isGoogleLoading}
              onPress={handleSignUp}
              style={styles.submitButton}
            />
          </View>

          <Text style={[styles.legalText, { color: colors.textMuted }]}>
            By creating an account, you agree to our{"\n"}
            <Text style={[styles.legalLink, { color: accentColor }]}>
              Terms of Service
            </Text>{" "}
            and{" "}
            <Text style={[styles.legalLink, { color: accentColor }]}>
              Privacy Policy
            </Text>
            .
          </Text>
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
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.3,
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    marginBottom: 16,
  },
  signInRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  signInPrompt: {
    fontSize: 13.5,
  },
  signInLink: {
    fontSize: 13.5,
    fontWeight: "600",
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
  },
  dividerText: {
    fontSize: 13,
    fontWeight: "500",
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
  },
});