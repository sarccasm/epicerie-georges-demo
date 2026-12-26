const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Menu mobile
const burger = $('.burger'), nav = $('.nav');
const setMenu = open => {
  nav.classList.toggle('ouvert', open);
  burger.setAttribute('aria-expanded', open);
  burger.textContent = open ? 'Fermer' : 'Menu';
};
burger.addEventListener('click', () => setMenu(!nav.classList.contains('ouvert')));
nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));
document.addEventListener('click', e => e.target.closest('.entete') || setMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('ouvert')) { setMenu(false); burger.focus(); }
});

// Rubrique active dans la navigation
const links = $$('.nav a[href^="#"]');
const spy = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
  const link = links.find(a => a.hash === '#' + target.id);
  if (isIntersecting) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
}), { rootMargin: '-45% 0px -54%' });
links.forEach(a => spy.observe($(a.hash)));

// Filtres de la carte
const cats = $$('.cat'), filters = $$('.filtres button');
filters.forEach(b => b.addEventListener('click', () => {
  filters.forEach(x => x.setAttribute('aria-pressed', x === b));
  cats.forEach(c => { c.hidden = b.dataset.cat !== 'tout' && c.id !== b.dataset.cat; });
  const n = $$('.cat:not([hidden]) .plat').length;
  $('#etat').textContent = `${b.textContent} : ${n} suggestions affichées`;
}));

// Galerie agrandie
const box = $('dialog'), shots = $$('.galerie button');
let current = 0;
const show = i => {
  current = (i + shots.length) % shots.length;
  const img = $('img', shots[current]);
  $('img', box).src = shots[current].dataset.grand;
  $('img', box).alt = img.alt;
  $('p', box).textContent = img.alt;
};
shots.forEach((b, i) => b.addEventListener('click', () => { show(i); box.showModal(); }));
$('.prec', box).addEventListener('click', () => show(current - 1));
$('.suiv', box).addEventListener('click', () => show(current + 1));
$('.fermer', box).addEventListener('click', () => box.close());
box.addEventListener('click', e => e.target === box && box.close());
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});
