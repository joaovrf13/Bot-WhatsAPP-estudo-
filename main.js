const { Client,NoAuth	 } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
	    authStrategy: new NoAuth()
});

client.on('ready', () => {
    console.log('Client is ready!');
});

client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});



client.on('message_create', message => {
	if (message.body === '!Lixo') {
		message.reply('Atlético Mineiro');
	}
});


client.initialize();


