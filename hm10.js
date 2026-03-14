//ex 2 Завдання "Анімація елементів": Створіть кілька елементів на сторінці і реалізуйте просту анімацію, змінюючи їх розмір, положення чи стилі через певний інтервал за допомогою setInterval.

const misha = document.querySelector(".misha");
let mishaGrow = true;
let size = 150;
setInterval(() => {
  if (mishaGrow) {
    size++;
    if (size >= 250) {
      mishaGrow = false;
    }
  } else {
    size--;
    if (size <= 150) {
      mishaGrow = true;
    }
  }

  misha.style.width = size + "px";
  misha.style.height = size + "px";
}, 10);
