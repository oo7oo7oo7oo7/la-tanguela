// ---------- Pestañas de la carta ----------
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel).classList.add('active');
  });
});

// ---------- Cerrar el menú móvil al pulsar un enlace ----------
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => {
  const navToggle = document.getElementById('navToggle');
  if (navToggle) navToggle.checked = false;
}));