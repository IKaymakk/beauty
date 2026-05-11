/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['system-ui', 'sans-serif'],
                serif: ['Georgia', 'serif'],
            },
            keyframes: {
                'scroll-line': {
                    '0%': { transform: 'translateY(-100%)' },
                    '100%': { transform: 'translateY(100%)' },
                },
                'fade-in': {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            },
            animation: {
                'scroll-line': 'scroll-line 2s infinite linear',
                'fade-in': 'fade-in 1s ease-out',
            }
        },
    },
    plugins: [require('daisyui')],
    daisyui: {
        themes: [
            {
                novoderm: {
                    "primary": "#D4AF37",      /* Premium Altın */
                    "base-100": "#0A0A0A",     /* Derin Siyah */
                    "base-content": "#E0E0E0", /* Açık Gri Metin */
                },
            },
        ],
    },
}