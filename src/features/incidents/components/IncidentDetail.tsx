import { useParams, Link } from "react-router-dom";
import { useIncident } from "../../../hooks/useIncident";
import { useZone } from "../../../hooks/useZone";

export function IncidentDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: incident, isLoading, isError } = useIncident(id || "");
  const { data: zone } = useZone(incident?.zoneId || "");

  if (isLoading) return <div className="text-slate-500">Cargando incidente...</div>;
  if (isError) return <div className="text-red-600">Error al cargar incidente</div>;
  if (!incident) return <div className="text-slate-500">Incidente no encontrado</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/incidents" className="text-blue-600 hover:underline">
          ← Volver al listado
        </Link>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Incidente #{incident.id}</h2>
            <span className={`px-3 py-1 rounded text-sm font-medium ${
              incident.status === "REPORTED" ? "bg-yellow-100 text-yellow-800" :
              incident.status === "IN_PROGRESS" ? "bg-blue-100 text-blue-800" :
              "bg-green-100 text-green-800"
            }`}>
              {incident.status}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
          <div>
            <label className="text-sm font-medium text-slate-700">Tipo</label>
            <p className="mt-1 text-slate-900">{incident.type}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Zona</label>
            <p className="mt-1 text-slate-900">{zone?.name || incident.zoneId}</p>
          </div>

          <div className="col-span-2">
            <label className="text-sm font-medium text-slate-700">Descripción</label>
            <p className="mt-1 text-slate-900">{incident.description}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Ubicación</label>
            <p className="mt-1 text-slate-900">
              Lat: {incident.lat.toFixed(6)}, Lng: {incident.lng.toFixed(6)}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Fecha de creación</label>
            <p className="mt-1 text-slate-900">
              {new Date(incident.createdAt).toLocaleString("es-AR")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}