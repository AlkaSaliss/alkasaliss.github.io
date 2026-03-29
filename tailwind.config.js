/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {},
  },
  daisyui: {
    themes: [
      {
        neonGlass: {
          primary: "#00FF7A",
          "primary-content": "#04110b",
          secondary: "#8BD1EE",
          "secondary-content": "#041014",
          accent: "#14F1D9",
          "accent-content": "#04110b",
          neutral: "#0B0B0D",
          "neutral-content": "#E8FDF3",
          "base-100": "#050507",
          "base-200": "#07080b",
          "base-300": "#0B0B0D",
          "base-content": "#E8FDF3",
          info: "#8BD1EE",
          success: "#23E581",
          warning: "#FF9800",
          error: "#FF4D4D",

          "--rounded-box": "1.25rem",
          "--rounded-btn": "0.9rem",
          "--rounded-badge": "0.9rem",
          "--border-btn": "1px",
          "--tab-border": "1px",
          "--tab-radius": "0.9rem",
        },
      },
      "night",
      "sunset",
    ],
  },
  plugins: [
    require('daisyui'),
  ],
}
