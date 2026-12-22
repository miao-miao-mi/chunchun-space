const track = document.querySelector('#honor-track');
const previousButton = document.querySelector('.previous');
const nextButton = document.querySelector('.next');
const originalCards = [...track.querySelectorAll('[data-card]')];
const total = originalCards.length;
let position = total;
let isAnimating = false;
const closeTimers = new WeakMap();

function cloneSet() {
  return originalCards.map((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelector('.card-turner').tabIndex = -1;
    return clone;
  });
}

track.prepend(...cloneSet());
track.append(...cloneSet());

function stepSize() {
  const card = track.querySelector('.honor-card');
  const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;
  return card.getBoundingClientRect().width + gap;
}

function place(animate = true) {
  track.style.transition = animate ? 'transform .56s cubic-bezier(.22,.72,.25,1)' : 'none';
  track.style.transform = `translateX(${-position * stepSize()}px)`;
}

function move(direction) {
  if (isAnimating) return;
  isAnimating = true;
  position += direction;
  place(true);
}

track.addEventListener('transitionend', (event) => {
  if (event.target !== track) return;
  if (position >= total * 2) position = total;
  if (position < total) position = total * 2 - 1;
  place(false);
  requestAnimationFrame(() => { isAnimating = false; });
});

previousButton.addEventListener('click', () => move(-1));
nextButton.addEventListener('click', () => move(1));

function clearCloseTimer(card) {
  window.clearTimeout(closeTimers.get(card));
}

function closeAfterDelay(card) {
  clearCloseTimer(card);
  closeTimers.set(card, window.setTimeout(() => {
    if (!card.matches(':hover')) card.classList.remove('is-flipped');
  }, 2000));
}

track.addEventListener('click', (event) => {
  const turner = event.target.closest('.card-turner');
  if (!turner || turner.closest('[aria-hidden="true"]')) return;
  const card = turner.closest('[data-card]');
  originalCards.forEach((other) => {
    if (other !== card) {
      clearCloseTimer(other);
      other.classList.remove('is-flipped');
    }
  });
  card.classList.toggle('is-flipped');
  if (card.classList.contains('is-flipped') && !card.matches(':hover')) closeAfterDelay(card);
});

originalCards.forEach((card) => {
  card.addEventListener('pointerenter', () => clearCloseTimer(card));
  card.addEventListener('pointerleave', () => {
    if (card.classList.contains('is-flipped')) closeAfterDelay(card);
  });
});

window.addEventListener('resize', () => place(false));
window.addEventListener('load', () => place(false), { once: true });
place(false);
