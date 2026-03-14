// //ex1 Завдання "Таймер інтервалу": Створіть програму, яка виводить повідомлення кожну секунду за допомогою setInterval. Після 5 повідомлень зупиніть виконання інтервалу за допомогою clearInterval.
// let count = 0;

// let timer = setInterval(function () {
//   alert("Пройшла 1 секунда");

//   count++;

//   if (count === 5) {
//     clearInterval(timer);
//     alert("Таймер зупинено");
//   }
// }, 1000);

//ex 2 Завдання "Анімація елементів": Створіть кілька елементів на сторінці і реалізуйте просту анімацію, змінюючи їх розмір, положення чи стилі через певний інтервал за допомогою setInterval.

// const misha = document.querySelector(".misha");
// let mishaGrow = true;
// let size = 150;
// setInterval(() => {
//   if (mishaGrow) {
//     size++;
//     if (size >= 250) {
//       mishaGrow = false;
//     }
//   } else {
//     size--;
//     if (size <= 150) {
//       mishaGrow = true;
//     }
//   }

//   misha.style.width = size + "px";
//   misha.style.height = size + "px";
// }, 10);

//ex3 Завдання "Інтерактивна гра": Створіть просту інтерактивну гру, де гравець має натискати на елементи на сторінці протягом певного інтервалу часу, використовуючи setInterval. Реалізуйте лічильник очок та відслідковуйте кількість натисків гравця.

//ex4Завдання "Контроль часу": Створіть програму, яка дозволяє користувачу встановити певний час (у секундах) за допомогою введення з клавіатури. Потім використовуйте setTimeout або setInterval, щоб після встановленого часу вивести повідомлення.

let startBtn = document.getElementById("start");

startBtn.addEventListener("click", function () {
  let seconds = Number(document.getElementById("time").value);

  if (!seconds) {
    alert("enter a number!");
    return;
  }

  setInterval(function () {
    alert("time is up");
  }, seconds * 1000);
});