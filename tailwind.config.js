/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'retro-beige': '#E0D8C0', // Classic computer beige
                'crt-green': '#39FF14',   // Neon green phosphor
                'wood-brown': '#5D4037',  // Dark wood grain
            },
            animation: {
                'flicker': 'flicker 0.15s infinite',
                'turn-on': 'turn-on 0.4s ease-out forwards',
                'tracking-noise': 'tracking-noise 2s infinite linear',
                'static-noise': 'static-noise 0.2s steps(4) infinite',
            },
            keyframes: {
                flicker: {
                    '0%': { opacity: '0.97' },
                    '50%': { opacity: '1' },
                    '100%': { opacity: '0.98' },
                },
                'turn-on': {
                    '0%': { transform: 'scale(1, 0.01)', opacity: '0' },
                    '50%': { transform: 'scale(1, 0.05)', opacity: '1' },
                    '100%': { transform: 'scale(1, 1)', opacity: '1' },
                },
                'tracking-noise': {
                    '0%': { transform: 'translateY(0)' },
                    '100%': { transform: 'translateY(100%)' },
                },
                'static-noise': {
                    '0%, 100%': { backgroundPosition: '0 0' },
                    '10%': { backgroundPosition: '-5% -10%' },
                    '20%': { backgroundPosition: '-15% 5%' },
                    '30%': { backgroundPosition: '7% -25%' },
                    '40%': { backgroundPosition: '20% 25%' },
                    '50%': { backgroundPosition: '-25% 10%' },
                    '60%': { backgroundPosition: '15% 5%' },
                    '70%': { backgroundPosition: '0% 15%' },
                    '80%': { backgroundPosition: '25% 35%' },
                    '90%': { backgroundPosition: '-10% 10%' },
                }
            }
        },
    },
    plugins: [],
}
