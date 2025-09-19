const express = require("express");
const router = express.Router("cors");
const Pedidocontroller = require("../controller/pedido.controller");

router.get("/pedido", Pedidocontroller.listar);  
router.get("/pedido:id", Pedidocontroller.buscar);      
router.post("/pedido", Pedidocontroller.cadastrar);     
module.exports = router;