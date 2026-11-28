// Add your official Discord invite here, for example: https://discord.gg/your-invite
const DISCORD_URL = "https://discord.gg/SNkPmTQwQ";
document.querySelectorAll(".discord-link").forEach(link => {
  link.href = DISCORD_URL;
});
document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const opened = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Subtle 3D mouse tilt on the hero product mockup.
const tilt = document.getElementById("tilt-card");
const appWindow = document.querySelector(".app-window");
if (tilt && appWindow && matchMedia("(pointer:fine)").matches) {
  tilt.addEventListener("mousemove", event => {
    const rect = tilt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    appWindow.style.transform = `rotateY(${-13 + x * 10}deg) rotateX(${5 - y * 8}deg) translateY(-3px)`;
  });
  tilt.addEventListener("mouseleave", () => {
    appWindow.style.transform = "";
  });
}
