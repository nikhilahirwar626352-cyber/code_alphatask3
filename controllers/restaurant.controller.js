import Menu from "../models/Menu.js";
import Order from "../models/Order.js";

/* ================= MENU ================= */

// Create Menu Item
export const createMenuItem = async (req, res) => {
  try {
    const item = await Menu.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Menu Items
export const getMenu = async (req, res) => {
  try {
    const menu = await Menu.find();
    res.json(menu);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= ORDER ================= */

// Create Order
export const createOrder = async (req, res) => {
  try {
    console.log("Incoming Body:", req.body);

    const { items, total } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ message: "No items selected" });
    }

    const order = await Order.create({
      items,
      total,
    });

    console.log("Order Saved:", order);

    res.status(201).json(order);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get All Orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
