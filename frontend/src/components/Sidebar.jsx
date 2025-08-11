import React, { useContext } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, IconButton, Toolbar, Typography, Button } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import HistoryIcon from '@mui/icons-material/History'
import InventoryIcon from '@mui/icons-material/Inventory'
import PeopleIcon from '@mui/icons-material/People'
import FolderZipIcon from '@mui/icons-material/FolderZip'
import { AuthContext } from '../auth/AuthContext'

const drawerWidth = 240
export default function Sidebar(){
  const [open, setOpen] = React.useState(true)
  const navigate = useNavigate(); const location = useLocation()
  const { token, setToken } = useContext(AuthContext)
  const items = [
    { text: 'Facturacion', icon: <ReceiptLongIcon/>, path: '/facturacion' },
    { text: 'Historial', icon: <HistoryIcon/>, path: '/historal' },
    { text: 'Cierres', icon: <FolderZipIcon/>, path: '/cierres' },
    { text: 'Stock', icon: <InventoryIcon/>, path: '/stock' },
    { text: 'Clientes', icon: <PeopleIcon/>, path: '/clientes' },
    { text: 'Productos', icon: <InventoryIcon/>, path: '/productos' }
  ]
  return (
    <Drawer variant="permanent" open={open} sx={{ width: open ? drawerWidth : 64, flexShrink: 0, '& .MuiDrawer-paper': { width: open ? drawerWidth : 64, boxSizing: 'border-box', transition: 'width .2s ease-in-out' } }}>
      <Toolbar sx={{ display:'flex', alignItems:'center', justifyContent:'space-between', px:2 }}>
        {open && <Typography variant="h6">FacturadorOL</Typography>}
        <IconButton onClick={()=>setOpen(s=>!s)}><MenuIcon /></IconButton>
      </Toolbar>
      <List>
        {token ? items.map(i=> (
          <ListItemButton key={i.text} selected={location.pathname===i.path} onClick={()=>navigate(i.path)} sx={{ color: '#5A3E2B', '&.Mui-selected': { backgroundColor: 'rgba(255,183,143,0.35)' } }}>
            <ListItemIcon sx={{ color: '#FF8A4B' }}>{i.icon}</ListItemIcon>
            {open && <ListItemText primary={i.text} />}
          </ListItemButton>
        )) : null}
      </List>
      <Toolbar sx={{ mt: 'auto', px:2 }}>
        {token ? <Button onClick={()=>{ setToken(null); navigate('/login') }}>Cerrar sesión</Button> : <Button onClick={()=>navigate('/login')}>Login</Button>}
      </Toolbar>
    </Drawer>
  )
}
