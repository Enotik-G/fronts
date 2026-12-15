// Задание 1
const heading = document.querySelector("#toggle-heading");
const toggleButton = document.querySelector("#toggle-button");

toggleButton.addEventListener("click", () => {
  heading.hidden = !heading.hidden;
  toggleButton.textContent = heading.hidden ? "Показать" : "Скрыть";
  toggleButton.setAttribute("aria-expanded", String(!heading.hidden));
});

// Задание 2
const paragraph = document.querySelector("#color-text");
const colorButton = document.querySelector("#color-button");

colorButton.addEventListener("click", () => {
  paragraph.style.color = "blue";
});

// Задание 3
const greeting = document.querySelector("#greeting");
const greetingButton = document.querySelector("#greeting-button");

greetingButton.addEventListener("click", () => {
  greeting.textContent = "Привет, мир!";
});

// Задание 4
const descriptions = document.querySelector("#change-descriptions");
descriptions.querySelectorAll(".description").forEach((element) => {
  element.textContent = "Измененный текст";
});

// Задание 5
const paragraphs = document.querySelectorAll("#change-paragraphs p.description");
paragraphs.forEach((element) => {
  element.textContent = "Новый текст";
});

// Задание 6
const addButton = document.querySelector("#add-button");
addButton.addEventListener("click", () => {
  const newParagraph = document.createElement("p");
  newParagraph.textContent = "Новый абзац";
  document.body.appendChild(newParagraph);
});

// Задание 7
const removeSection = document.querySelector("#remove-paragraphs");
const removeButton = document.querySelector("#remove-button");

removeButton.addEventListener("click", () => {
  const firstParagraph = removeSection.querySelector("p.description");
  if (firstParagraph) {
    firstParagraph.remove();
  }
  removeButton.disabled = !removeSection.querySelector("p.description");
});
