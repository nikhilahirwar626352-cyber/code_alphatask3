 import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  items: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Menu"
    }
  ],
  total: Number
});


export default mongoose.model("Order", orderSchema);

 