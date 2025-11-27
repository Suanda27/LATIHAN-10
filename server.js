require("dotenv").config();
const express = require("express");
const app = express();
const PORT = 8001;

app.use(express.json());

// Routes
const authRoutes = require("./routes/auth.routes");
app.use("/api/auth", authRoutes); // ← perbaikan di sini

const userRoutes = require("./routes/user.routes");
app.use("/api/user", userRoutes);

const productRoutes = require("./routes/products.routes");
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Hello, World");
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
