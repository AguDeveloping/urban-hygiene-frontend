import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useIncidents } from "../useIncidents";
import { createWrapper } from "../../test/test-utils";
import type { Incident } from "../../types/incident";

const mockIncidents: Incident[] = [
  {
    id: "1",
    type: "OVERFLOW",
    status: "REPORTED",
    description: "Contenedor desbordado",
    lat: -34.6037,
    lng: -58.3816,
    zoneId: "1",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    type: "DAMAGE",
    status: "IN_PROGRESS",
    description: "Banco roto",
    lat: -34.6100,
    lng: -58.3900,
    zoneId: "2",
    createdAt: "2024-01-14T10:30:00Z",
  },
];

describe("useIncidents", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("debería fetchear incidentes sin filtros", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => mockIncidents,
    } as Response);

    const { result } = renderHook(() => useIncidents({}), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(fetchSpy).toHaveBeenCalledWith(
      "http://localhost:3000/incidents",
      expect.any(Object)
    );
    expect(result.current.data).toEqual(mockIncidents);
  });

  it("debería construir query string con filtros", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => [mockIncidents[0]],
    } as Response);

    const { result } = renderHook(
      () => useIncidents({ status: "REPORTED", type: "OVERFLOW", zoneId: "1" }),
      { wrapper: createWrapper() }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(fetchSpy).toHaveBeenCalledWith(
      "http://localhost:3000/incidents?status=REPORTED&type=OVERFLOW&zoneId=1",
      expect.any(Object)
    );
  });

  it("debería manejar error de API", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ message: "Server error" }),
    } as Response);

    const { result } = renderHook(() => useIncidents({}), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toEqual({
      status: 500,
      body: { message: "Server error" },
    });
  });
});