const settings = require("../settings");
async function aliveCommand(sock, chatId, message) {
    try {
        const message1 = `*🤖 نايت بوت يعمل!* \n\n` +
                       `*الإصدار:* ${settings.version}\n` +
                       `*الحالة:* متصل\n` +
                       `*الوضع:* عام\n\n` +
                       `*🌟 المزايا:* \n` +
                       `• إدارة المجموعات\n` +
                       `• حماية الروابط\n` +
                       `• أوامر الترفيه\n` +
                       `• والمزيد!\n\n` +
                       `اكتب *.مساعدة* لعرض جميع الأوامر`;

        await sock.sendMessage(chatId, {
            text: message1,
            contextInfo: {
                forwardingScore: 999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                    newsletterJid: '120363161513685998@newsletter',
                    newsletterName: 'KnightBot MD',
                    serverMessageId: -1
                }
            }
        }, { quoted: message });
    } catch (error) {
        console.error('Error in alive command:', error);
        await sock.sendMessage(chatId, { text: 'Bot is alive and running!' }, { quoted: message });
    }
}

module.exports = aliveCommand;