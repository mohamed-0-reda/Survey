// ضع رابط الـ Web App URL الذي نسخته من جوجل شيت هنا
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzZS9G3WvGY1DtD8w1veS-mlh0VXTe08AeJX4-jbTohgI2hoKtoox-e_pXyh7XB74hS7A/exec";

document.getElementById('feedbackForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const btn = document.getElementById('submitBtn');
  // تغيير شكل الزر ليعكس حالة التحميل
  btn.innerText = 'جاري الإرسال للإدارة... ⏳';
  btn.disabled = true;

  const ratingInput = document.querySelector('input[name="rating"]:checked');

  // تجميع البيانات
  const data = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    department: document.getElementById('department').value,
    rating: ratingInput ? ratingInput.value : 'لم يتم تحديد تقييم',
    feedback: document.getElementById('feedback').value
  };

  // إرسال البيانات لجوجل شيت
  fetch(SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  .then(() => {
    // إخفاء النموذج وإظهار رسالة الشكر بنجاح
    document.getElementById('feedbackForm').style.display = 'none';
    document.querySelector('.header p').style.display = 'none';
    document.getElementById('successMsg').style.display = 'block';
  })
  .catch(error => {
    // في حالة وجود خطأ
    alert('عذراً، حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.');
    btn.innerText = 'إرسال التقييم للإدارة العليا';
    btn.disabled = false;
  });
});