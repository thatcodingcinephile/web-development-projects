const $ = (s) => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu
const btn = $('.menu-btn'), menu = $('#menu');
const setMenu = (open) => { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => e.target.tagName === 'A' && setMenu(false));

// Rotating word
const words = ['Python', 'Java', 'web development', 'machine learning'];
let i = 0;
if (!still) setInterval(() => {
  $('#word').classList.add('out');
  setTimeout(() => {
    $('#word').textContent = words[++i % words.length];
    $('#word').classList.remove('out');
  }, 250);
}, 2200);

// Scroll progress bar and active nav link
const links = [...menu.querySelectorAll('a')];
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  let current;
  links.forEach((a) => { if ($(a.hash).getBoundingClientRect().top < innerHeight / 2) current = a; });
  links.forEach((a) => a.classList.toggle('active', a === current));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal sections as they enter the screen
const watcher = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('seen'); watcher.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((s) => watcher.observe(s));

// 1% better every day
$('#days').addEventListener('input', (e) => {
  const d = Number(e.target.value);
  $('#gain').textContent = (1.01 ** d).toFixed(1) + '×';
  $('#daytext').textContent = `Day ${d}` + (d === 365 ? ': one year of showing up' : '');
});

// Photo follows the pointer slightly
if (!still && matchMedia('(pointer: fine)').matches) {
  $('.hero').addEventListener('pointermove', (e) => {
    const x = (e.clientX / innerWidth - 0.5) * 18, y = (e.clientY / innerHeight - 0.5) * 18;
    $('figure').style.transform = `translate(${x}px, ${y}px)`;
  });
}

// Copy email
$('#copy').addEventListener('click', async (e) => {
  const button = e.target, email = button.dataset.email;
  try { await navigator.clipboard.writeText(email); button.textContent = 'Email copied'; }
  catch { button.textContent = email; }
});

$('#year').textContent = new Date().getFullYear();
