var usdBuy = null;
var usdSell = null;
var eurBuy = null;
var eurSell = null;
var from = "USD";

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function show(id, number, decimals) {
  document.getElementById(id).textContent = number.toFixed(decimals);
}

function setFrom(currency) {
  from = currency;

  var tabs = document.querySelectorAll("#fromTabs .tab");
  tabs[0].classList.toggle("active", currency === "USD");
  tabs[1].classList.toggle("active", currency === "EUR");

  var other = currency === "USD" ? "EUR" : "USD";
  document.getElementById("amountLabel").textContent = "Amount (" + currency + ")";
  document.getElementById("otherLabel").textContent = "In " + other;
  document.getElementById("otherMarginLabel").textContent = "In " + other + " with margin";

  calculate();
}

function calculate() {
  if (usdSell === null) {
    return;
  }

  var margin = Number(document.getElementById("margin").value) / 100;

  // The currency I give uses its selling rate, the currency I get uses its buying rate
  var usdToEur = usdSell / eurBuy;
  var eurToUsd = eurSell / usdBuy;
  var usdToEurMargin = usdToEur * (1 + margin);
  var eurToUsdMargin = eurToUsd * (1 + margin);

  show("usdEur", usdToEur, 4);
  show("usdEurMargin", usdToEurMargin, 4);
  show("eurUsd", eurToUsd, 4);
  show("eurUsdMargin", eurToUsdMargin, 4);

  var amount = Number(document.getElementById("amount").value);

  if (from === "USD") {
    show("resultNpr", amount * usdSell, 2);
    show("resultNprMargin", amount * usdSell * (1 + margin), 2);
    show("resultOther", amount * usdToEur, 2);
    show("resultOtherMargin", amount * usdToEurMargin, 2);
  } else {
    show("resultNpr", amount * eurSell, 2);
    show("resultNprMargin", amount * eurSell * (1 + margin), 2);
    show("resultOther", amount * eurToUsd, 2);
    show("resultOtherMargin", amount * eurToUsdMargin, 2);
  }
}

function loadRates() {
  var today = new Date();
  var weekAgo = new Date();
  weekAgo.setDate(today.getDate() - 7);

  var url = "https://www.nrb.org.np/api/forex/v1/rates"
    + "?page=1&per_page=10"
    + "&from=" + formatDate(weekAgo)
    + "&to=" + formatDate(today);

  fetch(url)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      var days = data.data.payload;

      var latest = days[0];
      for (var i = 0; i < days.length; i++) {
        if (days[i].date > latest.date) {
          latest = days[i];
        }
      }

      var usd = latest.rates.find(function (r) { return r.currency.iso3 === "USD"; });
      var eur = latest.rates.find(function (r) { return r.currency.iso3 === "EUR"; });

      usdBuy = Number(usd.buy) / usd.currency.unit;
      usdSell = Number(usd.sell) / usd.currency.unit;
      eurBuy = Number(eur.buy) / eur.currency.unit;
      eurSell = Number(eur.sell) / eur.currency.unit;

      show("usdBuy", usdBuy, 2);
      show("usdSell", usdSell, 2);
      show("eurBuy", eurBuy, 2);
      show("eurSell", eurSell, 2);
      document.getElementById("status").textContent = latest.date;

      calculate();
    })
    .catch(function (error) {
      var status = document.getElementById("status");
      status.textContent = "Could not load rates";
      status.className = "error";
    });
}

loadRates();
