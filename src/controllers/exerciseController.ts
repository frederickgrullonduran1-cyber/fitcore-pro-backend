import { Request, Response } from "express";
import { pool } from "../config/db";

// 🔹 OBTENER EJERCICIOS
export const getExercises = async (req: Request, res: Response) => {
  try {
    const exercises = await pool.query("SELECT * FROM exercises");
    res.json(exercises.rows);
  } catch (error) {
    res.status(500).json({ message: "Error getting exercises" });
  }
};

// 🔹 CREAR EJERCICIO
export const createExercise = async (req: Request, res: Response) => {
  const { name, description, duration, calories, image } = req.body;

  try {
    const newExercise = await pool.query(
      `INSERT INTO exercises (name, description, duration, calories, image)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, description, duration, calories, image]
    );

    res.status(201).json({
      message: "Exercise created",
      exercise: newExercise.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating exercise" });
  }
};

// 🔹 ACTUALIZAR
export const updateExercise = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, description, duration, calories, image } = req.body;

  try {
    const updated = await pool.query(
      `UPDATE exercises 
       SET name=$1, description=$2, duration=$3, calories=$4, image=$5 
       WHERE id=$6 RETURNING *`,
      [name, description, duration, calories, image, id]
    );

    res.json({
      message: "Exercise updated",
      exercise: updated.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating exercise" });
  }
};

// 🔹 ELIMINAR
export const deleteExercise = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM exercises WHERE id=$1", [id]);
    res.json({ message: "Exercise deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting exercise" });
  }
};