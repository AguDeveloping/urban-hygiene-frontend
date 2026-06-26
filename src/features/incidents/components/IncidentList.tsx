import { useNavigate } from "react-router-dom";
import { useIncidents } from "../../../hooks/useIncidents";
import { useAppSelector } from "../../../hooks/useAppDispatch";

export function IncidentList() {
  const navigate = useNavigate();
  const filters = useAppSelector((state) => state.filters.incidents);
  const { data: incidents, isLoading, isError } = useIncidents(filters);

  if (isLoading) return <div className="text-slate-500">Cargando incidentes...</div>;
  if (isError) return <div className="text-red-600">Error al cargar incidentes</div>;
  if (!incidents?.length) return <div className="text-slate-500">No hay incidentes</div>;

  return (
    <div className="bg-white border border-slate-200 rounded overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="text-left px-4 py-2 font-medium">Tipo</th>
            <th className="text-left px-4 py-2 font-medium">Estado</th>
            <th className="text-left px-4 py-2 font-medium">Descripción</th>
            <th className="text-left px-4 py-2 font-medium">Zona</th>
            <th className="text-left px-4 py-2 font-medium">Fecha</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <tr 
              key={incident.id} 
              className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
              onClick={() => navigate(`/incidents/${incident.id}`)}
            >
              <td className="px-4 py-2">{incident.type}</td>
              <td className="px-4 py-2">
                <span className={`px-2 py-1 rounded text-xs ${
                  incident.status === "REPORTED" ? "bg-yellow-100 text-yellow-800" :
                  incident.status === "IN_PROGRESS" ? "bg-blue-100 text-blue-800" :
                  "bg-green-100 text-green-800"
                }`}>
                  {incident.status}
                </span>
              </td>
              <td className="px-4 py-2">{incident.description}</td>
              <td className="px-4 py-2">{incident.zoneId}</td>
              <td className="px-4 py-2">{new Date(incident.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}