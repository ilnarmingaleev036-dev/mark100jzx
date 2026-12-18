const stage = document.querySelector('#carStage');
const hero = document.querySelector('.hero');
let ticking = false;
function updateCar() {
  const rect = hero.getBoundingClientRect();
  const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height * .8)));
  const rotateY = -13 + progress * 26;
  const rotateX = 4 - progress * 8;
  const scale = 1 - progress * .07;
  stage.style.transform = `perspective(1200px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale}) translateY(${progress * 24}px)`;
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { window.requestAnimationFrame(updateCar); ticking = true; }
}, { passive: true });
updateCar();

const menuBtn = document.querySelector('#menuBtn');
const nav = document.querySelector('#nav');
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const revealTargets = document.querySelectorAll('.section-kicker, .intro-layout, .engine-heading, .engine-layout, .spec-title, .spec-card, .culture-content, .closing h2');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealTargets.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
