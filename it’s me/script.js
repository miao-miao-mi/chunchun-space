const cards = [...document.querySelectorAll('.memory-card')];
const timelineYears = [...document.querySelectorAll('.timeline [data-year]')];

function arrangeCards(selectedCard) {
  const selectedIndex = cards.indexOf(selectedCard);
  const spread = window.innerWidth <= 680 ? 42 : 76;
  cards.forEach((card, index) => {
    const offset = index - selectedIndex;
    const distance = Math.abs(offset);
    card.style.setProperty('--x', `${offset * spread}%`);
    card.style.setProperty('--angle', `${offset * 8}deg`);
    card.style.setProperty('--lift', `${distance * 17}px`);
    card.style.setProperty('--stack', String(Math.max(1, 10 - distance)));
    card.classList.toggle('is-distant', distance > 2);
  });
}

function updateTimeline(card) {
  timelineYears.forEach((year) => {
    year.classList.toggle('active', year.dataset.year === card.dataset.year);
  });
}

function selectCard(card) {
  const wasSelected = card.classList.contains('selected');
  cards.forEach((item) => {
    if (item !== card) item.classList.remove('selected', 'flipped');
  });
  card.classList.add('selected');
  if (wasSelected) {
    card.classList.toggle('flipped');
  } else {
    card.classList.remove('flipped');
    arrangeCards(card);
    updateTimeline(card);
  }
}

cards.forEach((card) => {
  card.addEventListener('click', () => selectCard(card));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectCard(card);
    }
  });
});

const initialCard = cards.find((card) => card.classList.contains('selected')) || cards[0];
arrangeCards(initialCard);
updateTimeline(initialCard);
window.addEventListener('resize', () => {
  arrangeCards(cards.find((card) => card.classList.contains('selected')) || cards[0]);
});

const flowerItems = [...document.querySelectorAll('.flower-item')];
const flowerField = document.querySelector('.flower-field');

function closeFlower(item) {
  item.classList.remove('opened');
  item.querySelector('.flower-button').setAttribute('aria-expanded', 'false');
}

function openFlower(item) {
  flowerItems.forEach((other) => {
    if (other !== item) closeFlower(other);
  });
  item.classList.add('opened');
  item.querySelector('.flower-button').setAttribute('aria-expanded', 'true');
}

flowerItems.forEach((item) => {
  const button = item.querySelector('.flower-button');
  button.addEventListener('click', () => {
    if (item.classList.contains('opened')) closeFlower(item);
    else openFlower(item);
  });
  button.addEventListener('pointerenter', () => {
    if (window.matchMedia('(hover: hover)').matches) openFlower(item);
  });
  item.querySelector('.flower-close').addEventListener('click', (event) => {
    event.stopPropagation();
    closeFlower(item);
  });
});

flowerField.addEventListener('pointermove', (event) => {
  const card = flowerField.querySelector('.flower-item.opened .flower-card');
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty('--mouse-x', `${((event.clientX - box.left) / box.width) * 100}%`);
  card.style.setProperty('--mouse-y', `${((event.clientY - box.top) / box.height) * 100}%`);
});
