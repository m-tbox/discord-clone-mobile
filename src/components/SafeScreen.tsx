import { createAppStyles } from '@/assets/styles/app.styles';
import useTheme from '@/hooks/useTheme';
import { type ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type SafeScreenProps = {
    children: ReactNode;
};

export default function SafeScreen({ children }: SafeScreenProps) {
    const insets = useSafeAreaInsets();
    const { colors } = useTheme();
    const appStyles = createAppStyles(colors);

    return (
        <View style={[appStyles.safeAreaContainer, { paddingTop: insets.top }]}>
            {children}
        </View>
    )
}