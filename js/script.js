// ===================== IntersectionObserver لتأثير fade-up =====================
const cards = document.querySelectorAll('.product-card');

const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
      entry.target.style.transition = 'all 0.6s ease-out';
    }
  });
}, observerOptions);

cards.forEach(card => observer.observe(card));






// ===================== حركة الشعار عند تحريك الماوس =====================
const logoImg = document.querySelector('.main-header .logo img');
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 25; 
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  logoImg.style.transform = `rotateX(${y}deg) rotateY(${x}deg) scale(1.05)`;
});

document.addEventListener('mouseleave', () => {
  logoImg.style.transform = 'rotateX(0) rotateY(0) scale(1)';
});


// ===================== Quick Order Modal & EmailJS =====================
const orderModal = document.getElementById('orderModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalSpecs = document.getElementById('modalSpecs');
const modalPrice = document.getElementById('modalPrice');
const inputProductTitle = document.getElementById('inputProductTitle');
const inputProductPrice = document.getElementById('inputProductPrice');
const inputProductSpecs = document.getElementById('inputProductSpecs');
const orderForm = document.getElementById('orderForm');
const orderMessage = document.getElementById('orderMessage');
const modalCloseBtns = document.querySelectorAll('.modal-close');

function openOrderModal(product) {
  modalImage.src = product.img || 'assets/images/laptop1.jpg';
  modalImage.alt = product.title || 'منتج';
  modalTitle.textContent = product.title || '';
  modalSpecs.textContent = product.specs || '';
  modalPrice.textContent = product.price || '';
  inputProductTitle.value = product.title || '';
  inputProductPrice.value = product.price || '';
  inputProductSpecs.value = product.specs || '';
  orderMessage.textContent = '';
  orderForm.reset();
  orderModal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
  orderModal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

modalCloseBtns.forEach(btn => btn.addEventListener('click', closeOrderModal));
orderModal.addEventListener('click', (e) => { 
  if (e.target === orderModal) closeOrderModal(); 
});

// ربط أزرار الشراء
document.querySelectorAll('.buy-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const product = {
      title: btn.dataset.title || btn.closest('.product-card')?.querySelector('h3')?.innerText || 'منتج Lamar',
      specs: btn.dataset.specs || btn.closest('.product-card')?.querySelector('p')?.innerText || '',
      price: btn.dataset.price || btn.closest('.product-card')?.querySelector('.price')?.innerText || '',
      img: btn.dataset.img || btn.closest('.product-card')?.querySelector('img')?.src || 'assets/images/laptop1.jpg'
    };
    openOrderModal(product);
  });
});

// ===================== EmailJS =====================
const EMAILJS_PUBLIC_KEY = '9eUy2RlySPcWrsdxc'; 
const EMAILJS_SERVICE_ID = 'service_abh3379';       
const EMAILJS_TEMPLATE_ID = 'template_abc123';

// تحميل المكتبة
(function loadEmailJS(){
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/emailjs-com@2.6.4/dist/email.min.js';
  s.onload = () => {
      emailjs.init(EMAILJS_PUBLIC_KEY);
      console.log('EmailJS loaded and initialized');
  };
  document.head.appendChild(s);
})();




// إرسال الطلب
orderForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  orderMessage.textContent = 'جاري إرسال الطلب...';
  
  const payload = {
    product_title: inputProductTitle.value,
    product_price: inputProductPrice.value,
    product_specs: inputProductSpecs.value,
    name: orderForm.name.value,
    phone: orderForm.phone.value,
    email: orderForm.email.value,
    address: orderForm.address.value,
    time: new Date().toLocaleString()
  };

  console.log('Payload to send:', payload);

  try {
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, payload);
    orderMessage.style.color = '#8ef58e';
    orderMessage.textContent = 'تم إرسال الطلب بنجاح. سنتواصل معك قريبًا.';
    setTimeout(closeOrderModal, 1400);
  } catch (err) {
    console.error('EmailJS error:', err);
    orderMessage.style.color = '#ffd1d1';
    orderMessage.textContent = 'فشل الإرسال عبر EmailJS. يمكنك إرسال رسالة عبر واتساب.';
  }
});



