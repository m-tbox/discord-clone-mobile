import { createAuthStyles } from '@/assets/styles/auth.styles';
import { APP_STRINGS } from '@/constants/strings';
import useTheme from '@/hooks/useTheme';
import { Image } from "expo-image";
import { Link, type Href } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

type AuthStyles = ReturnType<typeof createAuthStyles>;

interface AuthHeaderProps {
    styles: AuthStyles;
    headingText: string;
    headingAccentText: string;
    subHeadingText: string;
    authRowText: string;
    authRouteNameText: string;
    authRoute: Href;
}

export default function AuthHeader({ styles, headingText, headingAccentText, subHeadingText, authRowText, authRouteNameText, authRoute }: AuthHeaderProps) {
    const { isDarkMode } = useTheme();

    const logoDark = require("@/assets/images/logo-dark.jpeg");
    const logoLight = require("@/assets/images/logo-light.jpeg");

    return (
        <View style={styles.header}>
            <View style={styles.logoContainer}>
                <Image
                    source={isDarkMode ? logoDark : logoLight}
                    style={styles.logo}
                    contentFit="cover"
                />
            </View>

            <Text style={styles.brand}>{APP_STRINGS.appName}</Text>

            <Text style={styles.title}>
                {headingText} {""}
                <Text style={styles.accentText}>{headingAccentText}</Text>
            </Text>

            <Text style={styles.subtitle}>
                {subHeadingText}
            </Text>

            <View style={styles.signInRow}>
                <Text style={styles.signInPrompt}>
                    {authRowText} {""}
                </Text>
                <Link href={authRoute} asChild>
                    <Pressable hitSlop={8}>
                        <Text style={styles.signInLink}>
                            {authRouteNameText}
                        </Text>
                    </Pressable>
                </Link>
            </View>
        </View>
    )
}