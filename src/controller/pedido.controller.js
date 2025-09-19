const pedidos = require("../data/pedidos.data");
const clientes = require("../data/clientes.data");
const produtos = require("../data/produtos.data");

const listar = (req, res) => {
    res.status(200).send(pedidos).end();
};

const buscar = (req, res) => {
    const id = req.params.id;
    var pedidoEncontrado = "Não Encontrado";

    pedidos.forEach(p => {
        if (p.id === id) {
            pedidoEncontrado = p;
        }
    });
    
    res.send(pedidoEncontrado).end();
};

const cadastrar = (req, res) => {
    const { clienteCpf, produtoId, quantidade } = req.body;

    const cliente = clientes.find(c => c.cpf === clienteCpf);
    if (!cliente) return 
    res.status(404).send("Cliente não encontrado!");

    const produto = produtos.find(p => p.id === produtoId);
    if (!produto || quantidade <= 0 || quantidade > produto.quantidade) {
        return 
        res.status(400).send("Produto inválido ou estoque insuficiente.");
    }
};


module.exports = { 
    listar, 
    buscar, 
    cadastrar
};