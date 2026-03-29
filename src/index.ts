import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./config/db";

import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import routineRoutes from "./routes/routineRoutes";
import exerciseRoutes from "./routes/exerciseRoutes";
import routineExerciseRoutes from "./routes/routineExerciseRoutes";
import workoutRoutes from "./routes/workoutRoutes";

import { verifyToken } from "./middlewares/authMiddleware";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 RUTAS
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/routines", routineRoutes);
app.use("/api/exercises", exerciseRoutes);
app.use("/api/routine-exercises", routineExerciseRoutes);
app.use("/api/workouts", workoutRoutes);

// BASE
app.get("/", (req, res) => {
  res.send("🚀 API FitCore Pro funcionando");
});

// TEST DB
app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch {
    res.status(500).json({ message: "Error DB" });
  }
});

// PRIVADA
app.get("/private", verifyToken, (req, res) => {
  res.json({ message: "🔒 OK" });
});

// DB CONNECT
pool.connect()
  .then(() => console.log("✅ Conectado a PostgreSQL"))
  .catch((err) => console.error(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🔥 Servidor en http://localhost:${PORT}`);
});