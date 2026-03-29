import { Request, Response } from "express";
import { pool } from "../config/db";

interface AuthRequest extends Request {
  user?: any;
}

// 🔹 OBTENER PERFIL
export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;

    const user = await pool.query(
      "SELECT id, name, email, age, weight, height, goal FROM users WHERE id = $1",
      [userId]
    );

    res.json(user.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error getting profile" });
  }
};

// 🔹 ACTUALIZAR PERFIL
export const updateProfile = async (req: AuthRequest, res: Response) => {
  const { age, weight, height, goal } = req.body;

  try {
    const userId = req.user.id;

    const updatedUser = await pool.query(
      `UPDATE users 
       SET age=$1, weight=$2, height=$3, goal=$4 
       WHERE id=$5 
       RETURNING *`,
      [age, weight, height, goal, userId]
    );

    res.json({
      message: "Profile updated successfully",
      user: updatedUser.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating profile" });
  }
};