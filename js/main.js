// ===== F4 Forever Four - Main JS =====

// Mobile Nav Toggle
function toggleNav() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('open');
}

// Close nav on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// Donation Amount Buttons
function setAmount(val) {
  document.getElementById('d-amount').value = val;
  document.querySelectorAll('.amount-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

// Donation Form Submit
function submitDonate(e) {
  e.preventDefault();
  const name = document.getElementById('d-name').value.trim();
  const amount = document.getElementById('d-amount').value;
  showToast(`Thank you, ${name}! Your donation of Rs ${parseInt(amount).toLocaleString('en-IN')} has been received.`);
  e.target.reset();
  document.getElementById('d-amount').value = 1000;
}

// Contact Form Submit
function submitContact(e) {
  e.preventDefault();
  const name = document.getElementById('c-name').value.trim();
  showToast(`Thank you, ${name}! We will get back to you within 48 hours.`);
  e.target.reset();
}

// Toast Notification
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed; bottom: 2rem; right: 2rem; z-index: 999;
    background: #7C3AED; color: white;
    padding: 1rem 1.4rem; border-radius: 14px;
    font-family: Inter, sans-serif; font-size: 0.92rem;
    box-shadow: 0 8px 32px rgba(124,58,237,0.35);
    max-width: 340px; line-height: 1.5;
    animation: slideIn 0.3s ease;
  `;

  const style = document.createElement('style');
  style.textContent = `@keyframes slideIn { from { opacity:0; transform: translateY(16px); } to { opacity:1; transform: translateY(0); } }`;
  document.head.appendChild(style);

  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.4s';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// Scroll: nav shadow
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 20) {
    nav.style.boxShadow = '0 2px 24px rgba(124,58,237,0.10)';
  } else {
    nav.style.boxShadow = 'none';
  }
});
