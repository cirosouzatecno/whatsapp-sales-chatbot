import { useState, useEffect } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { FaEdit, FaTrash, FaTimes } from 'react-icons/fa';
import './ProductManager.css';

const API_URL = 'http://localhost:3000/api/products';

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    price: ''
  });
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Buscar produtos ao carregar o componente
  useEffect(() => {
    fetchProducts();
  }, []);

  // Função para buscar produtos da API
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setProducts(response.data);
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
      toast.error('Erro ao buscar produtos');
    } finally {
      setLoading(false);
    }
  };

  // Atualizar estado do formulário
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Enviar novo produto
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.price) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }

    try {
      const newProduct = {
        name: formData.name,
        price: parseFloat(formData.price)
      };

      const response = await axios.post(API_URL, newProduct);
      
      // Adicionar o novo produto à lista
      setProducts([...products, response.data]);
      
      // Limpar o formulário
      setFormData({
        name: '',
        price: ''
      });

      toast.success('Produto adicionado com sucesso!');
    } catch (error) {
      console.error('Erro ao adicionar produto:', error);
      toast.error('Erro ao adicionar produto');
    }
  };

  // Abrir modal de edição
  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  // Fechar modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  // Atualizar produto no modal
  const handleModalInputChange = (e) => {
    const { name, value } = e.target;
    setEditingProduct({
      ...editingProduct,
      [name]: value
    });
  };

  // Salvar alterações do produto
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!editingProduct.name || !editingProduct.price) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }

    try {
      const updatedData = {
        name: editingProduct.name,
        price: parseFloat(editingProduct.price)
      };

      const response = await axios.put(`${API_URL}/${editingProduct.id}`, updatedData);
      
      // Atualizar a lista de produtos
      setProducts(products.map(p => p.id === editingProduct.id ? response.data : p));
      
      closeModal();
      toast.success('Produto atualizado com sucesso!');
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      toast.error('Erro ao atualizar produto');
    }
  };

  // Deletar produto
  const handleDelete = async (productId) => {
    if (!window.confirm('Tem certeza que deseja deletar este produto?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${productId}`);
      
      // Remover o produto da lista
      setProducts(products.filter(p => p.id !== productId));
      
      toast.success('Produto deletado com sucesso!');
    } catch (error) {
      console.error('Erro ao deletar produto:', error);
      toast.error('Erro ao deletar produto');
    }
  };

  return (
    <div className="container">
      <Toaster position="top-right" />
      
      <h1>Gerenciador de Produtos</h1>

      {/* Formulário */}
      <div className="form-section">
        <h2>Adicionar Novo Produto</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nome do Produto:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Digite o nome do produto"
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Preço:</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="Digite o preço"
              step="0.01"
            />
          </div>

          <button type="submit" className="btn-submit">
            Adicionar Produto
          </button>
        </form>
      </div>

      {/* Tabela de Produtos */}
      <div className="products-section">
        <h2>Produtos</h2>
        {loading ? (
          <p>Carregando produtos...</p>
        ) : products.length === 0 ? (
          <p>Nenhum produto encontrado</p>
        ) : (
          <table className="products-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Preço</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>R$ {product.price.toFixed(2)}</td>
                  <td className="actions">
                    <button 
                      className="btn-edit" 
                      onClick={() => handleEdit(product)}
                      title="Editar produto"
                    >
                      <FaEdit />
                    </button>
                    <button 
                      className="btn-delete" 
                      onClick={() => handleDelete(product.id)}
                      title="Deletar produto"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal de Edição */}
      {isModalOpen && editingProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Editar Produto</h2>
              <button className="btn-close" onClick={closeModal}>
                <FaTimes />
              </button>
            </div>
            
            <form onSubmit={handleUpdate}>
              <div className="form-group">
                <label htmlFor="edit-name">Nome do Produto:</label>
                <input
                  type="text"
                  id="edit-name"
                  name="name"
                  value={editingProduct.name}
                  onChange={handleModalInputChange}
                  placeholder="Digite o nome do produto"
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-price">Preço:</label>
                <input
                  type="number"
                  id="edit-price"
                  name="price"
                  value={editingProduct.price}
                  onChange={handleModalInputChange}
                  placeholder="Digite o preço"
                  step="0.01"
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={closeModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn-save">
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManager;
