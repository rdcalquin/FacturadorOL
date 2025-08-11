import { createTheme } from '@mui/material/styles'
const theme = createTheme({
  palette: { primary: { main: '#FFB78F' }, secondary: { main: '#FFD6A5' }, background: { default: '#FFF9F5' } },
  components: { MuiDrawer: { styleOverrides: { paper: { background: '#FFF6F1' } } } }
})
export default theme
