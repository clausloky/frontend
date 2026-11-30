"use client";

import { FormEvent } from "react";
import "@/css/components.css";
import "../css/CreateRouteForm.css";

export default function CreateRouteForm({
  onSubmit,
}: {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section className="dashboard-section routes-create-section">
      <h2>Crear ruta</h2>
      <form className="dashboard-form create-route-form" onSubmit={onSubmit}>
        <label>
          Nombre de la ruta
          <input
            className="input"
            name="zone"
            type="text"
            minLength={3}
            maxLength={120}
            required
          />
        </label>
        <button className="btn" type="submit">Crear ruta</button>
      </form>
    </section>
  );
}
