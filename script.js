// Put the date you'll see each other here, e.g. '2027-02-14'
const REUNION_DATE = '2027-01-01';

const $ = id => document.getElementById(id);
const cards = [...document.querySelectorAll('.card')];
const sky = $('sky');
let current = 0;
let opened = false;

function show(i) {
  current = Math.max(0, Math.min(i, cards.length - 1));
  cards.forEach((card, n) => {
    card.classList.toggle('active', n === current);
    card.classList.toggle('past', n < current);
  });
  $('dots').innerHTML = cards.map((_, n) => `<i class="${n === current ? 'on' : ''}"></i>`).join('');
  $('prev').style.visibility = current === 0 ? 'hidden' : 'visible';
  $('next').style.visibility = current === cards.length - 1 ? 'hidden' : 'visible';
  $('next').disabled = !opened || current === cards.length - 1;
}

function addIcon(name, className, size, seconds) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', '#' + name);
  svg.appendChild(use);
  svg.setAttribute('class', className);
  svg.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 96}%;animation-duration:${seconds}s`;
  sky.appendChild(svg);
  return svg;
}

for (let i = 0; i < 28; i++) {
  const flake = addIcon('flake', 'flake', 8 + Math.random() * 14, 8 + Math.random() * 9);
  flake.style.animationDelay = `-${Math.random() * 17}s`;
}
for (let i = 0; i < 12; i++) {
  const deco = addIcon(i % 2 ? 'heart' : 'spark', 'deco', 12 + Math.random() * 14, 3 + Math.random() * 3);
  deco.style.top = `${Math.random() * 95}%`;
}

function burst() {
  for (let i = 0; i < 20; i++) {
    const heart = addIcon('heart', 'burst', 12 + Math.random() * 18, 3);
    heart.style.animationDelay = `${Math.random()}s`;
    setTimeout(() => heart.remove(), 4200);
  }
}

$('open').addEventListener('click', () => {
  if (opened) return show(1);
  opened = true;
  $('gift').classList.add('open');
  $('open').textContent = 'Read your card';
  burst();
  setTimeout(() => { if (current === 0) show(1); }, 1300);
  $('next').disabled = false;
});

$('envelope').addEventListener('click', () => {
  $('secret').classList.add('show');
  $('envelope').hidden = true;
  $('hint').hidden = true;
  $('restart').hidden = false;
  burst();
});

$('restart').addEventListener('click', () => {
  opened = false;
  $('gift').classList.remove('open');
  $('open').textContent = 'Open your surprise';
  $('secret').classList.remove('show');
  $('envelope').hidden = false;
  $('hint').hidden = false;
  $('restart').hidden = true;
  show(0);
});

$('prev').addEventListener('click', () => show(current - 1));
$('next').addEventListener('click', () => show(current + 1));
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight' && opened) show(current + 1);
});

if (REUNION_DATE) {
  const days = Math.ceil((new Date(REUNION_DATE + 'T00:00') - new Date()) / 86400000);
  $('count').textContent = days > 0
    ? ` Just a few more ${days === 1 ? 'day' : 'days'} until we meet`
    : 'Any day now';
}
show(0);