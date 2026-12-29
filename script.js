const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
  });
});

const revealElements = document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  },{
    threshold: 0.12
  });
  revealElements.forEach((element) => observer.observe(element));
}else{
  revealElements.forEach((element) => element.classList.add("visible"));
}

const progressBar = document.querySelector(".scroll-progress");
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

document.querySelector("#year").textContent = new Date().getFullYear();