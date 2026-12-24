import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#6254f7' },
    secondary: { main: '#ed5a10' },
    background: { default: '#10172a', paper: '#1c293e' },
    text: { primary: '#f7f8ff', secondary: '#aab6cc' },
  },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    button: { textTransform: 'none', fontWeight: 800, letterSpacing: 0 },
  },
  shape: { borderRadius: 9 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { minWidth: 0 } } },
  },
})

export default theme
