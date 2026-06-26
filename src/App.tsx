import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "./services/api";
import { IncidentsPage } from "./pages/IncidentsPage";
import { IncidentDetail } from "./features/incidents/components/IncidentDetail";
import { IncidentForm } from "./features/incidents/components/IncidentForm";
import type { Zone } from "./types/zone";

function HealthCheck() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["zones-health"],
    queryFn: () => apiFetch<Zone[]>("/zones"),
  });

  if (isLoading) return <span className="text-slate-500">Conectando API…</span>;
  if (isError) return <span className="text-red-600">API no disponible</span>;
  return <span className="text-emerald-600">API OK · {data?.length} zonas</span>;
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Urban Hygiene</h1>
          <HealthCheck />
        </header>
        <nav className="bg-white border-b border-slate-200 px-6 py-2">
          <Link to="/incidents" className="text-blue-600 hover:underline">
            Incidentes
          </Link>
        </nav>
        <main className="p-6">
          <Routes>
            <Route path="/" element={<Navigate to="/incidents" replace />} />
            <Route path="/incidents" element={<IncidentsPage />} />
            <Route path="/incidents/new" element={<IncidentForm />} />
            <Route path="/incidents/:id" element={<IncidentDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;