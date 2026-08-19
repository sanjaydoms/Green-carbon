export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        bone: {
          DEFAULT: '#F3F0EA',
          dim: '#E7E3DA',
          deep: '#D8D3C7',
        },
        ink: '#0C0C0B',
        charcoal: {
          DEFAULT: '#1A1A18',
          light: '#262622',
          line: '#33332E',
        },
        moss: {
          DEFAULT: '#5E7050',
          light: '#93A57C',
          deep: '#43503A',
        },
        graphite: '#6E6B63',
      },
      fontFamily: {
        sans: ['Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        label: '0.16em',
      },
      maxWidth: {
        shell: '1680px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
}
