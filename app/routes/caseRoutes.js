import express from "express";
import { getCases, createCase, updateCase } from "../controllers/caseController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getCases);
router.post("/", protect, createCase);
router.patch("/:id", protect, updateCase);

export default router;
