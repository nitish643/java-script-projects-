document.getElementById("roll").onclick = function () {
  const numofdice = document.getElementById("numofdice").value;
  const values = [];
  const diceouput = document.getElementById("diceoutput");
  for (let x = 0; x < numofdice; x++) {
    value = Math.floor(Math.random() * 6) + 1;
    values.push(value);
  }
  diceoutput.textContent = `dice:${values.join(" ")}`;
};
