const photos = [
  "photos/memory-01.webp",\n  "photos/memory-02.webp",\n  "photos/memory-03.webp",\n  "photos/memory-04.jpg",\n  "photos/memory-05.webp",\n  "photos/memory-06.webp",\n  "photos/memory-07.webp",\n  "photos/memory-08.webp",\n  "photos/memory-09.webp",\n  "photos/memory-10.webp",\n  "photos/memory-11.webp"
];
const gallery = document.getElementById('gallery');
photos.forEach((src, index) => {
  const card = document.createElement('button');
  card.className = 'photo-card';
  card.type = 'button';
  card.setAttribute('aria-label', `Open memory ${index + 1}`);
  const img = document.createElement('img');
  img.src = src;
  img.alt = `Khushboo memory ${index + 1}`;
  img.loading = 'lazy';
  card.appendChild(img);
  card.addEventListener('click', () => {
    document.getElementById('lightboxImage').src = src;
    document.getElementById('lightbox').classList.add('show');
  });
  gallery.appendChild(card);
});
const modal = document.getElementById('surpriseModal');
function openModal() { modal.classList.add('show'); }
function closeModal() { modal.classList.remove('show'); }
document.getElementById('openSurprise').addEventListener('click', openModal);
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('modalDone').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if(e.target === modal) closeModal(); });
document.getElementById('wishButton').addEventListener('click', () => {
  document.getElementById('wishResult').textContent = 'Your wish is on its way to the universe. Keep shining! ✨';
  confetti();
});
document.getElementById('lightboxClose').addEventListener('click', () => document.getElementById('lightbox').classList.remove('show'));
document.getElementById('lightbox').addEventListener('click', e => {
  if(e.target.id === 'lightbox') e.currentTarget.classList.remove('show');
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape') {
    closeModal();
    document.getElementById('lightbox').classList.remove('show');
  }
});
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if(entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
function confetti() {
  const symbols = ['✦','✧','♡','✺'];
  for(let i=0;i<28;i++) {
    const s=document.createElement('span');
    s.className='sparkle';
    s.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    s.style.left=Math.random()*100+'vw';
    s.style.bottom='-20px';
    s.style.fontSize=(12+Math.random()*16)+'px';
    s.style.animationDuration=(3+Math.random()*3)+'s';
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),6500);
  }
}
setInterval(() => {
  const s=document.createElement('span');
  s.className='sparkle';
  s.textContent='✦';
  s.style.left=Math.random()*100+'vw';
  s.style.bottom='-20px';
  s.style.fontSize='12px';
  document.body.appendChild(s);
  setTimeout(()=>s.remove(),5200);
},900);
