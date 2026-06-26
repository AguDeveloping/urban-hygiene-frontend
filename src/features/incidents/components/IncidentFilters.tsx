import * as Select from "@radix-ui/react-select";
import { useAppDispatch, useAppSelector } from "../../../hooks/useAppDispatch";
import { setIncidentFilters } from "../../../store/filtersSlice";
import { useZones } from "../../../hooks/useZones";
import type { IncidentStatus, IncidentType } from "../../../types/incident";

const STATUS_OPTIONS: { value: IncidentStatus | ""; label: string }[] = [
  { value: "", label: "Todos" },
  { value: "REPORTED", label: "Reportado" },
  { value: "IN_PROGRESS", label: "En progreso" },
  { value: "RESOLVED", label: "Resuelto" },
];

const TYPE_OPTIONS: { value: IncidentType | ""; label: string }[] = [
  { value: "", label: "Todos" },
  { value: "OVERFLOW", label: "Desbordamiento" },
  { value: "DAMAGE", label: "Daño" },
  { value: "LITTERING", label: "Basura" },
  { value: "OTHER", label: "Otro" },
];

export function IncidentFilters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters.incidents);
  const { data: zones } = useZones();

  const handleStatusChange = (value: string) => {
    const newStatus = value === "" ? undefined : (value as IncidentStatus);
    dispatch(setIncidentFilters({ ...filters, status: newStatus }));
  };

  const handleTypeChange = (value: string) => {
    const newType = value === "" ? undefined : (value as IncidentType);
    dispatch(setIncidentFilters({ ...filters, type: newType }));
  };

  const handleZoneChange = (value: string) => {
    const newZoneId = value === "" ? undefined : value;
    dispatch(setIncidentFilters({ ...filters, zoneId: newZoneId }));
  };

  return (
    <div className="flex gap-4 flex-wrap">
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-slate-700">Estado</label>
        <Select.Root value={filters.status || ""} onValueChange={handleStatusChange}>
          <Select.Trigger className="px-3 py-2 border border-slate-300 rounded bg-white text-sm min-w-[150px]">
            <Select.Value placeholder="Seleccionar estado" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Content className="bg-white border border-slate-200 rounded shadow-lg z-50">
              <Select.Viewport>
                {STATUS_OPTIONS.map((option) => (
                  <Select.Item key={option.value} value={option.value} className="px-3 py-2 hover:bg-slate-100 cursor-pointer text-sm">
                    <Select.ItemText>{option.label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-slate-700">Tipo</label>
        <Select.Root value={filters.type || ""} onValueChange={handleTypeChange}>
          <Select.Trigger className="px-3 py-2 border border-slate-300 rounded bg-white text-sm min-w-[150px]">
            <Select.Value placeholder="Seleccionar tipo" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Content className="bg-white border border-slate-200 rounded shadow-lg z-50">
              <Select.Viewport>
                {TYPE_OPTIONS.map((option) => (
                  <Select.Item key={option.value} value={option.value} className="px-3 py-2 hover:bg-slate-100 cursor-pointer text-sm">
                    <Select.ItemText>{option.label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-slate-700">Zona</label>
        <Select.Root value={filters.zoneId || ""} onValueChange={handleZoneChange}>
          <Select.Trigger className="px-3 py-2 border border-slate-300 rounded bg-white text-sm min-w-[150px]">
            <Select.Value placeholder="Seleccionar zona" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Content className="bg-white border border-slate-200 rounded shadow-lg z-50">
              <Select.Viewport>
                <Select.Item value="" className="px-3 py-2 hover:bg-slate-100 cursor-pointer text-sm">
                  <Select.ItemText>Todas</Select.ItemText>
                </Select.Item>
                {zones?.map((zone) => (
                  <Select.Item key={zone.id} value={zone.id} className="px-3 py-2 hover:bg-slate-100 cursor-pointer text-sm">
                    <Select.ItemText>{zone.name}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>
    </div>
  );
}