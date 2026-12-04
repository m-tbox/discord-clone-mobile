// constants/strings.ts
export const APP_STRINGS = {
    appName: 'Discord',
    auth: {
        login: {
            title: 'Welcome',
            titleAccent: "back!",
            subHeadingText: "Sign in to coninue your conversations, \n group and more.",
            authRowText: "Don't have an account?",
            authRouteNameText: "Create one",
            button: 'Sign in',
            invalidEmail: 'Please enter a valid email address.',
        },
        signup: {
            title: 'Create your',
            titleAccent: "account",
            subHeadingText: " Join our community and start chatting \n with amazing people.",
            authRowText: "Already have an account?",
            authRouteNameText: "Sign in",
            button: 'Create account',
            invalidEmail: 'Please enter a valid email address.',
        }

    },
    errors: {
        network: 'No internet connection. Please try again.',
        generic: 'Something went wrong.',
    },
} as const;
