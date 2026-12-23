const quiz = [
  {
    question: "Какого цвета небо в ясный день?",
    options: ["1. Красный", "2. Синий", "3. Зеленый"],
    correctAnswer: 2,
  },
  {
    question: "Сколько дней в неделе?",
    options: ["1. Шесть", "2. Восемь", "3. Семь"],
    correctAnswer: 3,
  },
  {
    question: "Сколько у человека пальцев на одной руке?",
    options: ["1. Пять", "2. Четыре", "3. Шесть"],
    correctAnswer: 1,
  },
];

function startQuiz() {
  let correctAnswers = 0;

  for (const item of quiz) {
    const answer = promptInteger(
      `${item.question}\n${item.options.join("\n")}`,
      1,
      item.options.length,
    );
    if (answer === null) {
      return;
    }

    if (answer === item.correctAnswer) {
      correctAnswers++;
    }
  }

  alert(`Правильных ответов: ${correctAnswers} из ${quiz.length}`);
}

document.querySelector("#game-quiz .mini-game__button").addEventListener("click", startQuiz);
