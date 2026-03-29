import { Router } from "express";
import {
  addExerciseToRoutine,
  getRoutineExercises,
} from "../controllers/routineExerciseController";

import { verifyToken } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", verifyToken, addExerciseToRoutine);
router.get("/:routineId", verifyToken, getRoutineExercises);

export default router;