import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Select from "@radix-ui/react-select";
import { useCreateIncident } from "../../../hooks/useCreateIncident";
import { useZones } from "../../../hooks/useZones";
import { createIncidentSchema, type CreateIncidentInput } from "../../../types/incident.schema";
import type { IncidentType } from "../../../types/incident";

// Tipos para errores de la API
interface ApiErrorIssue {
  path: (string | number)[];
  message: string;
}

interface ApiError {
  status: number;
  body: {
    issues: ApiErrorIssue[];
    name: string;
  };
}

const TYPE_OPTIONS: { value: IncidentType; label: string }[] = [
  { value: "OVERFLOW", label: "Desbordamiento" },
  { value: "DAMAGE", label: "Daño" },
  { value: "LITTERING", label: "Basura" },
  { value: "OTHER", label: "Otro" },
];

export function IncidentForm() {
  const navigate = useNavigate();
  const { data: zones } = useZones();
  const createIncident = useCreateIncident();

  const [formData, setFormData] = useState<Partial<CreateIncidentInput>>({
    type: undefined,
    description: "",
    lat: undefined,
    lng: undefined,
    zoneId: undefined,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: keyof CreateIncidentInput, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const validation = createIncidentSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      await createIncident.mutateAsync(validation.data);
      navigate("/incidents");
    } catch (error: unknown) {
      const apiError = error as ApiError;
      if (apiError?.status === 400 && apiError?.body?.issues) {
        const fieldErrors: Record<string, string> = {};
        apiError.body.issues.forEach((issue) => {
          const field = issue.path[0] as string;
          fieldErrors[field] = issue.message;
        });
        setErrors(fieldErrors);
      } else {
        setErrors({ form: "Error al crear el incidente" });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/incidents")}
          className="text-blue-600 hover:underline"
        >
          ← Volver al listado
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-6">Reportar Nuevo Incidente</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.form && (
            <div className="p-3 bg-red-50 border border-red-200 rounded text-red-800 text-sm">
              {errors.form}
            </div>
          )}

          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700">
                Tipo <span className="text-red-500">*</span>
              </label>
              <Select.Root
                value={formData.type || ""}
                onValueChange={(v) => handleChange("type", v)}
              >
                <Select.Trigger className="px-3 py-2 border border-slate-300 rounded bg-white text-sm">
                  <Select.Value placeholder="Seleccionar tipo" />
                </Select.Trigger>
                <Select.Portal>
                  <Select.Content className="bg-white border border-slate-200 rounded shadow-lg z-50">
                    <Select.Viewport>
                      {TYPE_OPTIONS.map((option) => (
                        <Select.Item
                          key={option.value}
                          value={option.value}
                          className="px-3 py-2 hover:bg-slate-100 cursor-pointer text-sm"
                        >
                          <Select.ItemText>{option.label}</Select.ItemText>
                        </Select.Item>
                      ))}
                    </Select.Viewport>
                  </Select.Content>
                </Select.Portal>
              </Select.Root>
              {errors.type && <span className="text-red-600 text-xs">{errors.type}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700">
                Zona <span className="text-red-500">*</span>
              </label>
              <Select.Root
                value={formData.zoneId || ""}
                onValueChange={(v) => handleChange("zoneId", v)}
              >
                <Select.Trigger className="px-3 py-2 border border-slate-300 rounded bg-white text-sm">
                  <Select.Value placeholder="Seleccionar zona" />
                </Select.Trigger>
                <Select.Portal>
                  <Select.Content className="bg-white border border-slate-200 rounded shadow-lg z-50">
                    <Select.Viewport>
                      {zones?.map((zone) => (
                        <Select.Item
                          key={zone.id}
                          value={zone.id}
                          className="px-3 py-2 hover:bg-slate-100 cursor-pointer text-sm"
                        >
                          <Select.ItemText>{zone.name}</Select.ItemText>
                        </Select.Item>
                      ))}
                    </Select.Viewport>
                  </Select.Content>
                </Select.Portal>
              </Select.Root>
              {errors.zoneId && <span className="text-red-600 text-xs">{errors.zoneId}</span>}
            </div>

            <div className="col-span-2 flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700">
                Descripción <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.description || ""}
                onChange={(e) => handleChange("description", e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded text-sm min-h-[100px] resize-y"
                placeholder="Describa el incidente..."
              />
              {errors.description && (
                <span className="text-red-600 text-xs">{errors.description}</span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700">
                Latitud <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="any"
                value={formData.lat || ""}
                onChange={(e) => handleChange("lat", parseFloat(e.target.value))}
                className="px-3 py-2 border border-slate-300 rounded text-sm"
                placeholder="-34.6037"
              />
              {errors.lat && <span className="text-red-600 text-xs">{errors.lat}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700">
                Longitud <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="any"
                value={formData.lng || ""}
                onChange={(e) => handleChange("lng", parseFloat(e.target.value))}
                className="px-3 py-2 border border-slate-300 rounded text-sm"
                placeholder="-58.3816"
              />
              {errors.lng && <span className="text-red-600 text-xs">{errors.lng}</span>}
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t border-slate-200">
            <button
              type="submit"
              disabled={createIncident.isPending}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              {createIncident.isPending ? "Creando..." : "Crear Incidente"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/incidents")}
              className="px-6 py-2 border border-slate-300 rounded hover:bg-slate-50"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}