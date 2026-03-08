const express = require("express");
const cors = require("cors");
const fs = require("fs").promises;
const path = require("path");

const connectDB = require("./db");
const Order = require("./backend/models/order");

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// serve frontend files
app.use(express.static(__dirname));

const restaurantsFile = path.join(__dirname, "restaurants.json");

// open website
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// GET restaurants
app.get("/api/restaurants", async (req, res) => {
  try {
    const data = await fs.readFile(restaurantsFile, "utf8");
    const restaurants = JSON.parse(data);
    res.json(restaurants);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error reading restaurants" });
  }
});

// GET orders
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching orders" });
  }
});

// POST order
app.post("/api/orders", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json(newOrder);
  } catch (err) {
    res.status(500).json({ message: "Error saving order" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});