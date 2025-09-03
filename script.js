
const memories = document.querySelectorAll('.memory');
const letter = document.querySelector('.letter');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

memories.forEach(memory => observer.observe(memory));
observer.observe(letter); // 


const heartsContainer = document.querySelector('.hearts');
function createHeart() {
  const heart = document.createElement('div');
  heart.innerHTML = "❤️";
  heart.style.position = "absolute";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animation = "fall 5s linear forwards";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 500);

const style = document.createElement("style");
style.innerHTML = `
@keyframes fall {
  from { transform: translateY(-10vh); opacity: 1; }
  to { transform: translateY(110vh); opacity: 0; }
}`;
document.head.appendChild(style);

