import { createAuthStyles } from '@/assets/styles/auth.styles';
import AuthHeader from '@/components/AuthHeader';
import Button from '@/components/Button';
import Input from '@/components/Input';
import StatusBanner from '@/components/StatusBanner';
import { APP_STRINGS } from '@/constants/strings';
import useTheme from '@/hooks/useTheme';
import { getClerkErrorMessage, SignInFormErrors, validateSignInForm } from '@/utils/validation';
import { useSignIn, useSSO } from '@clerk/expo';
import Ionicons from '@react-native-vector-icons/ionicons';
import { router, type Href } from 'expo-router';
import { ComponentRef, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native';

export default function SignIn() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [serverError, setServerError] = useState<string | undefined>();
  const [fieldErrors, setFieldErrors] = useState<SignInFormErrors>({});

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");

  const { startSSOFlow } = useSSO();
  const { signIn, fetchStatus } = useSignIn();

  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

  const { colors } = useTheme();
  const authStyles = createAuthStyles(colors);

  const handleContinueWithEmail = () => {
    emailRef.current?.focus();
  };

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

  const handleSignIn = async () => {
    if (isSubmitting || isGoogleLoading) return;

    setServerError(undefined);
    const errors = validateSignInForm({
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

      const { error } = await signIn.password({ emailAddress: trimmedEmail, password });

      if (error) {
        return;
      }

      if (signIn.status === 'complete') {
        await signIn.finalize({
          navigate: ({ session, decorateUrl }) => {
            if (session?.currentTask) return; // let the session task layer handle it
            router.replace(decorateUrl('/(tabs)') as Href);
          },
        });
      }
    } catch (err) {
      setServerError(getClerkErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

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
            headingText={APP_STRINGS.auth.login.title}
            headingAccentText={APP_STRINGS.auth.login.titleAccent}
            subHeadingText={APP_STRINGS.auth.login.subHeadingText}
            authRowText={APP_STRINGS.auth.login.authRowText}
            authRouteNameText={APP_STRINGS.auth.login.authRouteNameText}
            authRoute={"/(auth)/signup"}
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
              title={APP_STRINGS.auth.login.button}
              variant="primary"
              loading={isSubmitting || fetchStatus === "fetching"}
              disabled={isGoogleLoading}
              onPress={handleSignIn}
              style={authStyles.submitButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}