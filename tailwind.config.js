/** @type {import('tailwindcss').Config} */

// Colours are CSS variables holding "R G B" channels (see src/index.css), so they flip with
// light/dark mode and still support Tailwind's opacity modifiers like bg-up/10.
const token = name => `rgb(var(--${name}) / <alpha-value>)`;

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: token('bg'),
                surface: token('surface'),
                'surface-2': token('surface-2'),
                line: token('line'),
                ink: token('ink'),
                'ink-2': token('ink-2'),
                'ink-3': token('ink-3'),
                accent: token('accent'),
                'accent-ink': token('accent-ink'),
                'on-accent': token('on-accent'),
                up: token('up'),
                down: token('down'),
                neutral: token('neutral'),
                trend: token('trend'),
                momentum: token('momentum'),
                volatility: token('volatility'),
                volume: token('volume'),
                compare: token('compare'),
            },
            fontFamily: {
                sans: ['Manrope', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                card: '20px',
            },
            boxShadow: {
                card: 'var(--shadow-card)',
                pop: 'var(--shadow-pop)',
            },
        },
    },
    plugins: [],
}
