const tempInput = document.getElementById("tempInput");
const f = document.getElementById("f");
const c = document.getElementById("c");
const result = document.getElementById("result");

function tempconversion() {
  let temp = Number(tempInput.value);

  if (f.checked) {
    temp = temp * 9 / 5 + 32;
    result.textContent = temp.toFixed(1) + " °F";
  } else if (c.checked) {
    temp = (temp - 32) * 5 / 9;
    result.textContent = temp.toFixed(1) + " °C";
  } else {
    result.textContent = "Select a unit";
  }
}
