import { Router } from "express";
import {
  createWorkout,
  getWorkouts,
} from "../controllers/workoutController";

import { verifyToken } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", verifyToken, createWorkout);
router.get("/", verifyToken, getWorkouts);

export default router;