// منو موبایل
const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');

menuToggle.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// Smooth Scroll بین بخش‌ها
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
        // منو موبایل بعد از کلیک بسته شود
        if(menu.classList.contains('active')){
            menu.classList.remove('active');
        }
    });
});

// اعتبارسنجی ساده فرم تماس
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    alert("پیام شما با موفقیت ارسال شد!");
    contactForm.reset();
});