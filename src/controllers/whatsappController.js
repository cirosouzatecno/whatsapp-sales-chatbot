// Controlador para lidar com mensagens do WhatsApp (POST)
const handleWebhook = (req, res) => {
  console.log('Webhook recebido:', JSON.stringify(req.body, null, 2));
  
  // Por enquanto, apenas confirma o recebimento
  res.status(200).send('EVENT_RECEIVED');
};

// Controlador para verificação do webhook (GET)
const verifyWebhook = (req, res) => {
  console.log('Verificação de webhook solicitada');
  
  // Extrair parâmetros da query
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  
  console.log('Mode:', mode);
  console.log('Token:', token);
  console.log('Challenge:', challenge);
  
  // Por enquanto, apenas loga os dados
  res.status(200).send(challenge || 'Verificação pendente');
};

module.exports = {
  handleWebhook,
  verifyWebhook
};
