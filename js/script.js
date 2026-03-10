
// ===== إدارة حجم الخط (إمكانية الوصول) =====
document.addEventListener('DOMContentLoaded', function() {
    const body = document.body;
    const increaseBtn = document.getElementById('increase-font');
    const decreaseBtn = document.getElementById('decrease-font');
    const resetBtn = document.getElementById('reset-font');
    
    // التحقق من وجود الأزرار
    if (increaseBtn && decreaseBtn && resetBtn) {
        // تكبير الخط
        increaseBtn.addEventListener('click', function() {
            body.classList.remove('small-font');
            body.classList.add('large-font');
        });
        
        // تصغير الخط
        decreaseBtn.addEventListener('click', function() {
            body.classList.remove('large-font');
            body.classList.add('small-font');
        });
        
        // إعادة الخط إلى الحجم الافتراضي
        resetBtn.addEventListener('click', function() {
            body.classList.remove('large-font', 'small-font');
        });
    }
    
    // ===== القائمة المتنقلة =====
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
    
    // ===== نموذج الاتصال القديم =====
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                message: document.getElementById('message').value
            };
            
            if (validateForm(formData)) {
                showFormMessage('تم إرسال رسالتك بنجاح. سنتواصل معك قريباً!', 'success');
                contactForm.reset();
            } else {
                showFormMessage('الرجاء ملء جميع الحقول بشكل صحيح', 'error');
            }
        });
    }
    
    function validateForm(data) {
        for (let key in data) {
            if (!data[key] || data[key].trim() === '') {
                return false;
            }
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            return false;
        }
        return true;
    }
    
    function showFormMessage(message, type) {
        if (formMessage) {
            formMessage.textContent = message;
            formMessage.className = 'form-message ' + type;
            
            setTimeout(() => {
                formMessage.style.display = 'none';
                setTimeout(() => {
                    formMessage.style.display = '';
                    formMessage.className = 'form-message';
                }, 300);
            }, 5000);
        }
    }
    
    // ===== تأثيرات التمرير =====
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .package-card, .feature-item');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    const elementsToAnimate = document.querySelectorAll('.service-card, .package-card, .feature-item');
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.5s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();
    
    // ===== روابط نشطة =====
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});

// ===== نظام الحجز المتقدم (كود جديد منفصل) =====
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    const selectedPackage = document.getElementById('selectedPackage');
    const additionalServices = document.getElementById('additionalServices');
    const checkIn = document.getElementById('checkIn');
    const checkOut = document.getElementById('checkOut');
    const bookingMessage = document.getElementById('bookingMessage');
    
    if (!bookingForm) return; // لو ما في نموذج حجز، ما يعمل شيء
    
    // تعيين الحد الأدنى للتواريخ
    if (checkIn) {
        const today = new Date().toISOString().split('T')[0];
        checkIn.min = today;
        checkIn.value = today;
        
        checkIn.addEventListener('change', function() {
            if (checkOut) {
                checkOut.min = this.value;
                checkOut.value = this.value;
            }
            updateBookingSummary();
        });
    }
    
    if (checkOut) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        checkOut.min = tomorrow.toISOString().split('T')[0];
        checkOut.value = tomorrow.toISOString().split('T')[0];
    }
    
    // عرض الخدمات الإضافية
    if (selectedPackage) {
        selectedPackage.addEventListener('change', function() {
            if (this.value && this.value !== 'custom') {
                additionalServices.style.display = 'block';
            } else {
                additionalServices.style.display = 'none';
            }
            updateBookingSummary();
        });
    }
    
    // تحديث الملخص
    const formInputs = bookingForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('change', updateBookingSummary);
        input.addEventListener('keyup', updateBookingSummary);
    });
    
    function updateBookingSummary() {
        const summary = document.getElementById('bookingSummary');
        if (!summary) return;
        
        const ownerName = document.getElementById('ownerName')?.value;
        const dogName = document.getElementById('dogName')?.value;
        const dogBreed = document.getElementById('dogBreed')?.value;
        const dogAge = document.getElementById('dogAge')?.value;
        const packageVal = document.getElementById('selectedPackage')?.value;
        
        if (ownerName && dogName && dogBreed && dogAge && packageVal) {
            let duration = 0;
            if (checkIn?.value && checkOut?.value) {
                const start = new Date(checkIn.value);
                const end = new Date(checkOut.value);
                duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
            }
            
            document.getElementById('summaryOwner').textContent = ownerName;
            document.getElementById('summaryDog').textContent = dogName;
            document.getElementById('summaryBreed').textContent = dogBreed;
            
            const ageText = {
                '0-1': 'أقل من سنة',
                '1-3': '1 - 3 سنوات',
                '3-7': '3 - 7 سنوات',
                '7+': 'أكثر من 7 سنوات'
            };
            document.getElementById('summaryAge').textContent = ageText[dogAge] || dogAge;
            document.getElementById('summaryDuration').textContent = duration || '___';
            
            const packageText = {
                'daily': 'الباقة اليومية',
                'classic': 'الباقة الكلاسيكية',
                'premium': 'الباقة المميزة',
                'custom': 'باقة مخصصة'
            };
            document.getElementById('summaryPackage').textContent = packageText[packageVal] || packageVal;
            
            let pricePerDay = 0;
            switch(packageVal) {
                case 'daily': pricePerDay = 50; break;
                case 'classic': pricePerDay = 80; break;
                case 'premium': pricePerDay = 120; break;
                default: pricePerDay = 0;
            }
            
            const totalPrice = pricePerDay * duration;
            document.getElementById('summaryPrice').textContent = totalPrice > 0 ? `$${totalPrice}` : 'سيتم الاتصال لتحديد السعر';
            
            summary.style.display = 'block';
        } else {
            summary.style.display = 'none';
        }
    }
    
    // تقديم النموذج
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const bookingData = {
            owner: {
                name: document.getElementById('ownerName')?.value,
                phone: document.getElementById('ownerPhone')?.value,
                email: document.getElementById('ownerEmail')?.value,
                address: document.getElementById('ownerAddress')?.value
            },
            dog: {
                name: document.getElementById('dogName')?.value,
                age: document.getElementById('dogAge')?.value,
                breed: document.getElementById('dogBreed')?.value,
                size: document.getElementById('dogSize')?.value,
                gender: document.querySelector('input[name="dogGender"]:checked')?.value,
                specialNeeds: document.getElementById('specialNeeds')?.value
            },
            booking: {
                checkIn: document.getElementById('checkIn')?.value,
                checkOut: document.getElementById('checkOut')?.value,
                package: document.getElementById('selectedPackage')?.value,
                extraServices: []
            }
        };
        
        document.querySelectorAll('input[name="extraService"]:checked').forEach(service => {
            bookingData.booking.extraServices.push(service.value);
        });
        
        if (validateBookingData(bookingData)) {
            sendBookingData(bookingData);
        } else {
            showBookingMessage('الرجاء ملء جميع الحقول المطلوبة', 'error');
        }
    });
    
    function validateBookingData(data) {
        return data.owner.name && 
               data.owner.phone && 
               data.owner.email && 
               data.dog.name && 
               data.dog.age && 
               data.dog.breed && 
               data.dog.size && 
               data.dog.gender && 
               data.booking.checkIn && 
               data.booking.checkOut && 
               data.booking.package;
    }
    
    function sendBookingData(data) {
        showBookingMessage('جاري إرسال الحجز...', 'info');
        
        fetch('http://localhost:3000/api/booking', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                showBookingSuccess(data, result.bookingId);
                bookingForm.reset();
            } else {
                showBookingMessage(result.message || 'حدث خطأ في إرسال الحجز', 'error');
            }
        })
        .catch(error => {
            console.error('خطأ:', error);
            showBookingMessage('حدث خطأ في الاتصال بالخادم', 'error');
        });
    }
    
    function showBookingMessage(message, type) {
        if (bookingMessage) {
            bookingMessage.innerHTML = message;
            bookingMessage.className = 'booking-message ' + type;
            bookingMessage.style.display = 'block';
            
            if (type !== 'success') {
                setTimeout(() => {
                    bookingMessage.style.display = 'none';
                }, 5000);
            }
        }
    }
    
    function showBookingSuccess(data, bookingId) {
        if (bookingMessage) {
            const duration = Math.ceil((new Date(data.booking.checkOut) - new Date(data.booking.checkIn)) / (1000 * 60 * 60 * 24));
            
            bookingMessage.innerHTML = `
                <div style="text-align: center; padding: 20px;">
                    <i class="fas fa-check-circle" style="font-size: 4rem; color: #28a745; margin-bottom: 15px;"></i>
                    <h3 style="color: #155724; margin-bottom: 20px;">✅ تم تأكيد الحجز بنجاح!</h3>
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; text-align: right;">
                        <p><strong>🔖 رقم الحجز:</strong> #${bookingId}</p>
                        <p><strong>👤 صاحب الكلب:</strong> ${data.owner.name}</p>
                        <p><strong>🐕 اسم الكلب:</strong> ${data.dog.name}</p>
                        <p><strong>📅 تاريخ الوصول:</strong> ${new Date(data.booking.checkIn).toLocaleDateString('ar-EG')}</p>
                        <p><strong>📅 تاريخ المغادرة:</strong> ${new Date(data.booking.checkOut).toLocaleDateString('ar-EG')}</p>
                        <p><strong>⏱️ مدة الإقامة:</strong> ${duration} يوم</p>
                        <p><strong>📦 الباقة:</strong> ${getPackageName(data.booking.package)}</p>
                    </div>
                    <p style="margin-top: 20px; color: #666;">سيتم إرسال التأكيد إلى بريدك الإلكتروني: ${data.owner.email}</p>
                    <button onclick="window.print()" class="btn btn-secondary" style="margin-top: 15px;">
                        <i class="fas fa-print"></i> طباعة التفاصيل
                    </button>
                </div>
            `;
            bookingMessage.className = 'booking-message success';
            bookingMessage.style.display = 'block';
        }
    }
    
    function getPackageName(packageCode) {
        const packages = {
            'daily': 'الباقة اليومية',
            'classic': 'الباقة الكلاسيكية',
            'premium': 'الباقة المميزة',
            'custom': 'باقة مخصصة'
        };
        return packages[packageCode] || packageCode;
    }
});