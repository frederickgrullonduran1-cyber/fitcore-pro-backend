import { Request, Response } from "express";
import { pool } from "../config/db";

interface AuthRequest extends Request {
  user?: any;
}

// 🔹 GUARDAR ENTRENAMIENTO
export const createWorkout = async (req: AuthRequest, res: Response) => {
  const { routine_id, duration, calories } = req.body;

  try {
    const userId = req.user.id;

    const result = await pool.query(
      `INSERT INTO workouts (user_id, routine_id, duration, calories)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [userId, routine_id, duration, calories]
    );

    res.status(201).json({
      message: "Workout saved",
      workout: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: "Error saving workout" });
  }
};

// 🔹 HISTORIAL
export const getWorkouts = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT w.*, r.name as routine_name
       FROM workouts w
       JOIN routines r ON r.id = w.routine_id
       WHERE w.user_id = $1
       ORDER BY w.created_at DESC`,
      [userId]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Error getting workouts" });
  }
};