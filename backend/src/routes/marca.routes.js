const express = require("express");

const marcaController = require("../controllers/marca.controller");

const router = express.Router();

router.get("/home", marcaController.obtenerMarcasHome);
router.get("/", marcaController.obtenerMarcasPaginadas);

module.exports = router;
