let max = Number(window.prompt("enter max number"));
let min = Number(window.prompt("enter min number"));
let p = document.getElementById("p");
let roll=document.getElementById('roll');
roll.onclick = function () {
  if (min >= max || min == 0 || max == 0) {
    p.textContent = "enter valid numbers";
  } else if (min < 0) {
    let rand = Math.floor(Math.random() * (max - min + 1) + min);
    p.textContent = rand;
  } else {
    let rand = Math.floor(Math.random() * (max - min) + min);
    p.textContent = rand;
  }
};
