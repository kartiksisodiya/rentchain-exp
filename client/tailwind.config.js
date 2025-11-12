module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        realtorPurple: '#5a3cff',
        realtorPink: '#ff6b6b',
        realtorBlue: '#5b66ff'
      },
      boxShadow: {
        'soft-card': '0 10px 30px rgba(11,15,30,0.06)'
      },
      borderRadius: {
        'xl-2': '24px'
      }
    }
  },
  plugins: []
}
