export enum ServiceType {
  Simple = "Simple",
  Completo = "Completo",
  Tapizados = "Tapizados",
}
export enum VehicleType {
  Auto = "Auto",
  Suv = "Suv",
  Pickup = "Pickup",
  Moto = "Moto",
}

export interface Service {
  id: string;
  vehicle_type: VehicleType;
  price: number;
  time: number;
  service_type: ServiceType;
}
