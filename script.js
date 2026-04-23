const generateBtn = document.getElementById("generate-btn");

const paletteContainer = document.querySelector(".palette-container");

generateBtn.addEventListener("click", generatePalette);

paletteContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("color")) {
    navigator.clipboard
      .writeText(
        e.target.nextElementSibling.querySelector(".hex-value").textContent,
      )
      .then(
        showCopySuccess(e.target.nextElementSibling.querySelector(".copy-btn")),
      )
      .catch((err) => {
        alert(err);
      });
  } else if (e.target.classList.contains("copy-btn")) {
    navigator.clipboard
      .writeText(e.target.previousElementSibling.textContent)
      .then(showCopySuccess(e.target))
      .catch((err) => {
        alert(err);
      });
  }
});

function showCopySuccess(element) {
  element.classList.remove("far", "fa-copy");
  element.classList.add("fa", "fa-check");
  element.style.color = "#48bb78";

  setTimeout(() => {
    element.classList.remove("fa", "fa-check");
    element.classList.add("far", "fa-copy");
    element.style.color = "";
  }, 1000);
}

function generatePalette() {
  const colors = [];

  for (let i = 0; i < 5; i++) {
    colors.push(getRandomColor());
  }

  displayColors(colors);
}

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color;
}

function displayColors(colors) {
  const colorBoxes = document.querySelectorAll(".color-box");

  colorBoxes.forEach((box, index) => {
    const color = box.querySelector(".color");
    const hexValue = box.querySelector(".hex-value");

    color.style.backgroundColor = colors[index];
    hexValue.textContent = colors[index];
  });
}
