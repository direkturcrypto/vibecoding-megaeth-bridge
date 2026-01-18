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
        mega: {
          "moon-white": "#ECE8E8",
          "full-moon": "#DFD9D9",
          "night-sky": "#19191A",
          peach: "#F5AF94",
          coral: "#F5949D",
          pink: "#FF8AA8",
          magenta: "#F786C6",
          mint: "#90D79F",
          teal: "#6DD0A9",
          sky: "#7EAAD4",
          cyan: "#70BAD2",
        },
      },
      fontFamily: {
        sans: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Monaco", "Consolas", "monospace"],
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "scale-in": "scaleIn 0.3s ease-out forwards",
        "slide-up": "slideUp 0.4s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": {
            boxShadow: "0 0 20px rgba(112, 186, 210, 0.3), 0 0 40px rgba(247, 134, 198, 0.1)",
          },
          "50%": {
            boxShadow: "0 0 30px rgba(112, 186, 210, 0.5), 0 0 60px rgba(247, 134, 198, 0.2)",
          },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "mega-gradient": "linear-gradient(135deg, #70BAD2, #FF8AA8, #F5AF94)",
      },
    },
  },
  plugins: [],
};

export default config;
