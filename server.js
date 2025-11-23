import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";

import authRoutes from "./app/routes/authRoutes.js";
import customerRoutes from "./app/routes/customerRoutes.js";
import caseRoutes from "./app/routes/caseRoutes.js";
import { errorHandler } from "./app/middleware/errorMiddleware.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/cases", caseRoutes);

app.get("/", (req, res) => {
  res.json({ message: "CRM Backend API is running" });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
