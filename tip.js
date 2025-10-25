document.getElementById("calculateBtn").addEventListener("click", function() {
  const billAmount = parseFloat(document.getElementById("billAmount").value);
  const tipPercentage = parseFloat(document.getElementById("tipPercentage").value);
  const numPeople = parseInt(document.getElementById("numPeople").value);

  if (isNaN(billAmount) || isNaN(tipPercentage) || isNaN(numPeople) || billAmount <= 0 || tipPercentage < 0 || numPeople <= 0) {
    alert("Please enter valid numbers for all fields!");
    return;
  }

  const totalTip = billAmount * (tipPercentage / 100);
  const totalBill = billAmount + totalTip;
  const tipPerPerson = totalTip / numPeople;
  const totalPerPerson = totalBill / numPeople;

  document.getElementById("tipPerPerson").textContent = `$${tipPerPerson.toFixed(2)}`;
  document.getElementById("totalPerPerson").textContent = `$${totalPerPerson.toFixed(2)}`;
});