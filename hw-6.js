// Задание 1
console.log("js".toUpperCase());

// Задание 2
function filterByPrefix(strings, prefix) {
  const normalizedPrefix = prefix.toLowerCase();
  return strings.filter((string) => string.toLowerCase().startsWith(normalizedPrefix));
}

console.log(filterByPrefix(["JavaScript", "Java", "Python", "Jest"], "ja"));

// Задание 3
const roundingNumber = 32.58884;
console.log(Math.floor(roundingNumber));
console.log(Math.ceil(roundingNumber));
console.log(Math.round(roundingNumber));

// Задание 4
const values = [52, 53, 49, 77, 21, 32];
console.log(Math.min(...values));
console.log(Math.max(...values));

// Задание 5
function logRandomNumber() {
  console.log(Math.floor(Math.random() * 10) + 1);
}

logRandomNumber();

// Задание 6
function createRandomArray(number) {
  if (!Number.isInteger(number) || number < 0) {
    return [];
  }

  const arrayLength = Math.floor(number / 2);
  const randomNumbers = [];

  for (let index = 0; index < arrayLength; index++) {
    randomNumbers.push(Math.floor(Math.random() * (number + 1)));
  }

  return randomNumbers;
}

console.log(createRandomArray(10));

// Задание 7
function getRandomInteger(firstNumber, secondNumber) {
  const minimum = Math.min(firstNumber, secondNumber);
  const maximum = Math.max(firstNumber, secondNumber);
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

console.log(getRandomInteger(1, 10));

// Задание 8
console.log(new Date());

// Задание 9
const currentDate = new Date();
currentDate.setDate(currentDate.getDate() + 73);
console.log(currentDate);

// Задание 10
function formatDate(date) {
  const months = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ];
  const weekdays = [
    "воскресенье", "понедельник", "вторник", "среда",
    "четверг", "пятница", "суббота",
  ];
  const twoDigits = (value) => String(value).padStart(2, "0");

  return `Дата: ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} — это ${weekdays[date.getDay()]}. Время: ${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}:${twoDigits(date.getSeconds())}`;
}

console.log(formatDate(new Date()));
