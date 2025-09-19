const express = require("express");
const router = express.Router("cors");
const Clientecontroller = require("../controller/cliente.controller");

router.get("/cliente", Clientecontroller.listar);
router.get("/cliente:cpf", Clientecontroller.buscar);     
router.post("/cliente", Clientecontroller.cadastrar);    

module.exports = router;