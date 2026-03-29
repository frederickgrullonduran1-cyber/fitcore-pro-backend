import { Request, Response } from "express";
import { pool } from "../config/db";

// 🔹 OBTENER TODAS LAS RUTINAS
export const getRoutines = async (req: Request, res: Response) => {
  try {
    const routines = await pool.query("SELECT * FROM routines");
    res.json(routines.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error getting routines" });
  }
};

// 🔹 CREAR RUTINA
export const createRoutine = async (req: Request, res: Response) => {
  const { name, description, level } = req.body;

  try {
    const newRoutine = await pool.query(
      "INSERT INTO routines (name, description, level) VALUES ($1, $2, $3) RETURNING *",
      [name, description, level]
    );

    res.status(201).json({
      message: "Routine created",
      routine: newRoutine.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating routine" });
  }
};

// 🔹 ACTUALIZAR RUTINA
export const updateRoutine = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, description, level } = req.body;

  try {
    const updated = await pool.query(
      `UPDATE routines 
       SET name=$1, description=$2, level=$3 
       WHERE id=$4 RETURNING *`,
      [name, description, level, id]
    );

    res.json({
      message: "Routine updated",
      routine: updated.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating routine" });
  }
};

// 🔹 ELIMINAR RUTINA
export const deleteRoutine = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM routines WHERE id=$1", [id]);

    res.json({ message: "Routine deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting routine" });
  }
};