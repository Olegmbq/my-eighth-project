const entities = [
  {
    text: "Первый слайд",
    img: "Group 66.png",
  },
  {
    text: "Второй слайд",
    img: "Group 66 (1).png",
  },
  {
    text: "Третий слайд",
    img: "Group 66 (2).png",
  },
];

const text = document.getElementById("slider-text");
const img = document.getElementById("slider-image");
const dotsContainer = document.getElementById("slider-dots");
const linksContainer = document.getElementById("slider-links");

let currentIndex = 0;

entities.forEach((entity, i) => {
  const link = document.createElement("a");
  link.href = "#";
  link.classList.add("nav-link");
  link.textContent = entity.text;
  link.addEventListener("click", (e) => {
    e.preventDefault();
    setEntity(i);
  });
  linksContainer.appendChild(link);
});

entities.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  dot.addEventListener("click", () => setEntity(i));
  dotsContainer.appendChild(dot);
});

function updateUI() {
  text.textContent = entities[currentIndex].text;

  img.classList.remove("fade-in");
  void img.offsetWidth;
  img.style.backgroundImage = `url('${entities[currentIndex].img}')`;
  img.classList.add("fade-in");

  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });

  document.querySelectorAll(".nav-link").forEach((link, i) => {
    link.classList.toggle("active", i === currentIndex);
  });
}

function setEntity(index) {
  if (index < 0) {
    currentIndex = entities.length - 1;
  } else if (index >= entities.length) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }
  updateUI();
}

document.querySelector(".prev").addEventListener("click", () => {
  setEntity(currentIndex - 1);
});
document.querySelector(".next").addEventListener("click", () => {
  setEntity(currentIndex + 1);
});

setEntity(currentIndex);
