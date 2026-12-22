import type { FleetVehicle } from "./db";
import type { BookingVehicleOption } from "@/components/BookingSection";

/** Pick only the fields the client-side booking form needs. */
export function toBookingVehicles(vehicles: FleetVehicle[]): BookingVehicleOption[] {
  return vehicles.map((v) => ({
    id: v.id,
    name: v.name,
    year: v.year,
    passengers: v.passengers,
    luggage: v.luggage,
    airport_gel: v.airport_gel,
    hourly_gel: v.hourly_gel,
    day_gel: v.day_gel,
    extra_hour_gel: v.extra_hour_gel,
  }));
}
