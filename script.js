const colors = ['#ff5da2','#ffd166','#3fd6ff','#7b2ff7','#ff8c42','#4ade80'];

function launchConfetti(){
  for(let i=0;i<80;i++){
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random()*100 + 'vw';
    c.style.background = colors[Math.floor(Math.random()*colors.length)];
    c.style.animationDuration = (2.5 + Math.random()*2.5) + 's';
    c.style.animationDelay = (Math.random()*1.5) + 's';
    c.style.width = (6 + Math.random()*6) + 'px';
    c.style.height = (10 + Math.random()*8) + 'px';
    document.querySelector('.stage').appendChild(c);
    setTimeout(()=>c.remove(), 6000);
  }
}

function launchBalloons(){
  for(let i=0;i<12;i++){
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.left = (5 + Math.random()*90) + 'vw';
    b.style.background = colors[Math.floor(Math.random()*colors.length)];
    b.style.animationDuration = (7 + Math.random()*5) + 's';
    b.style.animationDelay = (Math.random()*3) + 's';
    document.querySelector('.stage').appendChild(b);
    setTimeout(()=>b.remove(), 14000);
  }
}

// ----- 10 second countdown before revealing the wish -----
let secondsLeft = 10;
const countdownEl = document.getElementById('countdown');
const countdownNumberEl = document.getElementById('countdownNumber');
const mainContentEl = document.getElementById('mainContent');

const countdownTimer = setInterval(() => {
  secondsLeft--;
  if(secondsLeft > 0){
    countdownNumberEl.textContent = secondsLeft;
    countdownNumberEl.style.animation = 'none';
    void countdownNumberEl.offsetWidth; // restart the tick animation
    countdownNumberEl.style.animation = '';
  } else {
    clearInterval(countdownTimer);
    countdownEl.style.display = 'none';
    mainContentEl.classList.add('reveal');

    // Kick off the celebration once the wish is revealed
    launchConfetti();
    launchBalloons();
    setInterval(()=>{ if(Math.random()<0.4) launchConfetti(); }, 3000);
    bgMusic.play().catch(() => {
      const startOnInteraction = () => {
        bgMusic.play().catch(()=>{});
        document.removeEventListener('click', startOnInteraction);
        document.removeEventListener('touchstart', startOnInteraction);
      };
      document.addEventListener('click', startOnInteraction);
      document.addEventListener('touchstart', startOnInteraction);
    });
  }
}, 1000);

// ----- Background music (from pics/music.mp3) -----
const bgMusic = document.getElementById('bgMusic');

// ----- Photo gallery -----
// List every photo filename here (must be inside a "pics" folder next to index.html)
const photoFiles = [
  'pics/pic1.jpg',
  'pics/pic2.jpg',
  'pics/pic3.jpg',
  'pics/pic4.jpg'
];

let galleryLoaded = false;

function showPhotos(){
  if(galleryLoaded) return; // already shown, don't reload
  const grid = document.getElementById('galleryGrid');
  photoFiles.forEach(src => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Memory';
    img.onerror = () => img.remove(); // skip missing files quietly
    grid.appendChild(img);
  });
  galleryLoaded = true;

  // Reveal the "Watch Our Video" button after photos appear
  const btn = document.getElementById('watchVideoBtn');
  if(btn){
    setTimeout(() => btn.classList.add('show'), 400);
  }
}
