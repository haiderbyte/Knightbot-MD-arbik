const fs = require('fs');

function readJsonSafe(path, fallback) {
    try {
        const txt = fs.readFileSync(path, 'utf8');
        return JSON.parse(txt);
    } catch (_) {
        return fallback;
    }
}

const isOwnerOrSudo = require('../lib/isOwner');

async function settingsCommand(sock, chatId, message) {
    try {
        const senderId = message.key.participant || message.key.remoteJid;
        const isOwner = await isOwnerOrSudo(senderId, sock, chatId);
        
        if (!message.key.fromMe && !isOwner) {
            await sock.sendMessage(chatId, { text: 'يمكن لمالك البوت فقط استخدام هذا الأمر!' }, { quoted: message });
            return;
        }

        const isGroup = chatId.endsWith('@g.us');
        const dataDir = './data';

        const mode = readJsonSafe(`${dataDir}/messageCount.json`, { isPublic: true });
        const autoStatus = readJsonSafe(`${dataDir}/autoStatus.json`, { enabled: false });
        const autoread = readJsonSafe(`${dataDir}/autoread.json`, { enabled: false });
        const autotyping = readJsonSafe(`${dataDir}/autotyping.json`, { enabled: false });
        const pmblocker = readJsonSafe(`${dataDir}/pmblocker.json`, { enabled: false });
        const anticall = readJsonSafe(`${dataDir}/anticall.json`, { enabled: false });
        const userGroupData = readJsonSafe(`${dataDir}/userGroupData.json`, {
            antilink: {}, antibadword: {}, welcome: {}, goodbye: {}, chatbot: {}, antitag: {}
        });
        const autoReaction = Boolean(userGroupData.autoReaction);

        // Per-group features
        const groupId = isGroup ? chatId : null;
        const antilinkOn = groupId ? Boolean(userGroupData.antilink && userGroupData.antilink[groupId]) : false;
        const antibadwordOn = groupId ? Boolean(userGroupData.antibadword && userGroupData.antibadword[groupId]) : false;
        const welcomeOn = groupId ? Boolean(userGroupData.welcome && userGroupData.welcome[groupId]) : false;
        const goodbyeOn = groupId ? Boolean(userGroupData.goodbye && userGroupData.goodbye[groupId]) : false;
        const chatbotOn = groupId ? Boolean(userGroupData.chatbot && userGroupData.chatbot[groupId]) : false;
        const antitagCfg = groupId ? (userGroupData.antitag && userGroupData.antitag[groupId]) : null;

        const lines = [];
        lines.push('*إعدادات البوت*');
        lines.push('');
        lines.push(`• الوضع: ${mode.isPublic ? 'عام' : 'خاص'}`);
        lines.push(`• الحالة التلقائية: ${autoStatus.enabled ? 'تشغيل' : 'إيقاف'}`);
        lines.push(`• القراءة التلقائية: ${autoread.enabled ? 'تشغيل' : 'إيقاف'}`);
        lines.push(`• الكتابة التلقائية: ${autotyping.enabled ? 'تشغيل' : 'إيقاف'}`);
        lines.push(`• حظر الخاص: ${pmblocker.enabled ? 'تشغيل' : 'إيقاف'}`);
        lines.push(`• منع المكالمات: ${anticall.enabled ? 'تشغيل' : 'إيقاف'}`);
        lines.push(`• التفاعل التلقائي: ${autoReaction ? 'تشغيل' : 'إيقاف'}`);
        if (groupId) {
            lines.push('');
            lines.push(`المجموعة: ${groupId}`);
            if (antilinkOn) {
                const al = userGroupData.antilink[groupId];
                lines.push(`• منع الروابط: تشغيل (الإجراء: حذف)`);
            } else {
                lines.push('• منع الروابط: إيقاف');
            }
            if (antibadwordOn) {
                const ab = userGroupData.antibadword[groupId];
                lines.push(`• منع الألفاظ السيئة: تشغيل (الإجراء: حذف)`);
            } else {
                lines.push('• منع الألفاظ السيئة: إيقاف');
            }
            lines.push(`• الترحيب: ${welcomeOn ? 'تشغيل' : 'إيقاف'}`);
            lines.push(`• الوداع: ${goodbyeOn ? 'تشغيل' : 'إيقاف'}`);
            lines.push(`• الدردشة الآلية: ${chatbotOn ? 'تشغيل' : 'إيقاف'}`);
            if (antitagCfg && antitagCfg.enabled) {
                lines.push(`• منع المنشن: تشغيل (الإجراء: حذف)`);
            } else {
                lines.push('• منع المنشن: إيقاف');
            }
        } else {
            lines.push('');
            lines.push('ملاحظة: ستظهر إعدادات المجموعة عند استخدام الأمر داخل مجموعة.');
        }

        await sock.sendMessage(chatId, { text: lines.join('\n') }, { quoted: message });
    } catch (error) {
        console.error('Error in settings command:', error);
        await sock.sendMessage(chatId, { text: 'Failed to read settings.' }, { quoted: message });
    }
}

module.exports = settingsCommand;


