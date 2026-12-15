function getComputerChoice(choices) {
  const index = Math.floor(Math.random() * choices.length);
  return choices[index];
}

function playRockPaperScissors() {
  const choices = ["камень", "ножницы", "бумага"];
  const input = prompt("Ваш выбор: камень, ножницы или бумага?");
  if (input === null) {
    return;
  }

  const player = input.trim().toLowerCase();
  if (!choices.includes(player)) {
    alert("Введите один из вариантов: камень, ножницы или бумага.");
    return;
  }

  const computer = getComputerChoice(choices);
  let result;
  if (player === computer) {
    result = "Ничья!";
  } else if (
    (player === "камень" && computer === "ножницы") ||
    (player === "ножницы" && computer === "бумага") ||
    (player === "бумага" && computer === "камень")
  ) {
    result = "Вы победили!";
  } else {
    result = "Вы проиграли.";
  }

  alert(`Ваш выбор: ${player}\nВыбор компьютера: ${computer}\n${result}`);
}

document.querySelector("#game-rock-paper-scissors .mini-game__button")
  .addEventListener("click", playRockPaperScissors);
