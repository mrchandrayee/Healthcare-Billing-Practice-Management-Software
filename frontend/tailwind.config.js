/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
        './pages/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './app/**/*.{ts,tsx}',
        './src/**/*.{ts,tsx}',
    ],
    prefix: "",
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            fontFamily: {
                'primary': ['Public Sans', 'system-ui', 'sans-serif'],
                'secondary': ['Barlow', 'system-ui', 'sans-serif'],
                'dm-sans': ['DM Sans', 'system-ui', 'sans-serif'],
                'inter': ['Inter', 'system-ui', 'sans-serif'],
                'nunito': ['Nunito Sans', 'system-ui', 'sans-serif'],
            },
            colors: {
                // HMS Color System
                primary: {
                    lighter: "hsl(var(--primary-lighter))",
                    light: "hsl(var(--primary-light))",
                    DEFAULT: "hsl(var(--primary-main))",
                    main: "hsl(var(--primary-main))",
                    dark: "hsl(var(--primary-dark))",
                    darker: "hsl(var(--primary-darker))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    lighter: "hsl(var(--secondary-lighter))",
                    light: "hsl(var(--secondary-light))",
                    DEFAULT: "hsl(var(--secondary-main))",
                    main: "hsl(var(--secondary-main))",
                    dark: "hsl(var(--secondary-dark))",
                    darker: "hsl(var(--secondary-darker))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                success: {
                    lighter: "hsl(var(--success-lighter))",
                    light: "hsl(var(--success-light))",
                    DEFAULT: "hsl(var(--success-main))",
                    main: "hsl(var(--success-main))",
                    dark: "hsl(var(--success-dark))",
                    darker: "hsl(var(--success-darker))",
                },
                warning: {
                    lighter: "hsl(var(--warning-lighter))",
                    light: "hsl(var(--warning-light))",
                    DEFAULT: "hsl(var(--warning-main))",
                    main: "hsl(var(--warning-main))",
                    dark: "hsl(var(--warning-dark))",
                    darker: "hsl(var(--warning-darker))",
                },
                error: {
                    lighter: "hsl(var(--error-lighter))",
                    light: "hsl(var(--error-light))",
                    DEFAULT: "hsl(var(--error-main))",
                    main: "hsl(var(--error-main))",
                    dark: "hsl(var(--error-dark))",
                    darker: "hsl(var(--error-darker))",
                },
                grey: {
                    50: "hsl(var(--grey-50))",
                    100: "hsl(var(--grey-100))",
                    200: "hsl(var(--grey-200))",
                    300: "hsl(var(--grey-300))",
                    400: "hsl(var(--grey-400))",
                    500: "hsl(var(--grey-500))",
                    600: "hsl(var(--grey-600))",
                    700: "hsl(var(--grey-700))",
                    800: "hsl(var(--grey-800))",
                    900: "hsl(var(--grey-900))",
                },
                // Shadcn compatibility
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            boxShadow: {
                'hms-1': '0px 2px 1px -1px rgba(145, 158, 171, 0.2), 0px 1px 1px 0px rgba(145, 158, 171, 0.14), 0px 1px 3px 0px rgba(145, 158, 171, 0.12)',
                'hms-2': '0px 3px 1px -2px rgba(145, 158, 171, 0.2), 0px 2px 2px 0px rgba(145, 158, 171, 0.14), 0px 1px 5px 0px rgba(145, 158, 171, 0.12)',
                'hms-3': '0px 3px 3px -2px rgba(145, 158, 171, 0.2), 0px 3px 4px 0px rgba(145, 158, 171, 0.14), 0px 1px 8px 0px rgba(145, 158, 171, 0.12)',
                'hms-4': '0px 2px 4px -1px rgba(145, 158, 171, 0.2), 0px 4px 5px 0px rgba(145, 158, 171, 0.14), 0px 1px 10px 0px rgba(145, 158, 171, 0.12)',
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
                "fade-in": {
                    "0%": { opacity: "0", transform: "translateY(10px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "slide-in": {
                    "0%": { transform: "translateX(-100%)" },
                    "100%": { transform: "translateX(0)" },
                },
                "bounce-in": {
                    "0%": { transform: "scale(0.3)", opacity: "0" },
                    "50%": { transform: "scale(1.05)" },
                    "70%": { transform: "scale(0.9)" },
                    "100%": { transform: "scale(1)", opacity: "1" },
                },
                "pulse-glow": {
                    "0%, 100%": { boxShadow: "0 0 5px rgba(0, 167, 111, 0.5)" },
                    "50%": { boxShadow: "0 0 20px rgba(0, 167, 111, 0.8)" },
                },
                "float": {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-10px)" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
                "fade-in": "fade-in 0.6s ease-out",
                "slide-in": "slide-in 0.6s ease-out",
                "bounce-in": "bounce-in 0.6s ease-out",
                "pulse-glow": "pulse-glow 2s ease-in-out infinite",
                "float": "float 3s ease-in-out infinite",
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
                'mesh-gradient': 'linear-gradient(45deg, #00A76F 0%, #8E33FF 100%)',
                'hms-gradient': 'linear-gradient(135deg, #00A76F 0%, #5BE49B 100%)',
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [require("tailwindcss-animate"), require("@tailwindcss/forms")],
}