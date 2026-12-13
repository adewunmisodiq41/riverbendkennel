import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Tokens named by job. Values are calculated against WCAG 2.2 AA;
        // ratios are noted on the pairs that carry text or controls.
        bg: "#F3F5F4", // page ground
        surface: "#E6EBE9", // alternate section / card ground
        text: "#1C2418", // 14.59:1 on bg, 13.25:1 on surface
        accent: "#2F4030", // the main action only; 10.11:1 on bg
        line: "#D5DCD9", // decorative dividers (not used around controls)
        "line-strong": "#6F7C76", // control borders: 3.98:1 on bg, 4.36:1 on white
        "on-dark-accent": "#B5D3C8", // links and focus on ink/pine: 9.98:1 / 6.91:1
        // Legacy names kept so older pages keep compiling; they now point at
        // the cool palette above instead of cream and brass.
        ink: "#1C2418",
        pine: "#2F4030",
        pinelight: "#44573F",
        paper: "#F3F5F4",
        paperdim: "#E6EBE9",
        brass: "#2F4030",
        brasslight: "#B5D3C8",
        clay: "#4A5650",
        mist: "#D5DCD9"
      },
      fontFamily: {
        display: ["var(--font-display)", "Rockwell", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      maxWidth: {
        prose: "68ch"
      },
      keyframes: {
        reveal: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        reveal: "reveal 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards"
      }
    }
  },
  plugins: []
};

export default config;
