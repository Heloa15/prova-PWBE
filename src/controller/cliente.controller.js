const clientes = require("../data/clientes.data");

const listar = (req, res) => {
    res.status(200).send(clientes).end();
};

const buscar = (req, res) => {
    const cpf = req.params.cpf;
    var clienteEncontrado = "Não Encontrado";

    clientes.forEach(c => {
        if (c.cpf === cpf) {
            clienteEncontrado = c;
        }
});

res.send(clienteEncontrado).end();
};

const cadastrar = (req, res) => {
    const novoCliente = req.body;

    if (!novoCliente.cpf) {
        return res.status(400).send("CPF é obrigatório!").end();
    }

    clientes.push(novoCliente);
    res.status(201).send("Cliente cadastrado com sucesso!").end();
};




module.exports = {
    listar,
    buscar,
    cadastrar,
};