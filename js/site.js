const menu = document.querySelector('#toggle');
const nav = document.querySelector('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
const slides = [...document.querySelectorAll('.slide')];
if (slides.length) {
  const labels = ['Ocean freight', 'Land transportation', 'Air freight'];
  const pause = document.querySelector('#pause');
  let current = 0;
  let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer;
  function show(offset) {
    slides[current].hidden = true;
    current = (current + offset + slides.length) % slides.length;
    slides[current].hidden = false;
    document.querySelector('#count').textContent = String(current + 1).padStart(2, '0');
    document.querySelector('#caption').textContent = labels[current];
  }
  function sync() {
    clearInterval(timer);
    if (playing && !document.hidden) timer = setInterval(() => show(1), 7000);
    pause.textContent = playing ? 'Ⅱ' : '▷';
    pause.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
  }
  pause.addEventListener('click', () => { playing = !playing; sync(); });
  document.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => {
    show(Number(button.dataset.slide)); playing = false; sync();
  }));
  document.addEventListener('visibilitychange', sync);
  sync();
}
const form = document.querySelector('#enquiry');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const message = ['Hello ANC Nextgen, I would like a freight quote.',
    'Name: ' + data.get('name'), 'Service: ' + data.get('service'),
    'From: ' + data.get('origin'), 'To: ' + data.get('destination'),
    'Cargo: ' + data.get('cargo')].join('\n');
  window.location.href = 'https://wa.me/971547469469?text=' + encodeURIComponent(message);
});
