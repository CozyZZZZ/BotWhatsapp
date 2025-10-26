const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', qr => {
    console.log('📱 Escanea este QR con tu WhatsApp (Dispositivos vinculados > Vincular dispositivo)');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ Bot conectado a WhatsApp');
});

client.on('group_participants_update', async (update) => {
    try {
        // Si alguien fue añadido al grupo
        if (update.action === 'add') {
            const chat = await client.getChatById(update.id.remote);
            const newMember = update.participants[0];
            const contact = await client.getContactById(newMember);

            // Mensaje de bienvenida
            const mensajeBienvenida = `👋 ¡Bienvenido/a @${contact.number}!  
Te damos la bienvenida al clan **𝐆𝐥𝐚𝐜𝐢𝐞𝐫 𝐁𝐞𝐚𝐤𝐬 ❄🪽**.  
Por favor, rellena la siguiente ficha para presentarte con los demás miembros: 👇`;

            // Ficha del clan
            const fichaTexto = `
𝓕𝓲𝓬𝓱𝓪 𝓭𝓮𝓵 𝓬𝓵𝓪𝓷  
𝐆𝐥𝐚𝐜𝐢𝐞𝐫 𝐁𝐞𝐚𝐤𝐬 ❄🪽

• 𝐍𝐨𝐦𝐛𝐫𝐞 :  
• ⁠𝐄𝐝𝐚𝐝 :  
• ⁠𝐔𝐬𝐮𝐚𝐫𝐢𝐨 𝐝𝐞 𝐑𝐨𝐛𝐥𝐨𝐱 :  
( con foto de tu avatar )  
• 𝐉𝐮𝐞𝐠𝐨 𝐟𝐚𝐯𝐨𝐫𝐢𝐭𝐨 :  
• ⁠𝐌𝐞 𝐜𝐨𝐦𝐩𝐫𝐨𝐦𝐞𝐭𝐨 𝐚 𝐬𝐞𝐫 𝐮𝐧𝐚 𝐩𝐞𝐫𝐬𝐨𝐧𝐚 𝐚𝐜𝐭𝐢𝐯𝐚 :

❄🪽`;

            // Envía primero el mensaje de bienvenida
            await chat.sendMessage(mensajeBienvenida, { mentions: [contact] });

            // Luego envía la ficha con un pequeño retraso (para que no se vean pegados)
            setTimeout(async () => {
                await chat.sendMessage(fichaTexto);
                console.log(`✅ Ficha enviada a ${contact.number}`);
            }, 1500); // 1.5 segundos de espera

            console.log(`👋 Se envió mensaje de bienvenida a ${contact.number}`);
        }
    } catch (err) {
        console.error('❌ Error al enviar mensaje de bienvenida:', err);
    }
});

client.initialize();

require('./server');
