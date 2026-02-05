const express = require('express');
const router = express.Router();
const whatsappController = require('../controllers/whatsappController');

// Rota POST para receber mensagens do WhatsApp
router.post('/webhook', whatsappController.handleWebhook);

// Rota GET para verificação inicial da API do WhatsApp
router.get('/webhook', whatsappController.verifyWebhook);

module.exports = router;
