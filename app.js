const scenes = document.querySelectorAll('.scene');
const music = document.getElementById('music');

let index = 0;

/* AUDIO SUAVE */
if (music) {
  music.volume = 0;
  music.play();
  const fade = setInterval(() => {
    if (music.volume < .4) music.volume += .01;
    else clearInterval(fade);
  }, 120);
}

/* CONSTRUIR TEXTO NORMAL */
scenes.forEach(scene => {
  if (!scene.classList.contains('final')) {
    const h1 = document.createElement('h1');
    const p = document.createElement('p');
    h1.textContent = scene.dataset.title;
    p.textContent = scene.dataset.text;
    scene.appendChild(h1);
    scene.appendChild(p);
  }
});

/* TYPEWRITER */
function typeText(el, text, speed=60) {
  el.textContent = '';
  let i = 0;
  return new Promise(resolve => {
    const timer = setInterval(() => {
      el.textContent += text.charAt(i);
      i++;
      if (i >= text.length) {
        clearInterval(timer);
        resolve();
      }
    }, speed);
  });
}

/* ESCENA FINAL */
async function playFinalScene() {
  const title = document.getElementById('final-title');
  const question = document.getElementById('final-question');
  const actions = document.getElementById('final-actions');

  await typeText(title, 'Así que dime…', 80);
  await new Promise(r => setTimeout(r, 800));
  await typeText(question, '¿Quieres ser mi San Valentín?', 55);
  await new Promise(r => setTimeout(r, 600));

  actions.classList.add('show');
}

/* TIMELINE AUTOMÁTICO */
function playScenes() {
  if (index >= scenes.length - 1) {
    playFinalScene();
    return;
  }

  setTimeout(() => {
    scenes[index].classList.remove('active');
    index++;
    scenes[index].classList.add('active');
    playScenes();
  }, 5200);
}

playScenes();

/* BOTÓN NO ESCAPA */
const noBtn = document.getElementById('no');

function moveNoButton() {
  const maxX = window.innerWidth / 2;
  const maxY = window.innerHeight / 2;

  const x = (Math.random() * maxX) - maxX / 2;
  const y = (Math.random() * maxY) - maxY / 2;

  noBtn.style.transition = 'transform 0.25s ease';
  noBtn.style.transform = `translate(${x}px, ${y}px) scale(0.9)`;
}

if (noBtn) {
  noBtn.addEventListener('mouseenter', moveNoButton);
  noBtn.addEventListener('touchstart', moveNoButton);
}

/* BOTÓN SÍ */
const yesBtn = document.getElementById('yes');

if (yesBtn) {
  yesBtn.onclick = () => {
    document.body.innerHTML = `
      <section class="final-screen">
        <h1>Sabía que dirías que sí 💖</h1>
        <p>Esta historia apenas comienza.</p>
      </section>
    `;
  };
}


/* PARTICULAS */
const pCanvas = document.getElementById('particles');
const pctx = pCanvas.getContext('2d');

function resize() {
  pCanvas.width = innerWidth;
  pCanvas.height = innerHeight;
}
resize();
addEventListener('resize', resize);

const particles = Array.from({length:120}, () => ({
  x:Math.random()*innerWidth,
  y:Math.random()*innerHeight,
  r:Math.random()*2+1,
  s:Math.random()*.5+.2
}));

function animateParticles() {
  pctx.clearRect(0,0,pCanvas.width,pCanvas.height);
  particles.forEach(p => {
    pctx.beginPath();
    pctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    pctx.fillStyle='rgba(255,255,255,.6)';
    pctx.fill();
    p.y -= p.s;
    if (p.y < 0) p.y = innerHeight;
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* CORAZONES */
const hCanvas = document.getElementById('hearts');
const hctx = hCanvas.getContext('2d');
hCanvas.width = innerWidth;
hCanvas.height = innerHeight;

const hearts = Array.from({length:40}, () => ({
  x:Math.random()*innerWidth,
  y:Math.random()*innerHeight,
  s:Math.random()*1.2+.6
}));

function drawHearts() {
  hctx.clearRect(0,0,hCanvas.width,hCanvas.height);
  hearts.forEach(h => {
    hctx.save();
    hctx.translate(h.x,h.y);
    hctx.scale(h.s,h.s);
    hctx.fillStyle='rgba(255,255,255,.6)';
    hctx.beginPath();
    hctx.moveTo(0,-5);
    hctx.bezierCurveTo(-5,-15,-20,-5,0,10);
    hctx.bezierCurveTo(20,-5,5,-15,0,-5);
    hctx.fill();
    hctx.restore();
    h.y -= h.s;
    if (h.y < -20) h.y = innerHeight+20;
  });
  requestAnimationFrame(drawHearts);
}
drawHearts();