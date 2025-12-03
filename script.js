document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-container');

  if (!toggle || !nav) {
    console.warn('No se encontró .menu-toggle o .nav-container en el DOM.');
    return;
  }

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    // Opcional: cambiar el icono entre ☰ y ✕
    toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    toggle.textContent = nav.classList.contains('open') ? '✕' : '☰';
  });
});
