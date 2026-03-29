import { Router } from "express";
import {
  getExercises,
  createExercise,
  updateExercise,
  deleteExercise,
} from "../controllers/exerciseController";

import { verifyToken } from "../middlewares/authMiddleware";

const router = Router();

router.get("/", verifyToken, getExercises);
router.post("/", verifyToken, createExercise);
router.put("/:id", verifyToken, updateExercise);
router.delete("/:id", verifyToken, deleteExercise);

export default router;