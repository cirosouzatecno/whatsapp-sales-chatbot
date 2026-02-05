const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { initializeWhatsAppClient } = require('./services/whatsappService');
const productRoutes = require('./api/productRoutes');

// Configurar variáveis de ambiente
dotenv.config();

// Criar instância do Express
const app = express();

// Configurar middleware CORS
app.use(cors());

// Configurar middleware para JSON
app.use(express.json());

// Rota principal
app.get('/', (req, res) => {
  res.json({ status: 'API is running' });
});

// Rotas de produtos
app.use('/api/products', productRoutes);

// Inicializar o cliente do WhatsApp
initializeWhatsAppClient();

// Iniciar o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
