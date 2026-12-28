# Soundpeats.pk - Assignment 3
Same reference site as Assignment 2: https://soundpeats.pk/
Attiq ur Rehman, FA24-BCS-167

## Run
fetch() does not work from file://, so use a local server:
VS Code "Live Server", or `python -m http.server` then open http://localhost:8000

## Features
- products.json loaded with fetch; grid and product page rendered by JavaScript
- Add to Cart with header count; cart saved in localStorage
- cart.html: change quantity, remove, running total (map/filter/reduce)
- Checkout form validated with regular expressions
