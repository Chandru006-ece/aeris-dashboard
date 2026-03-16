import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                aeris: {
                    bg: "#0a0f16",
                    panel: "rgba(22, 30, 43, 0.7)",
                    border: "rgba(65, 126, 230, 0.2)",
                    "text-primary": "#e2e8f0",
                    "text-secondary": "#94a3b8",
                    blue: "#3b82f6",
                    "blue-hover": "#2563eb",
                    green: "#10b981",
                    red: "#ef4444",
                    "red-hover": "#dc2626",
                    amber: "#f59e0b",
                    purple: "#8b5cf6",
                    cyan: "#06b6d4",
                },
            },
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
                mono: ["JetBrains Mono", "Fira Code", "monospace"],
            },
            backdropBlur: {
                glass: "12px",
            },
            animation: {
                "pulse-slow": "pulse 3s ease-in-out infinite",
                "ping-slow": "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
                "fade-in": "fadeIn 0.5s ease-out",
                "slide-up": "slideUp 0.3s ease-out",
                "glow": "glow 2s ease-in-out infinite alternate",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { opacity: "0", transform: "translateY(10px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                glow: {
                    "0%": { boxShadow: "0 0 5px rgba(59, 130, 246, 0.3)" },
                    "100%": { boxShadow: "0 0 20px rgba(59, 130, 246, 0.6)" },
                },
            },
        },
    },
    plugins: [],
};

export default config;
