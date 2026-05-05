const express = require('express');
const ProductoModel = require('./ProductoModel');

const app = express();
app.use(express.json());

// GET: Listar productos con enumeración visual
app.get('/productos', async (req, res) => {
    try {
        const productos = await ProductoModel.listar();
        const listaEnumerada = productos.map((prod, index) => ({
            indice: index + 1,
            ...prod
        }));
        res.json({
            total: listaEnumerada.length,
            inventario: listaEnumerada
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST: Crear producto con nombre automático (Producto 1, Producto 2...)
app.post('/productos', async (req, res) => {
    try {
        const productosActuales = await ProductoModel.listar();
        const siguienteNumero = productosActuales.length + 1;

        const datosAuto = {
            ...req.body,
            nombre: `producto ${siguienteNumero}`
        };

        const nuevo = await ProductoModel.crear(datosAuto);
        res.status(201).json({
            mensaje: "✅ producto creado con éxito",
            producto: nuevo
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT: Actualizar producto
app.put('/productos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const actualizado = await ProductoModel.actualizar(id, req.body);
        res.json({
            mensaje: "🔄 se actualizo el producto",
            id: id,
            datos: actualizado
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE: Eliminar producto
app.delete('/productos/:id', async (req, res) => {
    try {
        await ProductoModel.eliminar(req.params.id);
        res.json({ mensaje: "🗑️ Producto eliminado", id: req.params.id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});