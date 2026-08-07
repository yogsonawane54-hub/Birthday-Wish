const heartEmojis = ['💖','💕','💗','💓','✨','💫'];

function spawnHeart(){
  const layer = document.getElementById('heartsLayer');
  if(!layer) return;
  const h = document.createElement('div');
  h.className = 'heart';
  h.textContent = heartEmojis[Math.floor(Math.random()*heartEmojis.length)];
  h.style.left = Math.random()*100 + 'vw';
  h.style.fontSize = (16 + Math.random()*18) + 'px';
  h.style.animationDuration = (6 + Math.random()*6) + 's';
  h.style.animationDelay = (Math.random()*2) + 's';
  layer.appendChild(h);
  setTimeout(()=>h.remove(), 14000);
}

// Initial burst, then a steady gentle stream
for(let i=0;i<14;i++){
  setTimeout(spawnHeart, i*150);
}
setInterval(spawnHeart, 900);