const express = require("express");
const subcategoriaController = require("../controllers/subcategoria.controller");

const router = express.Router();

router.get(
  "/categoria/:categoriaId",
  subcategoriaController.obtenerSubcategoriasPorCategoria,
);

module.exports = router;
