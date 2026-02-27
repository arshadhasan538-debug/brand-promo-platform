const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Brand Promotion Backend is Live 🚀");
});

// Dummy brands
app.get("/brands", (req, res) => {
  res.json([
    { id: 1, name: "Nike", budget: 5000 },
    { id: 2, name: "Adidas", budget: 3000 },
  ]);
});

// Dummy influencers
app.get("/influencers", (req, res) => {
  res.json([
    { id: 1, name: "Influencer A", followers: 10000 },
    { id: 2, name: "Influencer B", followers: 25000 },
  ]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
