/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        ink: '#0A0A0F',
        void: '#06060A',
        ember: '#FF6B35',
        gold: '#FFD700',
        cyan: '#00F5FF',
        electric: '#7B2FBE',
        neon: '#39FF14',
        plasma: '#FF2D78',
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-left': 'slideLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'blink': 'blink 1s step-end infinite',
        'walk': 'walk 0.4s steps(4) infinite',
        'bounce-x': 'bounceX 2s ease-in-out infinite',
        'ripple': 'ripple 2s linear infinite',
        'orbit': 'orbit 10s linear infinite',
        'typing': 'typing 3.5s steps(40, end)',
        'particle': 'particle 6s ease-in-out infinite',
        'scan': 'scan 3s linear infinite',
        'glitch': 'glitch 0.5s steps(2) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-18px) rotate(1deg)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 245, 255, 0.4)' },
          '50%': { boxShadow: '0 0 50px rgba(0, 245, 255, 0.9), 0 0 100px rgba(0, 245, 255, 0.3)' },
        },
        slideUp: {
          from: { transform: 'translateY(60px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          from: { transform: 'translateX(-60px)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        bounceX: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(8px)' },
        },
        ripple: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        orbit: {
          from: { transform: 'rotate(0deg) translateX(60px) rotate(0deg)' },
          to: { transform: 'rotate(360deg) translateX(60px) rotate(-360deg)' },
        },
        typing: {
          from: { width: '0' },
          to: { width: '100%' },
        },
        particle: {
          '0%': { transform: 'translateY(0) translateX(0) scale(1)', opacity: '0.8' },
          '33%': { transform: 'translateY(-30px) translateX(15px) scale(1.2)', opacity: '1' },
          '66%': { transform: 'translateY(-60px) translateX(-10px) scale(0.8)', opacity: '0.6' },
          '100%': { transform: 'translateY(-100px) translateX(5px) scale(0.3)', opacity: '0' },
        },
        scan: {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(200%)' },
        },
        glitch: {
          '0%': { clipPath: 'polygon(0 0, 100% 0, 100% 35%, 0 35%)' },
          '50%': { clipPath: 'polygon(0 65%, 100% 65%, 100% 100%, 0 100%)', transform: 'translate(-4px, 0)' },
          '100%': { clipPath: 'polygon(0 0, 100% 0, 100% 35%, 0 35%)', transform: 'translate(4px, 0)' },
        },
      },
    },
  },
  plugins: [],
}
