var cash = document.getElementById("totalCash");
var burn = document.getElementById("burnRate");
var runway = document.getElementById("runway");
var days = document.getElementById("days");
var status = document.getElementById("status");
var card = document.getElementById("resultCard");

function calculateRunway() {
    var cashValue = Number(cash.value);
    var burnValue = Number(burn.value);

    if (burnValue === 0 || cashValue === 0) {
        runway.innerHTML = "0 Months";
        days.innerHTML = "0 Days";
        status.innerHTML = "Enter values";
        card.className = "card result";
        return;
    }

    var result = cashValue / burnValue;
    var totalDays = result * 30;

    runway.innerHTML = result.toFixed(1) + " Months";
    days.innerHTML = Math.floor(totalDays) + " Days";

    if (result >= 6) {
        status.innerHTML = "🟢 Safe";
        card.className = "card result safe";
    } 
    else if (result >= 3) {
        status.innerHTML = "🟡 Warning";
        card.className = "card result warning";
    } 
    else {
        status.innerHTML = "🔴 Danger";
        card.className = "card result danger";
    }

console.log(card.className);
  }
// ✅ OUTSIDE function (this is the fix)
cash.oninput = calculateRunway;
burn.oninput = calculateRunway;