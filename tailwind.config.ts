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
        "basym-blue": "#5BA4CF",
        "basym-blue-dark": "#3D86B5",
        "basym-purple": "#8B70D8",
        "basym-purple-dark": "#6D52BA",
        "basym-lavender": "#EEE9FF",
        "basym-sky": "#EBF5FF",
        "basym-mint": "#E8F8F5",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-gradient":
          "linear-gradient(135deg, #EBF5FF 0%, #EEE9FF 50%, #F0EEFF 100%)",
        "card-gradient":
          "linear-gradient(135deg, #ffffff 0%, #F5F0FF 100%)",
        "cta-gradient":
          "linear-gradient(135deg, #5BA4CF 0%, #8B70D8 100%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 6s ease-in-out 3s infinite",
        pulse: "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
      boxShadow: {
        card: "0 4px 24px rgba(91, 164, 207, 0.08)",
        "card-hover": "0 8px 40px rgba(139, 112, 216, 0.16)",
        "cta-btn": "0 8px 32px rgba(91, 164, 207, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
