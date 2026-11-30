import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import App from './App'

const theme = extendTheme({
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
  fonts: {
    heading: `Outfit, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`,
    body: `Outfit, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`,
  },
  styles: {
    global: {
      html: {
        bg: '#090d16',
        colorScheme: 'dark',
        scrollBehavior: 'smooth',
        scrollbarWidth: 'thin',
        scrollbarColor: 'rgba(148, 163, 184, 0.28) #090d16',
      },
      body: {
        bg: '#090d16',
        color: '#f8fafc',
        overflowX: 'hidden',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        '@media (max-width: 768px)': {
          overscrollBehavior: 'contain',
        },
      },
      '::selection': {
        bg: 'rgba(56, 189, 248, 0.28)',
        color: '#f8fafc',
      },
      '::-webkit-scrollbar': {
        width: '10px',
        height: '10px',
      },
      '::-webkit-scrollbar-track': {
        bg: '#090d16',
      },
      '::-webkit-scrollbar-thumb': {
        bg: 'rgba(148, 163, 184, 0.25)',
        borderRadius: '999px',
        border: '2px solid #090d16',
      },
      '::-webkit-scrollbar-thumb:hover': {
        bg: 'rgba(56, 189, 248, 0.45)',
      },
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  </StrictMode>,
)
