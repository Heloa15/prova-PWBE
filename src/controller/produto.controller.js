const produtos = require("../data/produtos.data");

const listar = (req, res) => {
    res.status(200).send(produtos).end();
};

const buscar = (req, res) => {
    const id = req.params.id;
    var produtoEncontrado = " Não Encontrado";

    produtos.forEach(p => {
        if (p.id === id) produtoEncontrado = p;
    });

    res.send(produtoEncontrado).end();
};

const cadastrar = (req, res) => {
    const novoProduto = req.body;
    produtos => (novoProduto);
    res.status(201).send("Produto cadastrado com sucesso!").end();
};

const apagar = (req, res) => {
    const id = parseInt(req.params.id);
    var indice = -1;

    produtos.forEach((p, index) => {
        if (p.id === id) indice = index;
    });

    if (indice === -1) res.status(404).end();
    else {
        produtos.splice(indice, 1);
        res.status(204).end();
    }
};




module.exports = { 
    listar, 
    buscar, 
    cadastrar, 
    apagar 
};
