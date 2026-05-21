// 1. التحكم في ميزة الوضع الداكن والفاتح
const themeButton = document.getElementById('themeToggle');

themeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeButton.textContent = "الوضع الفاتح";
    } else {
        themeButton.textContent = "الوضع الداكن";
    }
});

// 2. التحكم في نموذج التواصل والتحقق من البيانات (Form Validation)
// 2. التحكم في نموذج التواصل وربطه بالسيرفر عبر Fetch API
const contactForm = document.getElementById('contactForm');
const feedbackMsg = document.getElementById('formFeedback');

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault(); 
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === "" || email === "" || message === "") {
        feedbackMsg.style.color = "red";
        feedbackMsg.textContent = "يرجى ملء جميع الحقول المطلوبة.";
        return;
    }

    // إرسال البيانات إلى السيرفر عبر شبكة الـ HTTP
    try {
        feedbackMsg.style.color = "orange";
        feedbackMsg.textContent = "جاري إرسال الرسالة...";

        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, message })
        });

        const data = await response.json();

        if (data.success) {
            feedbackMsg.style.color = "green";
            feedbackMsg.textContent = `شكراً لك يا ${name}. ${data.message}`;
            contactForm.reset();
        } else {
            feedbackMsg.style.color = "red";
            feedbackMsg.textContent = `خطأ: ${data.error}`;
        }
    } catch (error) {
        feedbackMsg.style.color = "red";
        feedbackMsg.textContent = "عذراً، حدثت مشكلة في الاتصال بالسيرفر.";
    }
});