import type { Request, Response } from "express";
import { ServiceType, VehicleType, type Service } from "../../types/services.js";
import pool from "../database/db.connection.js";

export async function createCarwashService(req: Request, res: Response) {
  const { vehicle_type, price, time, service_type, carwash_id } = req.body;

  if (
    !Object.values(VehicleType).includes(vehicle_type as VehicleType) ||
    price <= 0 ||
    time <= 0 ||
    !Object.values(ServiceType).includes(service_type as ServiceType) ||
    !carwash_id
  ) {
    return res.status(400).json({ message: "Datos inválidos o incompletos." });
  }

  try {
    const response = await pool.query<Service>(
      `INSERT INTO prices
       (vehicle_type, price, time, service_type, carwash_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, vehicle_type, price, time, service_type`,
      [vehicle_type.trim(), price, time, service_type, carwash_id],
    );

    if (response.rows.length === 0) {
      return res.status(404).json({ message: "Error al crear el servicio." });
    }

    return res
      .status(200)
      .json({ service: response.rows[0], message: "Servicio creado correctamente." });
  } catch (e) {
    console.log(e);
    return res.status(500).json({ message: "Error interno del servidor." });
  }
}
