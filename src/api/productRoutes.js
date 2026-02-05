const express = require('express');
const router = express.Router();
const { getAllProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');

// Rota GET para listar todos os produtos
router.get('/', getAllProducts);

// Rota POST para criar um novo produto
router.post('/', createProduct);

// Rota PUT para atualizar um produto
router.put('/:id', updateProduct);

// Rota DELETE para deletar um produto
router.delete('/:id', deleteProduct);

module.exports = router;
