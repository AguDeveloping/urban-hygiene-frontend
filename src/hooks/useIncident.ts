import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../services/api";
import type { Incident } from "../types/incident";

export function useIncident(id: string) {
  return useQuery({
    queryKey: ["incident", id],
    queryFn: () => apiFetch<Incident>(`/incidents/${id}`),
    enabled: !!id,
  });
}