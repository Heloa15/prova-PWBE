const express = require("express");
const router = express.Router("cors");
const Produtocontroller = require("../controller/produto.controller");

router.get("/produto", Produtocontroller.listar);    
router.get("/produto:id", Produtocontroller.buscar);      
router.post("/produto", Produtocontroller.cadastrar);   

module.exports = router;
