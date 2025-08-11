import React, { useState } from 'react'
import { Paper, Typography, Grid, TextField, Box, Button, Snackbar, Alert } from '@mui/material'
import axios from 'axios'

export default function Clientes(){
  const [form, setForm] = useState({
    nombre:'', tipoDocumento:'', numeroDocumento:'', condicionIVA:'', localidad:'', provincia:'', domicilio:'', codigoPostal:'', correo:'', telefono:'', celular:''
  })
  const [snack, setSnack] = useState({open:false, msg:'', severity:'success'})

  const onChange=(k)=>(e)=>setForm(s=>({...s,[k]:e.target.value}))

  const validate = ()=>{
    if(!form.nombre) return 'El nombre es obligatorio'
    if(!form.numeroDocumento) return 'El número de documento es obligatorio'
    if(form.correo && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.correo)) return 'El correo no tiene un formato válido'
    return null
  }

  const guardar = async ()=>{
    const err = validate()
    if(err){ setSnack({open:true, msg:err, severity:'warning'}); return }
    try{
      await axios.post('/api/customers', form)
      setSnack({open:true, msg:'Cliente guardado', severity:'success'})
    }catch(err){
      setSnack({open:true, msg:'Error al guardar cliente', severity:'error'})
    }
  }

  return (
    <Paper sx={{ p:3, maxWidth:900 }} elevation={3}>
      <Typography variant="h5" gutterBottom>Clientes — Datos principales</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}><TextField label="Nombre" fullWidth value={form.nombre} onChange={onChange('nombre')} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Tipo de documento" fullWidth value={form.tipoDocumento} onChange={onChange('tipoDocumento')} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Número de documento" fullWidth value={form.numeroDocumento} onChange={onChange('numeroDocumento')} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Condición de IVA" fullWidth value={form.condicionIVA} onChange={onChange('condicionIVA')} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Localidad" fullWidth value={form.localidad} onChange={onChange('localidad')} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Provincia" fullWidth value={form.provincia} onChange={onChange('provincia')} /></Grid>
        <Grid item xs={12}><TextField label="Domicilio" fullWidth value={form.domicilio} onChange={onChange('domicilio')} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="Código postal" fullWidth value={form.codigoPostal} onChange={onChange('codigoPostal')} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="Correo" fullWidth value={form.correo} onChange={onChange('correo')} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="Teléfono" fullWidth value={form.telefono} onChange={onChange('telefono')} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Celular" fullWidth value={form.celular} onChange={onChange('celular')} /></Grid>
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
