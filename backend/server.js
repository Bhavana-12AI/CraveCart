import express from "express";
import cors from "cors";
import menuRoutes from "./routes/menuRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

const allowedOrigins = [
  "https://crave-cart-three.vercel.app",
  "https://crave-cart-d3h5hidc2-bhavanavelupally-1314.vercel.app",
  "https://crave-cart-i6pr9143s-bhavanavelupally-1314.vercel.app",
  "https://crave-cart-k85i9jb4i-bhavanavelupally-1314.vercel.app"
];

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("CraveCart API is running 🍔");
});

app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    message: "Something went wrong on the server."
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`CraveCart API running at http://localhost:${PORT}`);
});