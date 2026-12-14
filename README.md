# Currency Converter

A small web page that converts between US dollars, euros and Nepali rupees, using the latest exchange rates from Nepal Rastra Bank.

🔗 **Live:** https://gojiradarpan.github.io/currency-converter/

## What it does

- Fetches the latest **USD selling rate** and **EUR buying rate** (in NPR) from the Nepal Rastra Bank API.
- Works out the **USD → EUR** and **EUR → USD** rates from those two numbers.
- Has a **margin (%)** box that raises the USD ↔ EUR rate by that percentage.
- Converts any amount of USD or EUR into NPR and into the other currency, with and without the margin.

Nepal Rastra Bank publishes rates once a day, so the page shows the newest day it can find.

## The formula

```
USD → EUR = USD selling rate ÷ EUR buying rate
EUR → USD = EUR buying rate ÷ USD selling rate
rate with margin = rate × (1 + margin / 100)
```

## Data source

[Nepal Rastra Bank Forex API (v1)](https://www.nrb.org.np/api-docs-v1). Rates are for reference only.

## Built with

Plain HTML, CSS and JavaScript (index.html, style.css and script.js), no frameworks. Hosted with GitHub Pages.

## Run it locally

```
git clone https://github.com/gojiradarpan/currency-converter.git
cd currency-converter
open index.html # macOS
```

On Windows or Linux, just double-click index.html.

## Part of my portfolio

This is one of my personal projects: https://gojiradarpan.github.io/my-website/

© Darpan Bhandari
