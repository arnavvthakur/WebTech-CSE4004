const header = document.getElementById("header");
const title = document.getElementById("title");
const excerpt = document.getElementById("excerpt");
const profileImg = document.getElementById("profile_img");
const name = document.getElementById("name");
const date = document.getElementById("date");

const animatedBgs = document.querySelectorAll(".animated-bg");
const animatedBgTexts = document.querySelectorAll(".animated-bg-text");

// Load the actual card content after 2.5 seconds.
setTimeout(getData, 2500);

function getData() {
  header.innerHTML = '<img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80" alt="Laptop on a desk">';

  title.textContent = "Learning Web Development";
  excerpt.textContent = "Explore the fundamentals of HTML, CSS and JavaScript. Build interactive and responsive websites step by step.";

  profileImg.innerHTML = '<img src="https://i.pravatar.cc/100?img=12" alt="Author profile">';
  name.textContent = "John Doe";
  date.textContent = "18 December 2026";

  animatedBgs.forEach((bg) => bg.classList.remove("animated-bg"));
  animatedBgTexts.forEach((bg) => bg.classList.remove("animated-bg-text"));
}