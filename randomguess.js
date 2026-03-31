let input = document.getElementById("value1");
let p = document.getElementById("text");
let submit = document.getElementById("submit");
const min = 0;
const max = 100;
const rand = Math.floor(Math.random() * (max - min + 1) + min);
let attempts = 0;
let guess;
let start = true;
for (let i = 1; i < 5; i++) {
  submit.onclick = function () {
    guess = input.value;
    guess = Number(guess);
    if(start){
    if (isNaN(guess)) {
      p.textContent = "please enter ONLY integer";
    } else if (guess < min || guess > max) {
      p.textContent = "enter the value between 0-100";
    } else {
      if (guess < rand) {
        attempts += 1;
        p.textContent = "your number is too low";
      } else if (guess > rand) {
        attempts += 1;
        p.textContent = "your number is too high";
      } else {
        p.textContent = `CORRECT! ${guess} is correct you took ${attempts}attempts to guess`;
        start = false;
      }
    }
  }
  };
}
