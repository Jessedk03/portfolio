import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.jsx'
import { createTheme, MantineProvider } from "@mantine/core";
import { BrowserRouter } from "react-router-dom";
import '@mantine/core/styles.css';
import 'bootstrap/dist/css/bootstrap.css';
import './App.css';

// Import Inter font
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

const theme = createTheme({
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
  fontFamilyMonospace: 'Monaco, Consolas, monospace',
  primaryColor: 'cyan',
  primaryShade: { light: 5, dark: 6 },
  breakpoints: {
    xs: '30em',
    sm: '48em',
    md: '64em',
    lg: '74em',
    xl: '90em',
  },
  colors: {
    // Override Mantine's default colors to match our theme
    cyan: [
      '#e0f7fa', '#b2ebf2', '#80deea', '#4dd0e1', '#26c6da',
      '#00bcd4', '#00acc1', '#0097a7', '#00838f', '#006064'
    ],
    purple: [
      '#f3e5f5', '#e1bee7', '#ce93d8', '#ba68c8', '#ab47bc',
      '#8b5cf6', '#7b1fa2', '#6a1b9a', '#4a148c', '#ea80fc'
    ],
  },
  defaultRadius: 'md',
  cursorType: 'pointer',
  focusRing: 'auto',
  respectReducedMotion: true,
});

createRoot(document.getElementById('root')).render(
  <MantineProvider defaultColorScheme="dark" theme={theme}>
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  </MantineProvider>,
)
