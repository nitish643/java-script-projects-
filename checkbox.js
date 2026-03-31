let mycheckbox = document.getElementById("mycheckbox");
let radio1 = document.getElementById("radio1");
let radio2 = document.getElementById("radio2");
let radio3 = document.getElementById("radio3");
let button = document.getElementById("mybutton");
let p = document.getElementById("text");
let p1 = document.getElementById("text1");
button.onclick = function () {
  if (mycheckbox.checked) {
    p.textContent = "your subscribed";
    if (radio1.checked) {
      p1.textContent = "your learning Java script";
    } else if (radio2.checked) {
      p1.textContent = "your learning Type script";
    } else if (radio3.checked) {
      p1.textContent = "your learning React js";
    } else {
      document.writeln("please select a course"); //prints the message in new page
    }
  } else {
    alert("please subscribe first"); //print the message in pop box
  }
};
