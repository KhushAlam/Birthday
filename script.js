// 🎈 Balloons
for (let i = 0; i < 10; i++) {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.style.left = `${Math.random() * 100}vw`;
  balloon.style.width = "50px";
  balloon.style.height = "70px";
  balloon.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
  balloon.style.position = "absolute";
  balloon.style.bottom = "-100px";
  balloon.style.borderRadius = "50%";
  balloon.style.animation = `floatUp ${6 + Math.random() * 4}s linear infinite`;
  document.body.appendChild(balloon);
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(-120vh); opacity: 0.5; }
}`;
document.head.appendChild(style);

// 🎁 Gift Box + Confetti
const giftBox = document.getElementById("giftBox");
const lid = document.querySelector(".lid");
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
let confettiParticles = [];
let boxOpened = false;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

giftBox.addEventListener("click", () => {
  if (boxOpened) return;
  boxOpened = true;
  lid.style.transform = "rotateX(140deg)";
  createConfetti();
});

function createConfetti() {
  for (let i = 0; i < 200; i++) {
    confettiParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 2 + 1,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`
    });
  }
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiParticles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });
  confettiParticles.forEach((p) => {
    p.y += p.d;
    if (p.y > canvas.height) {
      p.y = 0 - p.r;
      p.x = Math.random() * canvas.width;
    }
  });
  requestAnimationFrame(animateConfetti);
}

// 📱 Image Slider Swipe + Auto Slide
const slider = document.getElementById("imageSlider");
const slides = slider.querySelector(".slides");
let index = 0;
let total = slides.children.length;

// Auto-slide
setInterval(() => {
  index = (index + 1) % total;
  slides.style.transform = `translateX(-${index * 250}px)`;
}, 3000);

// Swipe for mobile
let startX = 0;
slider.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

slider.addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) {
    index = (index + 1) % total;
  } else if (endX - startX > 50) {
    index = (index - 1 + total) % total;
  }
  slides.style.transform = `translateX(-${index * 250}px)`;
});
