import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline, Box } from '@mui/material'
import theme from './theme'
import Sidebar from './components/Sidebar'
import Facturacion from './pages/Facturacion'
import Clientes from './pages/Clientes'
import Productos from './pages/Productos'
import Login from './auth/Login'
import { AuthContext } from './auth/AuthContext'

function PrivateRoute({children}){
  const { token } = useContext(AuthContext)
  return token ? children : <Navigate to="/login" replace />
}

export default function App(){
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <Box component="main" sx={{ flexGrow:1, p:3 }}>
          <Routes>
            <Route path="/login" element={<Login/>} />
            <Route path="/facturacion" element={<PrivateRoute><Facturacion/></PrivateRoute>} />
            <Route path="/clientes" element={<PrivateRoute><Clientes/></PrivateRoute>} />
            <Route path="/productos" element={<PrivateRoute><Productos/></PrivateRoute>} />
            <Route path="/" element={<Navigate to="/facturacion" replace />} />
          </Routes>
        </Box>
      </Box>
    </ThemeProvider>
  )
}
