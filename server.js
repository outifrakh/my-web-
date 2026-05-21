const express = require('express');
const path = require('path');
const app = express();

// قراءة المنفذ الديناميكي من البيئة السحابية أو استخدام 3000 محلياً
const PORT = process.env.PORT || 3000;

// برمجيات وسيطة لقراءة البيانات القادمة من المتصفح
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// جعل السيرفر يعرض ملفات الموقع (HTML, CSS, JS) تلقائياً
app.use(express.static(__dirname));

// مصفوفة مؤقتة في الذاكرة لحفظ الرسائل
let messagesDatabase = [];

// 1. مسار عرض الصفحة الرئيسية
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. مسار استقبال بيانات نموذج التواصل (API Endpoint)
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    // فحص أمني سريع للخلفية
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, error: "جميع الحقول مطلوبة!" });
    }

    // حفظ الرسالة مع إضافة توقيت وصولها
    const newMessage = {
        name,
        email,
        message,
        receivedAt: new Date()
    };
    
    messagesDatabase.push(newMessage);

    // طباعة الرسالة في Terminal السيرفر لرؤيتها فوراً
    console.log("📥 رسالة جديدة مستلمة:", newMessage);

    // الرد على المتصفح بنجاح العملية
    res.status(200).json({ success: true, message: "تم استقبال رسالتك وحفظها في السيرفر بنجاح!" });
});

// تشغيل السيرفر على المنفذ المتغير
app.listen(PORT, () => {
    console.log(`🚀 السيرفر يعمل الآن بنجاح على المنفذ: ${PORT}`);
});