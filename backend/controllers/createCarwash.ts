import type { Request, Response } from "express";
import { ServiceType, type Service } from "../../types/services.js";
import type { Carwash, CarwashWithServices } from "../../types/carwash.js";
import pool from "../database/db.connection.js";

export async function createCarwash(req: Request, res: Response) {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Datos inválidos o incompletos." });
  }
  try {
    const response = await pool.query<Carwash>(
      "INSERT into carwashes (name) VALUES ($1) RETURNING id, name",
      [name],
    );
    if (response.rows.length == 0) {
      return res.status(404).json({ message: "Error al crear el lavadero de autos." });
    }
    const carwash = response.rows[0];

    return res.status(200).json({ carwash, message: "Lavadero de autos creado correctamente." });
  } catch (e) {
    console.log(e);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
}
