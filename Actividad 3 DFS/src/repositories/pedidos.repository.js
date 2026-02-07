class PedidosRepository {
  constructor() {
    this.pedidos = []
    this.nextId = 1
  }

  findAll() {
    return this.pedidos
  }

  findById(id) {
    return this.pedidos.find(p => p.id === id)
  }

  create(pedido) {
    pedido.id = this.nextId++
    this.pedidos.push(pedido)
    return pedido
  }

  update(pedido) {
    const index = this.pedidos.findIndex(p => p.id === pedido.id)
    this.pedidos[index] = pedido
    return pedido
  }

  delete(id) {
    this.pedidos = this.pedidos.filter(p => p.id !== id)
  }
}

module.exports = PedidosRepository
