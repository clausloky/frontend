"use client";

import { FormEvent } from "react";
import Link from "next/link";
import "@/css/components.css";
import "../css/CreateTicketsForm.css";

type Route = {
  id: number;
  zone: string;
};

export default function CreateTicketsForm({
  routes,
  onSubmit,
}: {
  routes: Route[];
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section className="dashboard-section tickets-create-section">
      <h2>Crear boletos</h2>
      {routes.length === 0 ? (
        <p>
          Primero agrega una ruta desde <Link href="/dashboard/routes">Rutas</Link>.
        </p>
      ) : (
        <form className="dashboard-form create-tickets-form" onSubmit={onSubmit}>
          <label>
            Ruta
            <select className="input" name="zoneId" required defaultValue="">
              <option value="" disabled>Selecciona una ruta</option>
              {routes.map((route) => (
                <option key={route.id} value={route.id}>{route.zone}</option>
              ))}
            </select>
          </label>
          <label>
            Cantidad
            <input className="input" name="quantity" type="number" min="1" max="1000" required />
          </label>
          <label>
            Precio por boleto
            <input className="input" name="price" type="number" min="0.01" max="10000000" step="0.01" required />
          </label>
          <button className="btn" type="submit">Crear boletos</button>
        </form>
      )}
    </section>
  );
}
