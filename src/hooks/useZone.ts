import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../services/api";
import type { Zone } from "../types/zone";

export function useZone(id: string) {
  return useQuery({
    queryKey: ["zone", id],
    queryFn: () => apiFetch<Zone>(`/zones/${id}`),
    enabled: !!id,
  });
}