import { IncidentFilters } from "../features/incidents/components/IncidentFilters";
import { IncidentList } from "../features/incidents/components/IncidentList";

export function IncidentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Incidentes</h2>
      </div>
      <IncidentFilters />
      <IncidentList />
    </div>
  );
}