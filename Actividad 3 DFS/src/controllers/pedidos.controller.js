const PedidosRepository = require('../repositories/pedidos.repository')

class PedidosController {
  constructor() {
    this.repository = new PedidosRepository()
  }

  getAll(req, res) {
    res.json(this.repository.findAll())
  }

  getById(req, res) {
    const id = Number(req.params.id)
    const pedido = this.repository.findById(id)

    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' })
    }

    res.json(pedido)
  }

  create(req, res) {
    const { producto, cantidad } = req.body

    if (!producto || cantidad <= 0) {
      return res.status(400).json({
        mensaje: 'Producto válido y cantidad mayor a 0 son obligatorios'
      })
    }

    const nuevoPedido = {
      producto,
      cantidad,
      estado: 'pendiente'
    }

    const pedidoCreado = this.repository.create(nuevoPedido)
    res.status(201).json(pedidoCreado)
  }

  update(req, res) {
    const id = Number(req.params.id)
    const pedido = this.repository.findById(id)

    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' })
    }

    if (pedido.estado !== 'pendiente') {
      return res.status(400).json({
        mensaje: 'No se puede modificar un pedido confirmado o cancelado'
      })
    }

    const { estado } = req.body

    if (!['confirmado', 'cancelado'].includes(estado)) {
      return res.status(400).json({
        mensaje: 'Estado inválido'
      })
    }

    pedido.estado = estado
    this.repository.update(pedido)

    res.json(pedido)
  }

  delete(req, res) {
    const id = Number(req.params.id)
    const pedido = this.repository.findById(id)

    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' })
    }

    if (pedido.estado !== 'pendiente') {
      return res.status(400).json({
        mensaje: 'Solo se pueden eliminar pedidos pendientes'
      })
    }

    this.repository.delete(id)
    res.json({ mensaje: 'Pedido eliminado correctamente' })
  }
}

module.exports = new PedidosController()
