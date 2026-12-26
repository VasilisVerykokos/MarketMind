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
                field: token('field'),
                ink: token('ink'),
                'ink-2': token('ink-2'),
                'ink-3': token('ink-3'),
                accent: token('accent'),
                'accent-ink': token('accent-ink'),
                'on-accent': token('on-accent'),
                menu: token('menu'),
                'menu-2': token('menu-2'),
                'menu-ink': token('menu-ink'),
                'menu-on': token('menu-on'),
                'menu-on-ink': token('menu-on-ink'),
                band: token('band'),
                flag: token('flag'),
                'flag-ink': token('flag-ink'),
                'on-flag': token('on-flag'),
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
                sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
            },
            // Source Sans 3 runs small, so every step sits a little above Tailwind's own
            fontSize: {
                xs: ['13px', '18px'],
                sm: ['15px', '21px'],
                base: ['17px', '25px'],
                lg: ['19px', '26px'],
                xl: ['22px', '28px'],
                '2xl': ['27px', '32px'],
                price: ['46px', '1'],
            },
            borderRadius: {
                card: '10px',
            },
            boxShadow: {
                card: 'var(--shadow-card)',
                pop: 'var(--shadow-pop)',
            },
        },
    },
    plugins: [],
}
