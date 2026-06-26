import { z } from "zod";

export const createIncidentSchema = z.object({
  type: z.enum(["OVERFLOW", "DAMAGE", "LITTERING", "OTHER"], {
    error: "El tipo es requerido",
  }),
  description: z.string().min(10, { error: "La descripción debe tener al menos 10 caracteres" }),
  lat: z.number().min(-90, { error: "Latitud inválida" }).max(90, { error: "Latitud inválida" }),
  lng: z.number().min(-180, { error: "Longitud inválida" }).max(180, { error: "Longitud inválida" }),
  zoneId: z.string().min(1, { error: "La zona es requerida" }),
});

export type CreateIncidentInput = z.infer<typeof createIncidentSchema>;