import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../services/api";
import type { Zone } from "../types/zone";

export function useZones() {
  return useQuery({
    queryKey: ["zones"],
    queryFn: () => apiFetch<Zone[]>("/zones"),
  });
}