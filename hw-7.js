"use strict";

// Задание 1
const people = [
  { name: "Глеб", age: 29 },
  { name: "Анна", age: 17 },
  { name: "Олег", age: 7 },
  { name: "Оксана", age: 47 },
];

console.log(people.sort((first, second) => first.age - second.age));

// Задание 2
function isPositive(number) {
  return number > 0;
}

function isMale(person) {
  return person.gender === "male";
}

function filter(array, ruleFunction) {
  const result = [];
  array.forEach((element, index) => {
    if (ruleFunction(element, index, array)) {
      result.push(element);
    }
  });
  return result;
}

console.log(filter([3, -4, 1, 9], isPositive));

const peopleByGender = [
  { name: "Глеб", gender: "male" },
  { name: "Анна", gender: "female" },
  { name: "Олег", gender: "male" },
  { name: "Оксана", gender: "female" },
];

console.log(filter(peopleByGender, isMale));

// Задание 3
let dateCount = 0;
const dateTimer = setInterval(() => {
  console.log(new Date());
  dateCount++;

  if (dateCount === 10) {
    clearInterval(dateTimer);
    console.log("30 секунд прошло");
  }
}, 3000);

// Задание 4
{
  function delayForSecond(callback) {
    setTimeout(callback, 1000);
  }

  delayForSecond(function () {
    console.log('Привет, Глеб!');
  });
}

// Задание 5
{
  function delayForSecond(cb) {
    setTimeout(() => {
      console.log('Прошла одна секунда');
      if(cb) {  cb(); }
    }, 1000)
  }

  function sayHi (name) {
    console.log(`Привет, ${name}!`);
  }

  delayForSecond(() => sayHi('Глеб'));
}
