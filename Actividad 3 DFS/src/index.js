const express = require('express')
const { router: pedidosRouter } = require('./routes/pedidos.routes')

const app = express()
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Servidor de pedidos Listo!')
})

app.use('/pedidos', pedidosRouter)

app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000')
})
