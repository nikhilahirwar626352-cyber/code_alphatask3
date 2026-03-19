import express from "express";
import cors from "cors";
import restaurantRoutes from "./routes/restaurant.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/restaurant", restaurantRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

export default app;
