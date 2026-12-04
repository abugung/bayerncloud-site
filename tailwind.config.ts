import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        "3xl": "1792px",
        "4xl": "2048px",
        "5xl": "2304px",
      },
      fontFamily: {
        sans: ["Inter var", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        "border": "hsl(var(--color-border) / <alpha-value>)",
        "input": "hsl(var(--color-input) / <alpha-value>)",
        "ring": "hsl(var(--color-ring) / <alpha-value>)",
        "background": "hsl(var(--color-background) / <alpha-value>)",
        "foreground": "hsl(var(--color-foreground) / <alpha-value>)",
        "primary": {
          DEFAULT: "#008ecf",
          foreground: "hsl(var(--color-primary-foreground) / <alpha-value>)",
        },
        "secondary": {
          DEFAULT: "hsl(var(--color-secondary) / <alpha-value>)",
          foreground: "hsl(var(--color-secondary-foreground) / <alpha-value>)",
        },
        "destructive": {
          DEFAULT: "hsl(var(--color-destructive) / <alpha-value>)",
          foreground: "hsl(var(--color-destructive-foreground) / <alpha-value>)",
        },
        "muted": {
          DEFAULT: "hsl(var(--color-muted) / <alpha-value>)",
          foreground: "hsl(var(--color-muted-foreground) / <alpha-value>)",
        },
        "accent": {
          DEFAULT: "hsl(var(--color-accent) / <alpha-value>)",
          foreground: "hsl(var(--color-accent-foreground) / <alpha-value>)",
        },
        "bayern-accent": {
          dunkelrot: "#b91c1c",
          dunkelgruen: "#166534",
        },
        "bayern-royalblau": "#001f47",
        "bayern-himmelblau": "#008ecf",
        "bayern-lichtblau": "#21b5ea",
        "bayern-accent-dunkelrot": "#9e092f",
        "bayern-accent-hellrot": "#e4003a",
        "bayern-accent-gelb": "#ffce44",
        "bayern-accent-hellgruen": "#a0c96d",
        "bayern-accent-dunkelgruen": "#007a62",
        "bayern-accent-eisenblau": "#d3ddf2",
        "bayern-accent-steingrau": "#708197",
        "bayern-accent-nuss-hell": "#aea693",
        "bayern-accent-nuss-dunkel": "#7f6f5a",
        "sidebar": {
          "DEFAULT": "hsl(var(--sidebar-background))",
          "foreground": "hsl(var(--sidebar-foreground))",
          "primary": "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          "accent": "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          "border": "hsl(var(--sidebar-border))",
          "ring": "hsl(var(--sidebar-ring))",
        },
      },
      maxWidth: {
        "3xl": "1792px",
        "4xl": "2048px",
        "5xl": "2304px",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "collapsible-down": {
          from: {
            height: "0",
            opacity: "0",
          },
          to: {
            height: "var(--radix-collapsible-content-height)",
            opacity: "1",
          },
        },
        "collapsible-up": {
          from: {
            height: "var(--radix-collapsible-content-height)",
            opacity: "1",
          },
          to: {
            height: "0",
            opacity: "0",
          },
        },
        "slide-in-from-left": {
          from: {
            transform: "translateX(-100%)",
          },
          to: {
            transform: "translateX(0)",
          },
        },
        "slide-out-to-left": {
          from: {
            transform: "translateX(0)",
          },
          to: {
            transform: "translateX(-100%)",
          },
        },
        "slide-in-from-right": {
          from: {
            transform: "translateX(100%)",
          },
          to: {
            transform: "translateX(0)",
          },
        },
        "slide-out-to-right": {
          from: {
            transform: "translateX(0)",
          },
          to: {
            transform: "translateX(100%)",
          },
        },
        "slide-in-from-top": {
          from: {
            transform: "translateY(-100%)",
          },
          to: {
            transform: "translateY(0)",
          },
        },
        "slide-out-to-top": {
          from: {
            transform: "translateY(0)",
          },
          to: {
            transform: "translateY(-100%)",
          },
        },
        "slide-in-from-bottom": {
          from: {
            transform: "translateY(100%)",
          },
          to: {
            transform: "translateY(0)",
          },
        },
        "slide-out-to-bottom": {
          from: {
            transform: "translateY(0)",
          },
          to: {
            transform: "translateY(100%)",
          },
        },
        "fade-in": {
          from: {
            opacity: "0",
          },
          to: {
            opacity: "1",
          },
        },
        "fade-out": {
          from: {
            opacity: "1",
          },
          to: {
            opacity: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "collapsible-down": "collapsible-down 0.2s ease-out",
        "collapsible-up": "collapsible-up 0.2s ease-out",
        "slide-in-from-left": "slide-in-from-left 0.3s ease-out",
        "slide-out-to-left": "slide-out-to-left 0.3s ease-out",
        "slide-in-from-right": "slide-in-from-right 0.3s ease-out",
        "slide-out-to-right": "slide-out-to-right 0.3s ease-out",
        "slide-in-from-top": "slide-in-from-top 0.3s ease-out",
        "slide-out-to-top": "slide-out-to-top 0.3s ease-out",
        "slide-in-from-bottom": "slide-in-from-bottom 0.3s ease-out",
        "slide-out-to-bottom": "slide-out-to-bottom 0.3s ease-out",
        "fade-in": "fade-in 0.2s ease-out",
        "fade-out": "fade-out 0.2s ease-out",
        "fade-in-0": "fade-in 0s",
        "fade-out-0": "fade-out 0s",
        "in": "fade-in 0.2s ease-out",
        "out": "fade-out 0.2s ease-out",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "hsl(var(--color-foreground))",
            "--tw-prose-headings": "hsl(var(--color-foreground))",
            "--tw-prose-lead": "hsl(var(--color-muted-foreground))",
            "--tw-prose-links": "hsl(var(--color-primary))",
            "--tw-prose-bold": "hsl(var(--color-foreground))",
            "--tw-prose-counters": "hsl(var(--color-muted-foreground))",
            "--tw-prose-bullets": "hsl(var(--color-muted-foreground))",
            "--tw-prose-hr": "hsl(var(--color-border))",
            "--tw-prose-quotes": "hsl(var(--color-muted-foreground))",
            "--tw-prose-quote-borders": "hsl(var(--color-border))",
            "--tw-prose-captions": "hsl(var(--color-muted-foreground))",
            "--tw-prose-kbd": "hsl(var(--color-foreground))",
            "--tw-prose-kbd-shadows": "hsl(var(--color-primary) / 0.5)",
            "--tw-prose-code": "hsl(var(--color-foreground))",
            "--tw-prose-pre-code": "hsl(var(--color-foreground))",
            "--tw-prose-pre-bg": "hsl(var(--color-muted))",
            "--tw-prose-pre-border": "hsl(var(--color-border))",
            "--tw-prose-th-borders": "hsl(var(--color-border))",
            "--tw-prose-td-borders": "hsl(var(--color-border))",
          },
        },
        invert: {
          css: {
            "--tw-prose-body": "hsl(var(--color-foreground))",
            "--tw-prose-headings": "hsl(var(--color-foreground))",
            "--tw-prose-lead": "hsl(var(--color-muted-foreground))",
            "--tw-prose-links": "hsl(var(--color-primary))",
            "--tw-prose-bold": "hsl(var(--color-foreground))",
            "--tw-prose-counters": "hsl(var(--color-muted-foreground))",
            "--tw-prose-bullets": "hsl(var(--color-muted-foreground))",
            "--tw-prose-hr": "hsl(var(--color-border))",
            "--tw-prose-quotes": "hsl(var(--color-muted-foreground))",
            "--tw-prose-quote-borders": "hsl(var(--color-border))",
            "--tw-prose-captions": "hsl(var(--color-muted-foreground))",
            "--tw-prose-kbd": "hsl(var(--color-foreground))",
            "--tw-prose-kbd-shadows": "hsl(var(--color-primary) / 0.5)",
            "--tw-prose-code": "hsl(var(--color-foreground))",
            "--tw-prose-pre-code": "hsl(var(--color-foreground))",
            "--tw-prose-pre-bg": "hsl(var(--color-muted))",
            "--tw-prose-pre-border": "hsl(var(--color-border))",
            "--tw-prose-th-borders": "hsl(var(--color-border))",
            "--tw-prose-td-borders": "hsl(var(--color-border))",
          },
        },
      },
    },
  },
  plugins: [typography, require("tailwindcss/plugin")(() => {})],
};

export default config;
