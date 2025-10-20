const navBtn = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');

navBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
  navBtn.classList.toggle('active');
});

// Efek smooth scroll ke setiap section
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: 'smooth'
      });
    }
    nav.classList.remove('open'); // Tutup nav setelah klik
  });
});
