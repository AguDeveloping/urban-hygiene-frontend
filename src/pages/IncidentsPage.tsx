import { Link } from "react-router-dom";
import { IncidentFilters } from "../features/incidents/components/IncidentFilters";
import { IncidentList } from "../features/incidents/components/IncidentList";

export function IncidentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Incidentes</h2>
        <Link
          to="/incidents/new"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Nuevo Incidente
        </Link>
      </div>
      <IncidentFilters />
      <IncidentList />
    </div>
  );
}