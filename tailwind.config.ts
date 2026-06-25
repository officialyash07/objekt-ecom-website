import type { Config } from "tailwindcss";

export default {
    theme: {
        colors: {
            "primary-bg": "var(--color-primary-bg)",
            "secondary-bg": "var(--color-secondary-bg)",
            accent: "var(--color-accent)",
            "primary-txt": "var(--color-primary-txt)",
            "secondary-txt": "var(--color-secondary-txt)",
            "ternary-txt": "var(--color-ternary-txt)",
            white: "#ffffff",
            black: "#000000",
            transparent: "transparent",
        },
        fontFamily: {
            heading: "var(--font-heading)",
            sans: "var(--font-sans)",
            mono: "var(--font-mono)",
        },
        extend: {},
    },
    plugins: [],
} satisfies Config;
