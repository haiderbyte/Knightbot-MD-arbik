const aliases = {
    'مساعدة': '.help',
    'قائمة': '.menu',
    'الأوامر': '.list',
    'الاوامر': '.list',
    'بوت': '.bot',
    'بنج': '.ping',
    'حالة': '.alive',
    'نطق': '.tts',
    'مالك': '.owner',
    'نكتة': '.joke',
    'اقتباس': '.quote',
    'حقيقة': '.fact',
    'طقس': '.weather',
    'أخبار': '.news',
    'اخبار': '.news',
    'ملصق_متحرك': '.attp',
    'كلمات_أغنية': '.lyrics',
    'كرة_التوقعات': '.8ball',
    'معلومات_المجموعة': '.groupinfo',
    'المشرفون': '.staff',
    'مشرفين': '.admins',
    'عرض_مرة': '.vv',
    'عرض_مرة_خاص': '.vv2',
    'ترجم': '.trt',
    'لقطة_شاشة': '.ss',
    'معرف': '.jid',
    'رابط_مباشر': '.url',
    'المستودع': '.github',
    'مصدر_البوت': '.repo',

    'حظر': '.ban',
    'رفع_الحظر': '.unban',
    'ترقية': '.promote',
    'خفض_الرتبة': '.demote',
    'كتم': '.mute',
    'فك_الكتم': '.unmute',
    'حذف': '.delete',
    'طرد': '.kick',
    'التحذيرات': '.warnings',
    'تحذير': '.warn',
    'منع_الروابط': '.antilink',
    'منع_الألفاظ': '.antibadword',
    'منع_الالفاظ': '.antibadword',
    'مسح': '.clear',
    'منشن': '.tag',
    'منشن_الجميع': '.tagall',
    'منشن_الأعضاء': '.tagnotadmin',
    'منشن_الاعضاء': '.tagnotadmin',
    'منشن_مخفي': '.hidetag',
    'دردشة_آلية': '.chatbot',
    'دردشة_الية': '.chatbot',
    'تجديد_الرابط': '.resetlink',
    'منع_المنشن': '.antitag',
    'ترحيب': '.welcome',
    'توديع': '.goodbye',
    'منع_البوتات': '.antibot',
    'وصف_المجموعة': '.setgdesc',
    'اسم_المجموعة': '.setgname',
    'صورة_المجموعة': '.setgpp',
    'حالة_المجموعة': '.groupstatus',

    'وضع_البوت': '.mode',
    'مسح_الجلسة': '.clearsession',
    'استعادة_المحذوف': '.antidelete',
    'تنظيف_الملفات': '.cleartmp',
    'تحديث': '.update',
    'الإعدادات': '.settings',
    'الاعدادات': '.settings',
    'صورة_البوت': '.setpp',
    'تفاعل_تلقائي': '.autoreact',
    'حالة_تلقائية': '.autostatus',
    'حفظ_الحالة': '.savestatus',
    'كتابة_تلقائية': '.autotyping',
    'قراءة_تلقائية': '.autoread',
    'منع_المكالمات': '.anticall',
    'حظر_الخاص': '.pmblocker',
    'تعيين_المنشن': '.setmention',
    'المنشن': '.mention',
    'سودو': '.sudo',
    'اقتران': '.pair',

    'ملصق': '.sticker',
    'تحويل_الملصق': '.simage',
    'ضبابية': '.blur',
    'إزالة_الخلفية': '.removebg',
    'ازالة_الخلفية': '.removebg',
    'تحسين_الصورة': '.remini',
    'قص': '.crop',
    'ملصق_تيليجرام': '.tgsticker',
    'ميم': '.meme',
    'إنشاء_ملصق': '.take',
    'انشاء_ملصق': '.take',
    'دمج_الإيموجي': '.emojimix',
    'دمج_الايموجي': '.emojimix',

    'انستغرام': '.instagram',
    'قصص_انستغرام': '.igs',
    'قصص_انستغرام_مع_رابط': '.igsc',
    'فيسبوك': '.facebook',
    'تويتر': '.twitter',
    'تيك_توك': '.tiktok',
    'سبوتيفاي': '.spotify',
    'تشغيل': '.play',
    'أغنية': '.song',
    'اغنية': '.song',
    'فيديو': '.video',
    'فيديو_يوتيوب': '.ytmp4',
    'ذكاء': '.ai',
    'شات_جي_بي_تي': '.gpt',
    'جيميني': '.gemini',
    'تخيل': '.imagine',
    'فلوكس': '.flux',
    'سورا': '.sora',

    'مدح': '.compliment',
    'إهانة': '.insult',
    'اهانة': '.insult',
    'غزل': '.flirt',
    'شخصية': '.character',
    'إهدار': '.waste',
    'اهدار': '.waste',
    'توافق': '.ship',
    'معجب': '.simp',
    'غباء': '.stupid',
    'لعبة_إكس_أو': '.tictactoe',
    'لعبة_اكس_او': '.tictactoe',
    'إكس_أو': '.ttt',
    'اكس_او': '.ttt',
    'حركة': '.move',
    'أعلى_الأعضاء': '.topmembers',
    'اعلى_الاعضاء': '.topmembers',
    'شنق': '.hangman',
    'خمن': '.guess',
    'مسابقة': '.trivia',
    'إجابة': '.answer',
    'اجابة': '.answer',
    'حقيقة_أم_جرأة': '.truth',
    'حقيقة_ام_جرأة': '.truth',
    'جرأة': '.dare',
    'جرأة_لعبة': '.dare',

    'معدني': '.metallic',
    'جليد': '.ice',
    'ثلج': '.snow',
    'مبهر': '.impressive',
    'مصفوفة': '.matrix',
    'ضوء': '.light',
    'نيون': '.neon',
    'شيطان': '.devil',
    'أرجواني': '.purple',
    'ارجواني': '.purple',
    'رعد': '.thunder',
    'أوراق': '.leaves',
    'اوراق': '.leaves',
    '١٩١٧': '.1917',
    'أرينا': '.arena',
    'ارينا': '.arena',
    'هاكر': '.hacker',
    'رمل': '.sand',
    'بلاكبينك': '.blackpink',
    'خلل': '.glitch',
    'نار': '.fire',

    'ليلة_سعيدة': '.goodnight',
    'قصيدة': '.shayari',
    'يوم_الورد': '.roseday',
    'حفظ': '.savestatus',
    'نقطة': '.move',
    'استسلام': '.surrender',

    'قلب': '.heart',
    'مثير': '.horny',
    'دائرة': '.circle',
    'ألوان': '.lgbt',
    'الوان': '.lgbt',
    'شرطة': '.lolice',
    'بطاقة_المعجب': '.simpcard',
    'بطاقة_تونكاوا': '.tonikawa',
    'هذا_غبي': '.its-so-stupid',
    'غبي_جداً': '.itssostupid',
    'غبي_جدا': '.iss',
    'بطاقة_اسم': '.namecard',
    'اقتباس_اوجواي': '.oogway',
    'اقتباس_اوجواي٢': '.oogway2',
    'تغريدة': '.tweet',
    'تعليق_يوتيوب': '.ytcomment',
    'رفيق': '.comrade',
    'مثلي': '.gay',
    'زجاج': '.glass',
    'سجن': '.jail',
    'ناجح': '.passed',
    'غاضب': '.triggered',

    'أنمي': '.animu',
    'انمي': '.animu',
    'عض': '.nom',
    'بوكيمون': '.poke',
    'بكاء': '.cry',
    'قبلة': '.kiss',
    'ربت': '.pat',
    'عناق': '.hug',
    'غمزة': '.wink',
    'كف': '.facepalm',
    'وجه_الكف': '.face-palm',
    'لولي': '.loli',
    'اقتباس_أنمي': '.animuquote',
    'اقتباس_انمي': '.animuquote',

    'فطائر': '.pies',
    'الصين': '.china',
    'اندونيسيا': '.indonesia',
    'اليابان': '.japan',
    'كوريا': '.korea',
    'الهند': '.india',
    'ماليزيا': '.malaysia',
    'تايلاند': '.thailand',
    'تحديث_البوت': '.update'
};

const phraseTranslations = [
    ['An error occurred while processing your message.', 'حدث خطأ أثناء معالجة رسالتك.'],
    ['Bot Connected Successfully!', 'تم الاتصال بالبوت بنجاح!'],
    ['Status: Online and Ready!', 'الحالة: متصل وجاهز!'],
    ['Only owner/sudo can use this command', 'يمكن للمالك أو المساعد فقط استخدام هذا الأمر'],
    ['Only bot owner can use this command', 'يمكن لمالك البوت فقط استخدام هذا الأمر'],
    ['Only group admins can use this command', 'يمكن لمشرفي المجموعة فقط استخدام هذا الأمر'],
    ['Please make the bot an admin first', 'يرجى ترقية البوت إلى مشرف أولاً'],
    ['Please make the bot an admin', 'يرجى ترقية البوت إلى مشرف'],
    ['This command can only be used in groups', 'لا يمكن استخدام هذا الأمر إلا داخل المجموعات'],
    ['This command can only be used by the owner', 'يمكن لمالك البوت فقط استخدام هذا الأمر'],
    ['You are banned from using the bot', 'تم حظرك من استخدام البوت'],
    ['Failed to', 'تعذر'],
    ['Please specify', 'يرجى تحديد'],
    ['Please provide', 'يرجى إدخال'],
    ['Please mention', 'يرجى منشن'],
    ['Please reply', 'يرجى الرد'],
    ['Please', 'يرجى'],
    ['Only', 'فقط'],
    ['This', 'هذا'],
    ['Public', 'عام'],
    ['Private', 'خاص'],
    ['Invalid', 'غير صالح'],
    ['Usage:', 'الاستخدام:'],
    ['Usage', 'الاستخدام'],
    ['Success', 'تم بنجاح'],
    ['Successfully', 'تم بنجاح'],
    ['enabled', 'مفعل'],
    ['disabled', 'معطل'],
    ['Enabled', 'مفعل'],
    ['Disabled', 'معطل'],
    ['Status', 'الحالة'],
    ['Owner', 'المالك'],
    ['Admin', 'المشرف'],
    ['Admins', 'المشرفون'],
    ['Group', 'المجموعة'],
    ['group', 'المجموعة'],
    ['User', 'المستخدم'],
    ['user', 'المستخدم'],
    ['Bot', 'البوت'],
    ['Pong!', '🏓 بونغ! البوت يعمل.'],
    ['Direct messages are blocked', 'الرسائل الخاصة محظورة'],
    ['Private messages are blocked', 'الرسائل الخاصة محظورة'],
    ['Current bot mode:', 'الوضع الحالي للبوت:'],
    ['public', 'عام'],
    ['private', 'خاص'],
    ['ON', 'تشغيل'],
    ['OFF', 'إيقاف'],
    ['warn', 'تحذير'],
    ['kick', 'طرد'],
];

function arabicizeText(text) {
    if (typeof text !== 'string' || !text.trim()) return text;
    let result = text;
    for (const [english, arabic] of phraseTranslations) {
        result = result.split(english).join(arabic);
    }
    return result;
}

const wrappedSockets = new WeakSet();

function installArabicInterface(sock) {
    if (!sock || wrappedSockets.has(sock)) return sock;
    const originalSendMessage = sock.sendMessage.bind(sock);
    sock.sendMessage = async function (jid, content, options) {
        if (content && typeof content === 'object' && typeof content.text === 'string') {
            content = { ...content, text: arabicizeText(content.text) };
        }
        if (content && typeof content === 'object' && typeof content.caption === 'string') {
            content = { ...content, caption: arabicizeText(content.caption) };
        }
        return originalSendMessage(jid, content, options);
    };
    wrappedSockets.add(sock);
    return sock;
}

function normalizeArabicCommand(text) {
    const trimmed = text.trim();
    const hasPrefix = trimmed.startsWith('.');
    const commandText = hasPrefix ? trimmed.slice(1).trim() : trimmed;
    const [word, ...args] = commandText.split(/\s+/);
    const english = aliases[word];

    if (!english) return trimmed;

    const command = english.slice(1);
    const options = args.map((arg) => {
        if (['تشغيل', 'تفعيل'].includes(arg)) return 'on';
        if (['إيقاف', 'ايقاف', 'تعطيل'].includes(arg)) return 'off';
        if (command === 'mode' && arg === 'عام') return 'public';
        if (command === 'mode' && arg === 'خاص') return 'private';
        if (command === 'autostatus' && arg === 'تفاعل') return 'react';
        if (command === 'antibot' && arg === 'تحذير') return 'warn';
        if (command === 'antibot' && arg === 'طرد') return 'kick';
        if (command === 'pmblocker' && arg === 'حالة') return 'status';
        if (command === 'pmblocker' && arg === 'تعيين_رسالة') return 'setmsg';
        return arg;
    });

    return `${english}${options.length ? ` ${options.join(' ')}` : ''}`;
}

module.exports = { normalizeArabicCommand, aliases, arabicizeText, installArabicInterface };
