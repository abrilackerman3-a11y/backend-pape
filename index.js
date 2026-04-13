const express = require('express');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
app.use(express.json());

// Aquí conectamos con las llaves que sacaste de Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Mensaje de bienvenida para ver que sí sirve
app.get('/', (req, res) => {
  res.send('Servidor de la Papelería de Abril funcionando');
});

// Ruta para agregar productos (Lápices, cuadernos, etc.)
app.post('/agregar-producto', async (req, res) => {
  const { nombre, precio, stock_actual, categoria, garantia } = req.body;

  const { data, error } = await supabase
    .from('PRODUCTO') // Asegúrate de que en Supabase se llame igualito
    .insert([{ nombre, precio, stock_actual, categoria, garantia }]);

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json({ mensaje: 'Producto guardado en la nube!', data });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor activo en puerto ${PORT}`));