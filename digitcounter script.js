let number = document.getElementById("number");
let counter = 0;
number.textContent = 0;
minus.onclick = function () {
  counter--;
  number.textContent = counter;
};
reset.onclick = function () {
  counter = 0;
  number.textContent = counter;
};
plus.onclick = function () {
  counter++;
  number.textContent = counter;
};
