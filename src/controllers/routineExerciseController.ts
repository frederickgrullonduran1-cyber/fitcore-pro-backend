import { Request, Response } from "express";
import { pool } from "../config/db";

// 🔹 AGREGAR EJERCICIO A RUTINA
export const addExerciseToRoutine = async (req: Request, res: Response) => {
  const { routine_id, exercise_id, reps, sets } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO routine_exercises (routine_id, exercise_id, reps, sets)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [routine_id, exercise_id, reps, sets]
    );

    res.status(201).json({
      message: "Exercise added to routine",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: "Error adding exercise to routine" });
  }
};

// 🔹 VER EJERCICIOS DE UNA RUTINA
export const getRoutineExercises = async (req: Request, res: Response) => {
  const { routineId } = req.params;

  try {
    const result = await pool.query(
      `SELECT e.*, re.reps, re.sets
       FROM routine_exercises re
       JOIN exercises e ON e.id = re.exercise_id
       WHERE re.routine_id = $1`,
      [routineId]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Error getting routine exercises" });
  }
};