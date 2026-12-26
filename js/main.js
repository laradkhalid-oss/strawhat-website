document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => {
  const open = nav.style.display === 'flex';
  nav.style.display = open ? '' : 'flex';
  nav.style.flexDirection = 'column';
  toggle.setAttribute('aria-expanded', String(!open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  if (window.innerWidth <= 620) nav.style.display = 'none';
}));
