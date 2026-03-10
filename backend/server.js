const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// خدمة الملفات الثابتة
app.use(express.static(path.join(__dirname, '..')));

// API لنموذج الاتصال
app.post('/api/contact', (req, res) => {
    const { name, email, phone, message } = req.body;
    
    if (!name || !email || !phone || !message) {
        return res.status(400).json({ 
            success: false, 
            message: 'جميع الحقول مطلوبة' 
        });
    }
    
    console.log('تم استلام رسالة جديدة:', { name, email, phone, message });
    
    res.status(200).json({ 
        success: true, 
        message: 'تم استلام رسالتك بنجاح' 
    });
});

// API للباقات
app.get('/api/packages', (req, res) => {
    const packages = [
        {
            id: 1,
            name: 'الباقة اليومية',
            price: 'XX',
            features: ['المشي مرتين يومياً', 'منطقة لعب خارجية', 'مسار الرشاقة', 'حفر حفرة في الرمل']
        },
        {
            id: 2,
            name: 'الباقة الكلاسيكية',
            price: 'XX',
            features: ['المشي 3 مرات يومياً', 'حظيرة لعب داخلية', 'منطقة للاسترخاء', 'جلسة حلاقة وتنظيف']
        },
        {
            id: 3,
            name: 'الباقة المميزة',
            price: 'XX',
            features: ['المشي 4 مرات يومياً', 'تحديثات/صور يومية', 'مساحة عشب خاصة', 'مكافآت', 'مراقبة الحيوانات الأليفة', 'التمشية في الغابات']
        }
    ];
    
    res.status(200).json(packages);
});

// API للحجز
app.post('/api/booking', (req, res) => {
    const bookingData = req.body;
    
    if (!bookingData.owner || !bookingData.dog || !bookingData.booking) {
        return res.status(400).json({ 
            success: false, 
            message: 'بيانات الحجز غير مكتملة' 
        });
    }
    
    const bookingId = 'BK' + Date.now() + Math.floor(Math.random() * 1000);
    
    console.log('تم استلام حجز جديد:', bookingId);
    
    res.status(200).json({ 
        success: true, 
        message: 'تم تأكيد الحجز بنجاح',
        bookingId: bookingId
    });
});

// تشغيل الخادم
app.listen(PORT, () => {
    console.log(`الخادم يعمل على http://localhost:${PORT}`);
});