function randomInteger(max) {
  return Math.floor(Math.random() * max) + 1;
}

function promptInteger(question, min, max) {
  while (true) {
    const input = prompt(question);
    if (input === null) {
      return null;
    }

    const number = Number(input);
    if (input.trim() === "" || !Number.isInteger(number)) {
      alert("Введите целое число.");
    } else if (min !== undefined && (number < min || number > max)) {
      alert(`Введите целое число от ${min} до ${max}.`);
    } else {
      return number;
    }
  }
}

function playGuessNumber() {
  const secretNumber = randomInteger(100);

  while (true) {
    const guessedNumber = promptInteger("Угадайте число от 1 до 100", 1, 100);
    if (guessedNumber === null) {
      return;
    }

    if (guessedNumber === secretNumber) {
      alert("Вы угадали!");
      return;
    } else if (guessedNumber < secretNumber) {
      alert("Загаданное число больше.");
    } else {
      alert("Загаданное число меньше.");
    }
  }
}

function createArithmeticTask() {
  const operations = ["+", "-", "*", "/"];
  const operation = operations[Math.floor(Math.random() * operations.length)];
  let firstNumber = randomInteger(10);
  let secondNumber = randomInteger(10);

  if (operation === "-" && firstNumber < secondNumber) {
    [firstNumber, secondNumber] = [secondNumber, firstNumber];
  }

  if (operation === "/") {
    firstNumber *= secondNumber;
  }

  const answer = {
    "+": firstNumber + secondNumber,
    "-": firstNumber - secondNumber,
    "*": firstNumber * secondNumber,
    "/": firstNumber / secondNumber,
  }[operation];

  return { firstNumber, secondNumber, operation, answer };
}

function playArithmetic() {
  const task = createArithmeticTask();
  const userAnswer = promptInteger(`${task.firstNumber} ${task.operation} ${task.secondNumber} = ?`);

  if (userAnswer === null) {
    return;
  }

  if (userAnswer === task.answer) {
    alert("Верно!");
  } else {
    alert(`Ошибка. Правильный ответ: ${task.answer}`);
  }
}

function playReverseText() {
  const text = prompt("Введите текст, который нужно перевернуть");

  if (text === null) {
    return;
  }

  if (text.trim() === "") {
    alert("Вы не ввели текст.");
    return;
  }

  const characters = typeof Intl.Segmenter === "function"
    ? Array.from(new Intl.Segmenter().segment(text), part => part.segment)
    : Array.from(text);
  alert(characters.reverse().join(""));
}

document.querySelector("#game-guess-number .mini-game__button").addEventListener("click", playGuessNumber);
document.querySelector("#game-arithmetic .mini-game__button").addEventListener("click", playArithmetic);
document.querySelector("#game-reverse-text .mini-game__button").addEventListener("click", playReverseText);
