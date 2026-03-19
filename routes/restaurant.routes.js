import express from "express";
import {
  createMenuItem,
  getMenu,
  createOrder,
  getOrders
} from "../controllers/restaurant.controller.js";

const router = express.Router();

// Menu routes
router.post("/menu", createMenuItem);
router.get("/menu", getMenu);

// Order routes
router.post("/order", createOrder);
router.get("/order", getOrders);

export default router; 