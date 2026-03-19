import app from "./app.js";
import connectDB from "./db/db.js";
import dotenv from "dotenv";
dotenv.config();

connectDB();

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
