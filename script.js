var currencies = ["USD", "EUR", "NPR"];

// Every rate is in NPR, so 1 NPR is always worth 1 NPR
var buy = { NPR: 1 };
var sell = { NPR: 1 };
var from = "USD";

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function show(id, number, decimals) {
  document.getElementById(id).textContent = number.toFixed(decimals);
}

// The currency I give uses its selling rate, the currency I get uses its buying rate
function getRate(give, get) {
  return sell[give] / buy[get];
}

function setFrom(currency) {
  from = currency;

  var tabs = document.querySelectorAll("#fromTabs .tab");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.toggle("active", currencies[i] === currency);
  }

  document.getElementById("amountLabel").textContent = "Amount (" + currency + ")";
  calculate();
}

function calculate() {
  if (buy.USD === undefined) {
    return;
  }

  var margin = Number(document.getElementById("margin").value) / 100;
  var amount = Number(document.getElementById("amount").value);

  // Fill the table with all six directions
  currencies.forEach(function (give) {
    currencies.forEach(function (get) {
      if (give !== get) {
        var decimals = give === "NPR" ? 6 : 4;
        show(give + "-" + get, getRate(give, get), decimals);
        show(give + "-" + get + "-margin", getRate(give, get) * (1 + margin), decimals);
      }
    });
  });

  // Convert the amount into the two other currencies
  var others = currencies.filter(function (currency) { return currency !== from; });
  for (var i = 0; i < others.length; i++) {
    var result = amount * getRate(from, others[i]);
    document.getElementById("label" + i).textContent = "In " + others[i];
    document.getElementById("marginLabel" + i).textContent = "In " + others[i] + " with margin";
    show("result" + i, result, 2);
    show("resultMargin" + i, result * (1 + margin), 2);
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

      buy.USD = Number(usd.buy) / usd.currency.unit;
      sell.USD = Number(usd.sell) / usd.currency.unit;
      buy.EUR = Number(eur.buy) / eur.currency.unit;
      sell.EUR = Number(eur.sell) / eur.currency.unit;

      show("usdBuy", buy.USD, 2);
      show("usdSell", sell.USD, 2);
      show("eurBuy", buy.EUR, 2);
      show("eurSell", sell.EUR, 2);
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
