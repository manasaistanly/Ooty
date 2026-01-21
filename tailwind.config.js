/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#1A4D2E', // Forest Green
                secondary: '#F5F7F5', // Mist Gray
                accent: '#FF9F1C', // Sunrise Gold
                'primary-dark': '#143B23',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Merriweather', 'serif'],
            },
            backgroundImage: {
                'hero-pattern': "url('https://images.unsplash.com/photo-1516690553959-71a414d6b9b6?auto=format&fit=crop&q=80')",
            }
        },
    },
    plugins: [],
}
