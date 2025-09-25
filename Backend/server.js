const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
dotenv.config({ path: path.join(__dirname, ".env") });
const connectDB = require("./src/db");
const productRoutes = require("./src/routes/product.routes.js");
const userRoutes = require("./src/routes/user.routes.js");
const orderRoutes = require("./src/routes/order.routes.js");



// Body parsers first
app.use(express.urlencoded({ extended: true }));
// Allow primitive JSON bodies (e.g., true/"text") to avoid strict parse errors
app.use(express.json({ strict: false }));

// CORS configuration (dev-friendly)
const corsOptions = {
  origin: true, // reflect request origin (allows http://localhost:4200, 3000, etc.)
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));


app.use("/api/user", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);



connectDB()
  .then(() => {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error starting server:", error.message);
  });