import { createAuthStyles } from "@/assets/styles/auth.styles";
import AuthHeader from "@/components/AuthHeader";
import Button from "@/components/Button";
import Input from "@/components/Input";
import StatusBanner from "@/components/StatusBanner";
import VerifyEmailView from "@/components/VerifyEmailView";
import { APP_STRINGS } from "@/constants/strings";
import useTheme from "@/hooks/useTheme";
import {
  getClerkErrorMessage,
  parseFullName,
  type SignUpFormErrors,
  validateSignUpForm,
  validateVerificationCode,
} from "@/utils/validation";
import { useAuth, useSignUp, useSSO } from "@clerk/expo";
import Ionicons from '@react-native-vector-icons/ionicons';
import { useRouter } from "expo-router";
import { type ComponentRef, useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  type TextInput,
  View
} from "react-native";

// WebBrowser.maybeCompleteAuthSession();

export default function SignUp() {
  const { colors } = useTheme();
  const router = useRouter();
  const { isLoaded } = useAuth();
  const { signUp, fetchStatus } = useSignUp();
  const { startSSOFlow } = useSSO();

  const authStyles = createAuthStyles(colors);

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

  const handleGoogleSignUp = async () => {
    if (isGoogleLoading || isSubmitting) return;

    setServerError(undefined);
    setIsGoogleLoading(true);

    try {
      const { createdSessionId, setActive } = await startSSOFlow({ strategy: "oauth_google" });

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
    <View style={authStyles.container}>
      <KeyboardAvoidingView
        style={authStyles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={authStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AuthHeader
            styles={authStyles}
            headingText={APP_STRINGS.auth.signup.title}
            headingAccentText={APP_STRINGS.auth.signup.titleAccent}
            subHeadingText={APP_STRINGS.auth.signup.subHeadingText}
            authRowText={APP_STRINGS.auth.signup.authRowText}
            authRouteNameText={APP_STRINGS.auth.signup.authRouteNameText}
            authRoute={"/(auth)/signin"}
          />

          <Button
            title="Continue with Google"
            variant="light"
            loading={isGoogleLoading}
            disabled={isSubmitting}
            onPress={handleGoogleSignUp}
            leftIcon={
              <Ionicons
                name={"logo-google"}
                color={colors.text}
                size={18}
              />
            }
          />

          <View style={authStyles.dividerRow}>
            <View style={authStyles.dividerLine} />
            <Text style={authStyles.dividerText}>
              or
            </Text>
            <View style={authStyles.dividerLine} />
          </View>

          <Button
            title="Continue with email"
            variant="secondary"
            disabled={isSubmitting || isGoogleLoading}
            onPress={handleContinueWithEmail}
            leftIcon={
              <Ionicons
                name={"mail"}
                color={colors.text}
                size={18}
              />
            }
            style={authStyles.emailOptionButton}
          />

          {serverError && <StatusBanner message={serverError} tone="error" />}

          <View style={authStyles.form}>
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
                <Ionicons
                  name={"person-outline"}
                  color={colors.textMuted}
                  size={18}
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
                <Ionicons
                  name={"mail-outline"}
                  color={colors.textMuted}
                  size={18}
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
              error={fieldErrors.password}
              leftIcon={
                <Ionicons
                  name={"lock-closed-outline"}
                  color={colors.textMuted}
                  size={18}
                />
              }
            />

            <Button
              title={APP_STRINGS.auth.signup.button}
              variant="primary"
              loading={isSubmitting || fetchStatus === "fetching"}
              disabled={isGoogleLoading}
              onPress={handleSignUp}
              style={authStyles.submitButton}
            />
          </View>

          <Text style={[authStyles.legalText, { color: colors.textMuted }]}>
            By creating an account, you agree to our{"\n"}
            <Text style={authStyles.legalLink}>
              Terms of Service
            </Text>{" "}
            and{" "}
            <Text style={authStyles.legalLink}>
              Privacy Policy
            </Text>
            .
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}