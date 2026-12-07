alert("Welcome to my portfolio!");

// Greeting based on time
let hour = new Date().getHours();
let greeting = document.getElementById("greeting");
if (hour < 12) {
  greeting.textContent = "Good Morning! I am Your Name";
} else if (hour < 17) {
  greeting.textContent = "Good Afternoon! I am Your Name";
} else {
  greeting.textContent = "Good Evening! I am Your Name";
}

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Dark / Light mode toggle
let themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

// Skills list
let skills = ["HTML", "CSS", "JavaScript", "Git", "C / Python", "SQL"];
let skillsBox = document.getElementById("skillsBox");
for (let i = 0; i < skills.length; i++) {
  let div = document.createElement("div");
  div.className = "box";
  div.textContent = skills[i];
  skillsBox.appendChild(div);
}

// Projects list
let projects = [
  { name: "Portfolio Site", desc: "My first portfolio page.", link: "https://github.com" },
  { name: "Calculator", desc: "Basic math operations page.", link: "https://github.com" },
  { name: "To-Do List", desc: "Simple task list.", link: "https://github.com" }
];
let projectsBox = document.getElementById("projectsBox");
for (let i = 0; i < projects.length; i++) {
  let article = document.createElement("article");
  article.className = "box";
  article.innerHTML =
    "<h3>" + projects[i].name + "</h3>" +
    "<p>" + projects[i].desc + "</p>" +
    "<a href='" + projects[i].link + "' target='_blank' rel='noopener' class='extLink'>Open</a>";
  projectsBox.appendChild(article);
}

// Confirm external links
let extLinks = document.getElementsByClassName("extLink");
for (let i = 0; i < extLinks.length; i++) {
  extLinks[i].addEventListener("click", function (e) {
    if (!confirm("Open this external link?")) {
      e.preventDefault();
    }
  });
}

// Show Back to Top after 300px scroll
let topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    topBtn.style.display = "inline-block";
  } else {
    topBtn.style.display = "none";
  }
});

// Form validation
let form = document.getElementById("contactForm");
let formMsg = document.getElementById("formMsg");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let msg = document.getElementById("msg").value.trim();

  if (name.length < 3) {
    formMsg.textContent = "Name must be at least 3 characters.";
  } else if (!email.includes("@") || !email.includes(".")) {
    formMsg.textContent = "Enter a valid email.";
  } else if (msg.length < 10) {
    formMsg.textContent = "Message must be at least 10 characters.";
  } else {
    formMsg.textContent = "Message valid! Thank you, " + name + ".";
    form.reset();
  }
});