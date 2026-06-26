import { useQuery } from "@tanstack/react-query";
import { apiFetch, buildQuery } from "../services/api";
import type { Incident, IncidentFilters } from "../types/incident";

export function useIncidents(filters: IncidentFilters) {
  const query = buildQuery({
    status: filters.status,
    type: filters.type,
    zoneId: filters.zoneId,
  });

  return useQuery({
    queryKey: ["incidents", filters.status, filters.type, filters.zoneId],
    queryFn: () => apiFetch<Incident[]>(`/incidents${query}`),
  });
}