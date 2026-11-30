import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import App from './App'

const theme = extendTheme({
  fonts: {
    heading: `Outfit, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
    body: `Outfit, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
  },
  styles: {
    global: {
      body: {
        bg: 'white',
      },
    },
  },
})

// The site only has a light theme. A fixed manager ignores the "dark" value that
// an earlier release saved in visitors' browsers.
const lightOnly = {
  type: 'cookie' as const,
  get: () => 'light' as const,
  set: () => {},
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChakraProvider theme={theme} colorModeManager={lightOnly}>
      <App />
    </ChakraProvider>
  </StrictMode>,
)
