const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

const products = [
  { id: 1, name: "Pop Clip 2", price: 12999, image: "images/p1.jpg" },
  { id: 2, name: "Air 5 Pro", price: 17999, image: "images/p2.jpg" },
  { id: 3, name: "Air5 Pro+", price: 19999, image: "images/p3.jpg" },
  { id: 4, name: "T3 Pro", price: 4499, image: "images/p4.jpg" },
  { id: 5, name: "Clip 1", price: 9999, image: "images/p5.jpg" },
  { id: 6, name: "PearlClip Pro", price: 9999, image: "images/p6.jpg" }
];

// Serves the HTML page and images (static files, not an API route)
app.use(express.static(path.join(__dirname, "public")));

// The only API route
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
