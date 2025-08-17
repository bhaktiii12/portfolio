// Function to generate a random number within a range
function getRandomNumber(min, max) {
  return Math.random() * (max - min) + min;
}

// Function to create and animate a star
function createStar() {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.left = `${getRandomNumber(0, 100)}%`;
  star.style.top = `${getRandomNumber(0, 100)}%`;
  star.style.width = `${getRandomNumber(1, 3)}px`;
  star.style.height = star.style.width;
  star.style.animationDuration = `${getRandomNumber(1, 3)}s`;
  star.style.animationDelay = `${getRandomNumber(0, 5)}s`;
  document.getElementById('star-background').appendChild(star);
}

// Create an initial set of stars
for (let i = 0; i < 150; i++) {
  createStar();
}

// Mobile Nav Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Hide mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Typing animation
const typedText = ["Frontend Developer", "AI/ML Enthusiast", "Full-Stack Coder"];
let typeIndex = 0, charIndex = 0;
const typeTarget = document.getElementById("typedText");

function typeEffect() {
  // Reset index if it goes beyond the array length
  if (typeIndex === typedText.length) typeIndex = 0;
  
  const current = typedText[typeIndex];
  // Add one character at a time
  typeTarget.innerHTML = current.slice(0, charIndex++) + "<span class='typed-cursor'>|</span>";
  
  // Check if the current word is fully typed
  if (charIndex <= current.length) {
    setTimeout(typeEffect, 100);
  } else {
    // Wait before starting the erase animation
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  const current = typedText[typeIndex];
  // Remove one character at a time
  typeTarget.innerHTML = current.slice(0, charIndex--) + "<span class='typed-cursor'>|</span>";
  
  // Check if the word is completely erased
  if (charIndex >= 0) {
    setTimeout(eraseEffect, 50);
  } else {
    // Move to the next word
    typeIndex++;
    // Wait before typing the next word
    setTimeout(typeEffect, 500);
  }
}

// Start the typing effect on window load
window.onload = function() {
  typeEffect();
  // Attach event listeners to project toggle buttons
  const toggleButtons = document.querySelectorAll('.toggle-btn');
  toggleButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      const projectCard = event.currentTarget.closest('.project-card');
      const details = projectCard.querySelector('.project-details');
      const isExpanded = event.currentTarget.getAttribute('aria-expanded') === 'true';

      if (isExpanded) {
        details.classList.remove('expanded');
        event.currentTarget.setAttribute('aria-expanded', 'false');
      } else {
        details.classList.add('expanded');
        event.currentTarget.setAttribute('aria-expanded', 'true');
      }
    });
  });
};

// Scroll reveal
function revealOnScroll() {
  const reveals = document.querySelectorAll(".section");
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const revealPoint = 150;
    if (elementTop < windowHeight - revealPoint) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Skill bar animation
window.addEventListener("scroll", () => {
  const bars = document.querySelectorAll(".skill-bar-inner");
  bars.forEach(bar => {
    const barPos = bar.getBoundingClientRect().top;
    if (barPos < window.innerHeight - 50) {
      bar.style.width = bar.dataset.width;
    }
  });
});

// Confetti on form submit
const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("status-message");

form.addEventListener("submit", e => {
  e.preventDefault();
  confetti();
  showMessage("Message Sent! 🎉", "success");
  form.reset();
});

function showMessage(message, type) {
  statusMessage.textContent = message;
  statusMessage.className = ""; // Clear existing classes
  statusMessage.classList.add(type);
  statusMessage.style.opacity = 1;
  setTimeout(() => {
    statusMessage.style.opacity = 0;
  }, 3000);
}

function confetti() {
  for (let i = 0; i < 50; i++) {
    const conf = document.createElement("div");
    conf.classList.add("confetti");
    conf.style.left = Math.random() * 100 + "%";
    conf.style.top = Math.random() * -20 + "%";
    conf.style.backgroundColor = getRandomColor();
    conf.style.animationDuration = getRandomNumber(2, 5) + "s";
    conf.style.animationDelay = getRandomNumber(0, 1) + "s";
    conf.style.setProperty('--confetti-x', `${getRandomNumber(-200, 200)}px`);
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 4000);
  }
}

function getRandomColor() {
  const colors = ["#ffcc00", "#00e676", "#ff4081", "#40c4ff", "#a78bfa"];
  return colors[Math.floor(Math.random() * colors.length)];
}

