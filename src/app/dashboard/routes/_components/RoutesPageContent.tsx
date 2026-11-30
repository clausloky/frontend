"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import "../css/RoutesPageContent.css";
import { API_URL } from "../../../../../constants";
import RoutesList, { Route } from "./RoutesList";
import CreateRouteForm from "./CreateRouteForm";

export default function RoutesPageContent() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadRoutes = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/routes`, { credentials: "include" });
      const result = await response.json();
      if (!response.ok) {
        setError("No se pudieron cargar las rutas.");
        return;
      }
      setRoutes(result);
      setError("");
    } catch {
      setError("No se pudo conectar con el servidor.");
    }
  }, []);

  useEffect(() => {
    void loadRoutes();
  }, [loadRoutes]);

  async function createRoute(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(`${API_URL}/routes`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ zone: data.get("zone") }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(Array.isArray(result.message) ? result.message.join(", ") : result.message || "No se pudo crear la ruta.");
        return;
      }
      setError("");
      setNotice("Ruta creada correctamente.");
      form.reset();
      await loadRoutes();
    } catch {
      setError("No se pudo conectar con el servidor.");
    }
  }

  return (
    <main className="routes-page">
      <section className="dashboard-section">
        <h1 className="title">Rutas</h1>
        {error && <p className="feedback-message feedback-error" role="alert">{error}</p>}
        {notice && <p className="feedback-message feedback-success" role="status">{notice}</p>}
        <RoutesList routes={routes} />
      </section>
      <CreateRouteForm onSubmit={createRoute} />
    </main>
  );
}
