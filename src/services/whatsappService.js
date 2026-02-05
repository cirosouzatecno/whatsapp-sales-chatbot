const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Função para inicializar o cliente do WhatsApp
const initializeWhatsAppClient = () => {
  // Criar nova instância do cliente
  const client = new Client();

  // Listener para o QR code
  client.on('qr', (qr) => {
    console.log('QR Code recebido! Escaneie com seu WhatsApp:');
    qrcode.generate(qr, { small: true });
  });

  // Listener para quando o cliente estiver pronto
  client.on('ready', () => {
    console.log('Cliente do WhatsApp está pronto!');
  });

  // Listener para mensagens recebidas
  client.on('message', (message) => {
    console.log(`Mensagem de ${message.from}: ${message.body}`);
    
    // Responder à mensagem
    message.reply('Você disse: ' + message.body);
  });

  // Inicializar o cliente
  client.initialize();
};

module.exports = { initializeWhatsAppClient };
