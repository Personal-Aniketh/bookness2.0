/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bhutan: {
                    saffron: '#FF9933',
                    crimson: '#CC0000',
                    white: '#FFFFFF',
                    gold: '#FFD700',
                    dark: '#1A1A1A',
                    blue: '#1E3A8A',
                },
            },
            fontFamily: {
                playfair: ['"Playfair Display"', 'serif'],
                inter: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
