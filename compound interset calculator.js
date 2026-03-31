function calculate() {
  let pamt = Number(document.getElementById('pamt').value);
  let r = Number(document.getElementById('intr').value);
  let years = Number(document.getElementById('years').value);
  let result = document.getElementById('result');
  let n, total;

  // Input validation
  if (pamt <= 0 || isNaN(pamt)) {
    result.textContent = "Enter a valid principal amount";
    return;
  }
  if (r <= 0 || isNaN(r)) {
    result.textContent = "Enter a valid interest rate";
    return;
  }
  if (years <= 0 || isNaN(years)) {
    result.textContent = "Enter a valid number of years";
    return;
  }

  // Compounding frequency
  if (document.getElementById('m').checked) n = 12; // monthly
  else if (document.getElementById('q').checked) n = 4; // quarterly
  else if (document.getElementById('h').checked) n = 2; // half-yearly
  else if (document.getElementById('y').checked) n = 1; // yearly
  else {
    alert("Select compounding frequency");
    return;
  }

  // Compound interest calculation
  total = pamt * Math.pow((1 + (r / (n * 100))), n * years);
  total = total.toFixed(2);

  // Currency formatting
  if (document.getElementById('dollar').checked)
    total = Number(total).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  else if (document.getElementById('euro').checked)
    total = Number(total).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
  else if (document.getElementById('rupee').checked)
    total = Number(total).toLocaleString('en-IN', { style: 'currency', currency: 'INR' });
  else {
    alert("Select currency type");
    return;
  }

  // Display final result
  result.textContent = `The total amount after ${years} years is ${total}`;
}
