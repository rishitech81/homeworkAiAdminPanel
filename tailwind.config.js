// tailwind.config.js
module.exports = {
    variants: {
      extend: {
        backgroundColor: ['responsive', 'hover', 'focus', 'active'],
        opacity: ['responsive', 'hover', 'focus', 'active'],
      },
    },
  }