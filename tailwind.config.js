/** @type {import('tailwindcss').Config} */
// Tokens copied verbatim from docs/DESIGN.md §4. If a token isn't in the design
// brief, it doesn't belong here — extend the brief first.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#005D55', // Toronto Hydro green — primary
          hover: '#007971', // brighter teal — hover / active
          tint: '#E8F5F2', // pale teal — badge bgs, callouts
        },
        accent: {
          DEFAULT: '#EFB02D', // Toronto Hydro yellow — active tab, sparingly
        },
        info: {
          DEFAULT: '#5AAFE3', // supporting blue — chips / links / secondary charts
        },
        danger: {
          DEFAULT: '#DD0000', // red — errors, "opted out" state
        },
        ink: {
          DEFAULT: '#464646', // body text
          muted: '#58595B', // secondary text
        },
        line: {
          DEFAULT: '#B7B7B7', // dividers, disabled borders
          soft: '#CCCCCC', // lighter dividers
        },
        surface: {
          DEFAULT: '#FFFFFF', // card / page background
          alt: '#F5F8FA', // subtle alternate background
        },
      },
      fontFamily: {
        // Inter loaded via <link> in index.html; matched system fallback so the
        // FOUT lands on something close in metrics (DESIGN §7).
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
