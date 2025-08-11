import React, { useState } from 'react'
import { Box, TextField, Grid, Button, Paper, Typography, Snackbar, Alert } from '@mui/material'
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'
import axios from 'axios'

export default function Facturacion(){
  const [date, setDate] = useState(dayjs())
  const [cliente, setCliente] = useState({ doc:'', nombre:'', direccion:'' })
  const [items, setItems] = useState(Array.from({length:6}, ()=>({concept:'', qty:'', price:''})))
  const [snack, setSnack] = useState({open:false, msg:'', severity:'success'})

  const onChange = (k) => (e) => setCliente(s=>({...s,[k]: e.target.value}))
  const onItemChange = (i, k) => (e) => {
    const copy = [...items]
    copy[i] = {...copy[i], [k]: e.target.value}
    setItems(copy)
  }

  const validate = ()=>{
    if(!cliente.nombre) return 'Nombre del cliente es obligatorio'
    if(items.every(it=>!it.concept)) return 'Agregá al menos una línea en el detalle'
    return null
  }

  const cobrar = async () => {
    const err = validate()
    if(err){ setSnack({open:true, msg:err, severity:'warning'}); return }
    try{
      const payload = { date: date.toISOString(), customer: cliente, lineItems: items.filter(it=>it.concept) }
      await axios.post('/api/invoices', payload)
      setSnack({open:true, msg:'Factura registrada', severity:'success'})
    }catch(e){
      setSnack({open:true, msg:'Error al cobrar', severity:'error'})
    }
  }

  return (
    <Paper sx={{ p:3, maxWidth: 1100 }} elevation={3}>
      <Typography variant="h5" gutterBottom>Facturación</Typography>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker label="Fecha" value={date} onChange={(v)=>setDate(v)} slotProps={{ textField: { fullWidth: true } }} />
      </LocalizationProvider>

      <Box sx={{ mt:2, display:'flex', gap:2 }}>
        <TextField label="CUIT/CUIL/DNI" value={cliente.doc} onChange={onChange('doc')} fullWidth />
        <TextField label="Nombre" value={cliente.nombre} onChange={onChange('nombre')} fullWidth />
        <TextField label="Dirección" value={cliente.direccion} onChange={onChange('direccion')} fullWidth />
      </Box>

      <Box sx={{ mt:3 }}>
        <Typography variant="subtitle1">Detalle</Typography>
        <Grid container spacing={1} sx={{ mt:1 }}>
          {items.map((it, idx)=> (
            <Grid key={idx} item xs={12} sx={{ display:'flex', gap:1 }}>
              <TextField fullWidth placeholder={`Concepto`} value={it.concept} onChange={onItemChange(idx,'concept')} />
              <TextField sx={{ width:120 }} placeholder={`Cantidad`} value={it.qty} onChange={onItemChange(idx,'qty')} />
              <TextField sx={{ width:140 }} placeholder={`Precio`} value={it.price} onChange={onItemChange(idx,'price')} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ mt:3, display:'flex', gap:2 }}>
        <Button variant="contained" color="primary" onClick={cobrar}>Cobrar</Button>
        <Button variant="outlined" onClick={()=>{ setCliente({}); setItems(Array.from({length:6}, ()=>({concept:'', qty:'', price:''}))) }}>Cancelar</Button>
      </Box>

      <Snackbar open={snack.open} autoHideDuration={4000} onClose={()=>setSnack(s=>({...s,open:false}))}>
        <Alert severity={snack.severity}>{snack.msg}</Alert>
      </Snackbar>
    </Paper>
  )
}
