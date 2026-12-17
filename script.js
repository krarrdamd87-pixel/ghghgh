
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');

if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', function () {
        // إضافة أو إزالة كلاس show لإظهار وإخفاء القائمة
        mainNav.classList.toggle('show');
    });
}

// 2. التحقق من نموذج الاتصال (Form Validation)
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm && formMessage) {
    contactForm.addEventListener('submit', function (event) {
        // منع إعادة تحميل الصفحة عند الإرسال
        event.preventDefault();

        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();

        if (name === '' || email === '') {
            formMessage.style.color = '#c53030';
            formMessage.textContent = 'يرجى ملء جميع الحقول المطلوبة.';
            return;
        }

        // إظهار رسالة نجاح
        formMessage.style.color = '#2f855a';
        formMessage.textContent = 'شكراً لك يا ' + name + '! تم استلام رسالتك بنجاح.';

        // تفريغ الحقول بعد الإرسال
        contactForm.reset();
    });
}
