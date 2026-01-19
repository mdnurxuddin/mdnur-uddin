/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    900: '#0A1128', // Deep Navy
                },
                sapphire: '#0F52BA',
                ice: '#A7C7E7',
                powder: '#BFD7ED',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            animation: {
                'spin-slow': 'spin 20s linear infinite',
            },
            perspective: {
                '1000': '1000px',
            },
        },
    },
    plugins: [],
}
