import type { Request, Response } from "express";
import type { Service } from "../../types/services.ts";
import type { Carwash } from "../../types/carwash.ts";
import pool from "../database/db.connection.js";

export async function getCarwashes(_req: Request, res: Response) {
  try {
    const response = await pool.query<Carwash>("SELECT id, name FROM carwashes ");
    if (response.rows.length == 0) {
      return res.status(404).json({ message: "No se han encontrado lavaderos de autos." });
    }
    const carwashes = response.rows;

    const results = await Promise.all(
      carwashes.map(async (carwash): Promise<Service[] | null> => {
        const servicesResponse = await pool.query<Service>(
          "SELECT id, vehicle_type, price, time, service_type, carwash_id FROM prices WHERE carwash_id=$1 ",
          [carwash.id],
        );
        if (servicesResponse.rows.length === 0) {
          return null;
        }
        return servicesResponse.rows;
      }),
    );
    const services = results.flatMap((item) => item ?? []);
    return res.status(200).json({ carwashes, services });
  } catch (e) {
    console.log(e);
    return res.status(500).json({ message: "Error interno del servidor." });
  }
}
