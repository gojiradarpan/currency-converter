var usdSell = null;
var eurBuy = null;

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function show(id, number, decimals) {
  // Shows "-" if someone typed something that is not a number
  document.getElementById(id).textContent = isNaN(number) ? "-" : number.toFixed(decimals);
}

// Reads a number from a text box. A comma works too: 2,50 = 2.50. Empty counts as 0.
function readNumber(id) {
  var text = document.getElementById(id).value.trim().replace(",", ".");
  return Number(text);
}

function calculate() {
  if (usdSell === null || eurBuy === null) {
    return;
  }

  // Highest return: USD at its selling rate, EUR at its buying rate
  var usdToEur = usdSell / eurBuy;
  var usdToNpr = usdSell;

  show("usdEur", usdToEur, 4);
  show("usdNpr", usdToNpr, 2);

  var margin = readNumber("margin") / 100;
  var amount = readNumber("amount");

  show("resultEur", amount * usdToEur * (1 + margin), 2);
  show("resultNpr", amount * usdToNpr * (1 + margin), 2);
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

      usdSell = Number(usd.sell) / usd.currency.unit;
      eurBuy = Number(eur.buy) / eur.currency.unit;

      show("usdBuy", Number(usd.buy) / usd.currency.unit, 2);
      show("usdSell", usdSell, 2);
      show("eurBuy", eurBuy, 2);
      show("eurSell", Number(eur.sell) / eur.currency.unit, 2);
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
