/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        accent: 'var(--accent)',
        accentDeep: 'var(--accentDeep)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        bg: 'var(--bg)',
        white: 'var(--white)',
        ui: 'var(--ui)',
        slate: 'var(--slate)',
      },
    },
  },
  plugins: [],
}
