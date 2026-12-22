/* Two small jobs: make the pedals feel stomped, and run the Redline toy. */
(function () {
  "use strict";

  // Hold the pedal down briefly, so a quick tap still looks like a stomp.
  document.querySelectorAll(".pedal").forEach(function (pedal) {
    pedal.addEventListener("click", function () {
      pedal.classList.add("stomped");
      setTimeout(function () { pedal.classList.remove("stomped"); }, 220);
    });
  });

  // The Redline toy. A one-month model of a made-up company.
  var price = document.getElementById("price");
  if (!price) return;
  var days = document.getElementById("days");
  var stock = document.getElementById("stock");
  var needle = document.getElementById("needle");
  var read = document.getElementById("read");

  var BASE_PRICE = 100, BASE_UNITS = 1000, UNIT_COST = 60, FIXED = 28000, CASH = 300000;
  var ELASTICITY = -1.6; // price up 10% means about 14% fewer units sold

  function euros(n) { return "€" + Math.abs(Math.round(n / 100) * 100).toLocaleString("en-GB"); }

  function run() {
    var p = +price.value;
    var units = BASE_UNITS * Math.pow(p / BASE_PRICE, ELASTICITY);
    var sales = units * p;
    var profit = units * (p - UNIT_COST) - FIXED;
    // Cash is stuck in unpaid invoices and in unsold stock.
    var tied = sales * days.value / 30 + units * UNIT_COST * stock.value / 30;
    var load = tied / CASH;

    document.getElementById("price-o").textContent = "€" + p;
    document.getElementById("days-o").textContent = days.value;
    document.getElementById("stock-o").textContent = stock.value;
    needle.style.transform = "rotate(" + (Math.min(load, 1) * 180 - 90) + "deg)";

    var money = profit >= 0 ? "You make " + euros(profit) + " a month" : "You lose " + euros(profit) + " a month";
    var verdict;
    if (load >= 1) verdict = profit >= 0 ? " on paper, and you can't make payroll. Welcome to finance." : " and the cash is gone. The bank would like a word.";
    else if (load >= 0.8) verdict = " with " + euros(tied) + " tied up. You're in the red zone.";
    else if (profit < 0) verdict = ". Plenty of cash, for now.";
    else verdict = " with " + euros(tied) + " tied up. Boring. Good.";
    read.textContent = money + verdict;
  }

  [price, days, stock].forEach(function (el) { el.addEventListener("input", run); });
  run();
})();
