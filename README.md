# Currency Converter

A small web page that converts US dollars to euros and Nepali rupees, using the latest exchange rates from Nepal Rastra Bank.

🔗 **Live:** https://gojiradarpan.github.io/currency-converter/

## What it does

- Fetches the latest **buying and selling rates** for USD and EUR (in NPR) from the Nepal Rastra Bank API.
- Uses the two rates that give the **highest return**, shown in green: the USD selling rate and the EUR buying rate.
- Converts any amount of **USD into EUR and NPR** as you type.
- Has a **margin (%)** box that raises the converted amounts by that percentage.
- Puts the boxes side by side on wide screens and under each other on small ones.

Nepal Rastra Bank publishes rates once a day, so the page shows the newest day it can find.

## The formula

```
USD → EUR = USD selling rate ÷ EUR buying rate
USD → NPR = USD selling rate
result    = amount × rate × (1 + margin / 100)
```

## Data source

[Nepal Rastra Bank Forex API (v1)](https://www.nrb.org.np/api-docs-v1). Rates are for reference only. A bank would normally pay less, because it uses the opposite rates.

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
