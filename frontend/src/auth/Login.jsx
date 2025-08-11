import React, { useState, useContext } from 'react';
import axios from 'axios';
import { Box, Button, Paper, Snackbar, TextField, Typography, Alert } from '@mui/material';
import { AuthContext } from './AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'info' });
  const { setToken } = useContext(AuthContext);
  const navigate = useNavigate();

  const onChange = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const submit = async () => {
    if (!form.username || !form.password) {
      setSnack({
        open: true,
        msg: 'Usuario y contraseña son obligatorios',
        severity: 'warning',
      });
      return;
    }

    try {
      const res = await axios.post('/api/auth/login', form);
      setToken(res.data.token);
      setSnack({ open: true, msg: 'Login correcto', severity: 'success' });
      navigate('/facturacion');
    } catch (e) {
      setSnack({
        open: true,
        msg: e.response?.data?.message || 'Error de login',
        severity: 'error',
      });
    }
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 420, mx: 'auto', mt: 8 }} elevation={3}>
      <Typography variant="h5" gutterBottom>
        Iniciar sesión
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Usuario"
          value={form.username}
          onChange={onChange('username')}
          fullWidth
        />
        <TextField
          type="password"
          label="Contraseña"
          value={form.password}
          onChange={onChange('password')}
          fullWidth
        />
        <Button variant="contained" onClick={submit}>
          Entrar
        </Button>
      </Box>
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
      >
        <Alert severity={snack.severity}>{snack.msg}</Alert>
      </Snackbar>
    </Paper>
  );
}
