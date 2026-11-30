"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import "../css/TicketsPageContent.css";
import { API_URL } from "../../../../../constants";
import { useAuth } from "../../../auth/AuthProvider";
import TicketList, { Ticket } from "./TicketList";
import CreateTicketsForm from "./CreateTicketsForm";

type Route = {
  id: number;
  zone: string;
};

export default function TicketsPageContent() {
  const { session, ready, updateSession } = useAuth();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busyTicketId, setBusyTicketId] = useState<number | null>(null);

  const loadData = useCallback(async () => {
    try {
      const ticketResponse = await fetch(`${API_URL}/tickets`, { credentials: "include" });
      const routeResponse = await fetch(`${API_URL}/routes`, { credentials: "include" });
      const ticketData = await ticketResponse.json();
      const routeData = await routeResponse.json();
      if (!ticketResponse.ok || !routeResponse.ok) {
        setError("No se pudieron cargar los boletos y las rutas.");
        return;
      }
      setTickets(ticketData);
      setRoutes(routeData);
      setError("");
    } catch {
      setError("No se pudo conectar con el servidor.");
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function createTickets(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(`${API_URL}/tickets`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          zoneId: Number(data.get("zoneId")),
          quantity: Number(data.get("quantity")),
          price: Number(data.get("price")),
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(Array.isArray(result.message) ? result.message.join(", ") : result.message || "No se pudieron crear los boletos.");
        return;
      }
      setError("");
      setNotice("Boletos creados correctamente.");
      form.reset();
      await loadData();
    } catch {
      setError("No se pudo conectar con el servidor.");
    }
  }

  async function purchaseTicket(ticketId: number) {
    setBusyTicketId(ticketId);
    try {
      const response = await fetch(`${API_URL}/transactions/purchase`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticketId }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(Array.isArray(result.message) ? result.message.join(", ") : result.message || "No se pudo comprar el boleto.");
        return;
      }
      if (session) {
        updateSession({ ...session, money: result.remainingMoney });
      }
      setError("");
      setNotice("Compra realizada correctamente.");
      await loadData();
    } catch {
      setError("No se pudo conectar con el servidor.");
    }
    finally {
      setBusyTicketId(null);
    }
  }

  if (!ready) return <main className="tickets-page">Cargando...</main>;

  const myTickets = tickets.filter(
    (ticket) => ticket.purchasedByUserId === session?.userId,
  );
  const availableTickets = tickets.filter((ticket) => ticket.status === "available");

  return (
    <main className="tickets-page">
      <TicketList
        title="Tus boletos"
        tickets={myTickets}
        emptyMessage="Aún no has comprado boletos."
        ticketLabel="Comprado"
      />
      {error && <p className="feedback-message feedback-error" role="alert">{error}</p>}
      {notice && <p className="feedback-message feedback-success" role="status">{notice}</p>}
      <TicketList
        title="Boletos disponibles"
        tickets={availableTickets}
        emptyMessage="No hay boletos disponibles por el momento."
        onPurchase={purchaseTicket}
        busyTicketId={busyTicketId}
      />
      <CreateTicketsForm routes={routes} onSubmit={createTickets} />
    </main>
  );
}
