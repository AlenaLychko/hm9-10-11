//ex1 Створити таймер, який буде починати відлік з 1 години та зменшувати час кожну хвилину. При досягненні 30 хвилин, таймер повинен відправляти повідомлення екран про те, що залишилось менше половини часу.



// let minutes = 60;

// let timer = setInterval(function () {
//   minutes--;

//   console.log("left: " + minutes + " min");

//   if (minutes === 30) {
//     alert("less than half the time left");
//   }

//   if (minutes === 0) {
//     clearInterval(timer);
//     alert("time is up");
//   }
// }, 60000);


//ex2 Створити таймер, який буде починати відлік з 30 секунд та зменшувати час кожну мілісекунду. При досягненні 10 секунд, таймер повинен відтворювати якусь анімацію, а при досягненні 0 секунд — виконувати певну дію, наприклад, робити кнопку почати знову активною.

let time = 30;
let timer;

let text = document.querySelector("#time");
let startBtn = document.querySelector("#start");
let box = document.querySelector("#box");

startBtn.addEventListener("click", function () {
  startBtn.disabled = true;

  timer = setInterval(function () {
    time--;

    text.textContent = time;

    if (time === 10) {
      box.style.width = "100px";
      box.style.height = "100px";
    }

    if (time === 0) {
      clearInterval(timer);
      alert("Час вийшов");
      startBtn.disabled = false;
      time = 30;
    }
  }, 1000);
});
