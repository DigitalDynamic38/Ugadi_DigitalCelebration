function createParticle(x, y) {
  const particle = document.createElement("div");
  particle.className = "particle";
  const angle = Math.random() * 2 * Math.PI;
  const distance = 20 + Math.random() * 40; 
  const dx = Math.cos(angle) * distance + "px";
  const dy = Math.sin(angle) * distance + "px";
  particle.style.setProperty("--dx", dx);
  particle.style.setProperty("--dy", dy);
  const scale = 0.7 + Math.random() * 0.6;
  particle.style.transform = `translate(-50%, -50%) scale(${scale})`;
  const duration = 0.6 + Math.random() * 0.6; 
  particle.style.animationDuration = `${duration}s`;
  particle.style.left = x + "px";
  particle.style.top = y + "px";
  document.body.appendChild(particle);
  particle.addEventListener("animationend", () => particle.remove());
}
document.addEventListener("mousemove", (e) => {
  if (Math.random() > 0.7) createParticle(e.clientX, e.clientY);
});
document.addEventListener("click", (e) => {
  for (let i = 0; i < 30; i++) createParticle(e.clientX, e.clientY);
});