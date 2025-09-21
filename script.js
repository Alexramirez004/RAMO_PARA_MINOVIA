// script.js
document.addEventListener('DOMContentLoaded', () => {
  const ramo = document.querySelector('.ramo');
  window.addEventListener('scroll', () => {
    const rect = ramo.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      ramo.style.animation = 'aparecer 2s forwards';
    }
  });
});
