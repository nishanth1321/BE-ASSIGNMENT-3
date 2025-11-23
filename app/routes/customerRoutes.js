import express from "express";
import {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customerController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All customer routes protected
router.get("/", protect, getCustomers);
router.get("/:id", protect, getCustomerById);
router.post("/", protect, createCustomer);
router.patch("/:id", protect, updateCustomer);
router.delete("/:id", protect, deleteCustomer);

export default router;
