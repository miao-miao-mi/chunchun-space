const whale = document.querySelector('.floating-whale');
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateWhalePosition() {
  const pageScroll = window.parent === window ? window.scrollY : window.parent.scrollY;
  document.documentElement.style.setProperty('--page-shift', `${Math.min(pageScroll * -0.035, 44)}px`);
}

if (whale && !motionQuery.matches) {
  updateWhalePosition();
  window.parent.addEventListener('scroll', updateWhalePosition, { passive: true });
}
