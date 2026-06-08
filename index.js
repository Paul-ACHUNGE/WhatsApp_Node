const qrcode = require('qrcode-terminal');
const { Client, LocalAuth } = require('whatsapp-web.js');
const whatsapp = new Client({
    AuthStrategy: new LocalAuth(),
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sadbox']
    }
});
//listen for various events
whatsapp.on('qr', qr => {
    qrcode.generate(qr, {
        small: true
    })
})
whatsapp.on('message', async message => {
    if (message.body === "hello" || message.body === "Hello" || message.body === "HELLOE") {
        message.reply("hello myName is Paul i'm the owner of coding")
    }
})
whatsapp.on('ready', () => {
    console.log("client is ready");
})
whatsapp.initialize();
