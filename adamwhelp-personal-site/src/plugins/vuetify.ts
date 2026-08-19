/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com
 */

import { createVuetify } from 'vuetify'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

export default createVuetify({
    theme: {
    defaultTheme: 'system',
    utilities: false,
    themes: {
      dark: {
        dark: true,
        colors: {
          background: '#1F363D',
          primary: '#40798C',
          secondary: '#70A9A1',
          accent: '#9EC1A3',
          success: '#CFE0C3',
        },
      },
      light: {
        dark: false,
        colors: {
          primary: '#40798C',
          secondary: '#1F363D',
          accent: '#70A9A1',
          success: '#9EC1A3',
        },
      },
    },
  },
  display: {
    mobileBreakpoint: 'md',
    thresholds: {
      xs: 0,
      sm: 600,
      md: 840,
      lg: 1145,
      xl: 1545,
      xxl: 2138,
    },
  },
})
