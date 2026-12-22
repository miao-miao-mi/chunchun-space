const frames = [...document.querySelectorAll('.page-frame iframe')];

function fitFrame(frame) {
  try {
    const doc = frame.contentDocument;
    if (!doc) return;
    const height = Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight, window.innerHeight);
    frame.style.height = `${height}px`;
  } catch {
    frame.style.height = '100svh';
  }
}

frames.forEach((frame) => {
  frame.addEventListener('load', () => {
    fitFrame(frame);
    window.setTimeout(() => fitFrame(frame), 800);
  });
});
window.addEventListener('resize', () => frames.forEach(fitFrame));

window.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'chunchun:resize' || !Number.isFinite(data.height)) return;
  const frame = frames.find((item) => item.contentWindow === event.source);
  if (frame) frame.style.height = `${Math.max(data.height, window.innerHeight)}px`;
});

const menuButton = document.querySelector('.menu-toggle');
const menuList = document.querySelector('.menu-list');
const menuItems = [...document.querySelectorAll('.menu-item')];

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuList.classList.toggle('is-open', !isOpen);
});

menuList?.addEventListener('click', (event) => {
  const link = event.target.closest('.menu-item');
  if (!link) return;
  menuItems.forEach((item) => item.classList.toggle('is-active', item === link));
  if (window.matchMedia('(max-width: 760px)').matches) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuList.classList.remove('is-open');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menuList?.classList.contains('is-open')) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuList.classList.remove('is-open');
  menuButton.focus();
});
