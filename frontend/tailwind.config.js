/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}','./components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // PHP project exact colors
        primary:   '#2962ff',   // PHP blue — buttons, links, active states
        'primary-dark': '#0044ff',
        sidebar:   '#3a4352',   // PHP sidebar background
        'sidebar-hover': '#4a5568',
        success:   '#7bb13c',
        danger:    '#e84646',
        warning:   '#ffbc34',
        info:      '#009efb',
      },
      fontFamily: {
        sans: ['Muli', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
