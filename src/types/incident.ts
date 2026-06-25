export type IncidentType = "OVERFLOW" | "DAMAGE" | "LITTERING" | "OTHER";
export type IncidentStatus = "REPORTED" | "IN_PROGRESS" | "RESOLVED";

export interface Incident {
  id: string;
  type: IncidentType;
  status: IncidentStatus;
  description: string;
  lat: number;
  lng: number;
  zoneId: string;
  createdAt: string;
}

export interface IncidentFilters {
  status?: IncidentStatus;
  type?: IncidentType;
  zoneId?: string;
}

export interface CreateIncidentPayload {
  type: IncidentType;
  description: string;
  lat: number;
  lng: number;
  zoneId: string;
}