/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    light: '#818CF8',
                    DEFAULT: '#6366F1',
                    dark: '#4F46E5',
                },
                secondary: {
                    light: '#F472B6',
                    DEFAULT: '#EC4899',
                    dark: '#DB2777',
                }
            },
            fontFamily: {
                display: ['Outfit', 'system-ui', 'sans-serif'],
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
