import React, { useState } from 'react'
import { Paper, Typography, Grid, TextField, Box, Button, Snackbar, Alert } from '@mui/material'
import axios from 'axios'

export default function Productos(){
  const [form, setForm] = useState({ nombre:'', sku:'', precio:'', stock:'' })
  const [snack, setSnack] = useState({open:false,msg:'',severity:'success'})

  const onChange=(k)=>(e)=>setForm(s=>({...s,[k]:e.target.value}))

  const guardar = async ()=>{
    if(!form.nombre) { setSnack({open:true,msg:'El nombre es obligatorio',severity:'warning'}); return }
    try{
      await axios.post('/api/products', form)
      setSnack({open:true,msg:'Producto guardado',severity:'success'})
    }catch(err){
      setSnack({open:true,msg:'Error al guardar producto',severity:'error'})
    }
  }

  return (
    <Paper sx={{ p:3, maxWidth:900 }} elevation={3}>
      <Typography variant="h5" gutterBottom>Productos</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}><TextField label="Nombre" fullWidth value={form.nombre} onChange={onChange('nombre')} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="SKU" fullWidth value={form.sku} onChange={onChange('sku')} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Precio" fullWidth value={form.precio} onChange={onChange('precio')} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Stock" fullWidth value={form.stock} onChange={onChange('stock')} /></Grid>
      </Grid>

      <Box sx={{ mt:3, display:'flex', gap:2 }}>
        <Button variant="contained" onClick={guardar}>Guardar</Button>
        <Button variant="outlined" onClick={()=>setForm({})}>Cancelar</Button>
      </Box>

      <Snackbar open={snack.open} autoHideDuration={4000} onClose={()=>setSnack(s=>({...s,open:false}))}>
        <Alert severity={snack.severity}>{snack.msg}</Alert>
      </Snackbar>
    </Paper>
  )
}
