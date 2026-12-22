document.body.classList.toggle('is-embedded', window.self !== window.top);

const titles = [
  'digital memory',
  '宇宙中的极小到极大思维导图',
  '曙光伟业',
  '浮球仪式',
  '诗词大会',
  '史铁生数字记忆网站',
  '主席竞选',
  '人格',
  '优秀班集体',
  '寻宝环游记',
  '平凡的世界',
  'GeoDB 可信机制',
  '9·11 数字档案馆',
  '毕业论文答辩',
  '职发部招新'
];
const wall = document.querySelector('#design-wall');
const wideDesigns = [1, 6, 7, 8, 9, 10, 11, 12, 13, 15];
const naturalDesigns = [14, 5];
const compactDesigns = [2, 3, 4];

function addDesign(index, layout = 'wide', container = wall) {
  const card = document.createElement('figure');
  card.className = `design-piece is-${layout}`;
  card.style.setProperty('--i', index);
  card.innerHTML = `<img src="assets/designs/design-${index}.png" alt="${titles[index - 1]}"><span>${titles[index - 1]}</span>`;
  container.append(card);
  setTimeout(() => card.classList.add('named'), 900 + index * 90);
}

wideDesigns.forEach((index) => addDesign(index, 'wide'));
naturalDesigns.forEach((index) => addDesign(index, 'natural'));
const designMosaic = document.createElement('div');
designMosaic.className = 'design-mosaic';
compactDesigns.forEach((index) => addDesign(index, 'compact', designMosaic));
wall.append(designMosaic);

const photoFiles = ['DSCF0115.JPG', 'DSCF0128.JPG', 'DSCF0155.JPG', 'DSCF0543.jpg', 'DSCF0688.jpg', 'DSCF1282.JPG', 'IMG_3129.JPG', 'IMG_3254.jpg', 'IMG_3517.JPG', 'IMG_3840.JPG', 'IMG_3952.JPG', 'IMG_4215.JPG', 'IMG_4411.JPG', 'IMG_7082.JPG', 'IMG_7380.JPG', 'IMG_7442.JPG', 'IMG_7665.JPG', 'IMG_7705.JPG', 'IMG_8471.JPG', 'IMG_8479.JPG', 'IMG_8491.JPG', 'IMG_8508.JPG', 'IMG_8534.JPG', 'IMG_8642.JPG', 'IMG_8661.JPG'];

/* The photos leave a clear center for the exhibition title. */
const photoLayout = [
  ['9%', '10%', '10.2%', '1.36', '-3deg'], ['26%', '10%', '10.2%', '1.36', '2deg'], ['43%', '10%', '10.2%', '1.36', '-2deg'], ['60%', '10%', '10.2%', '1.36', '3deg'], ['77%', '10%', '10.2%', '1.36', '-2deg'], ['94%', '10%', '9.6%', '1.36', '2deg'],
  ['8%', '30%', '10.2%', '1.36', '2deg'], ['25%', '30%', '10.2%', '1.36', '-3deg'], ['75%', '30%', '10.2%', '1.36', '3deg'], ['92%', '30%', '10.2%', '1.36', '-2deg'],
  ['8%', '50%', '10.2%', '1.36', '-2deg'], ['25%', '50%', '10.2%', '1.36', '3deg'], ['75%', '50%', '10.2%', '1.36', '-3deg'], ['92%', '50%', '10.2%', '1.36', '2deg'],
  ['8%', '70%', '10.2%', '1.36', '3deg'], ['25%', '70%', '10.2%', '1.36', '-2deg'], ['75%', '70%', '10.2%', '1.36', '2deg'], ['92%', '70%', '10.2%', '1.36', '-3deg'],
  ['9%', '90%', '10.2%', '1.36', '-2deg'], ['26%', '90%', '10.2%', '1.36', '2deg'], ['43%', '90%', '10.2%', '1.36', '-3deg'], ['60%', '90%', '10.2%', '1.36', '3deg'], ['77%', '90%', '10.2%', '1.36', '-2deg'], ['94%', '90%', '9.6%', '1.36', '2deg'],
  ['50%', '25%', '10.2%', '1.36', '-2deg']
];

const photoWall = document.querySelector('#photo-wall');
const photoSection = document.querySelector('.photo-section');
photoFiles.forEach((file, index) => {
  const [x, y, width, ratio, rotation] = photoLayout[index];
  const card = document.createElement('figure');
  card.className = 'photo';
  card.style.setProperty('--i', index + 1);
  card.style.setProperty('--x', x);
  card.style.setProperty('--y', y);
  card.style.setProperty('--w', width);
  card.style.setProperty('--ratio', ratio);
  card.style.setProperty('--r', rotation);
  card.style.setProperty('--dx', `${index % 2 ? '10px' : '-10px'}`);
  card.style.setProperty('--dy', `${index % 3 === 0 ? '14px' : '-12px'}`);
  card.style.setProperty('--dr', `${index % 2 ? '-2deg' : '2deg'}`);
  card.innerHTML = `<img src="assets/photos/${file}" alt="摄影作品 ${String(index + 1).padStart(2, '0')}" loading="lazy" decoding="async">`;
  photoWall.append(card);
});

const revealPhotography = () => photoSection.classList.add('is-visible');
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) revealPhotography(); else { const observer = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) { revealPhotography(); observer.disconnect(); } }, { threshold: .15 }); observer.observe(photoSection); }

function reportEmbeddedHeight() {
  if (window.self === window.top) return;
  const height = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
  window.parent.postMessage({ type: 'chunchun:resize', height }, '*');
}

window.addEventListener('load', () => window.setTimeout(reportEmbeddedHeight, 120));
window.addEventListener('resize', () => window.setTimeout(reportEmbeddedHeight, 80));
window.setTimeout(reportEmbeddedHeight, 360);
