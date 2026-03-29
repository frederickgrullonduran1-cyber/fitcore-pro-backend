import { Router } from "express";
import {
  getRoutines,
  createRoutine,
  updateRoutine,
  deleteRoutine,
} from "../controllers/routineController";

import { verifyToken } from "../middlewares/authMiddleware";

const router = Router();

router.get("/", verifyToken, getRoutines);
router.post("/", verifyToken, createRoutine);
router.put("/:id", verifyToken, updateRoutine);
router.delete("/:id", verifyToken, deleteRoutine);

export default router;