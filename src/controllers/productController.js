const { products } = require('../db/inMemoryDb');

// Obtém todos os produtos
const getAllProducts = (req, res) => {
  res.status(200).json(products);
};

// Cria um novo produto
const createProduct = (req, res) => {
  const { name, price } = req.body;

  // Validação básica
  if (!name || !price) {
    return res.status(400).json({ error: 'Nome e preço são obrigatórios' });
  }

  // Gerar novo ID (maior ID + 1)
  const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

  // Criar novo produto
  const newProduct = {
    id: newId,
    name,
    price
  };

  // Adicionar ao array
  products.push(newProduct);

  // Retornar o produto criado com status 201
  res.status(201).json(newProduct);
};

// Atualiza um produto existente
const updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;

  // Validação básica
  if (!name || !price) {
    return res.status(400).json({ error: 'Nome e preço são obrigatórios' });
  }

  // Encontrar o índice do produto
  const productIndex = products.findIndex(p => p.id === parseInt(id));

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Produto não encontrado' });
  }

  // Atualizar o produto
  products[productIndex] = {
    id: parseInt(id),
    name,
    price
  };

  res.status(200).json(products[productIndex]);
};

// Deleta um produto
const deleteProduct = (req, res) => {
  const { id } = req.params;

  // Encontrar o índice do produto
  const productIndex = products.findIndex(p => p.id === parseInt(id));

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Produto não encontrado' });
  }

  // Remover o produto do array
  products.splice(productIndex, 1);

  res.status(200).json({ message: 'Produto deletado com sucesso' });
};

module.exports = {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct
};
