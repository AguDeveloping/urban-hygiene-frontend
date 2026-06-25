import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <header className="bg-white border-b border-slate-200 px-6 py-4">
          <h1 className="text-xl font-semibold">Urban Hygiene</h1>
        </header>
        <main className="p-6">
          <Routes>
            <Route path="/" element={<Navigate to="/incidents" replace />} />
            <Route path="/incidents" element={<div>Incidentes (próximamente)</div>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;