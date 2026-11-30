"use client";

import "../css/TicketList.css";
import "@/css/components.css";

export type Ticket = {
  id: number;
  price: string;
  zoneId: number;
  zone: { id: number; zone: string };
  status: "available" | "sold";
  purchasedByUserId: number | null;
};

function TicketItem({
  ticket,
  label,
  action,
}: {
  ticket: Ticket;
  label?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="list-item">
      <div className="list-item-content">
        <span className="list-item-title">{ticket.zone?.zone ?? `Ruta ${ticket.zoneId}`}</span>
        <span className="list-item-subtitle">
          Boleto #{ticket.id} · ${Number(ticket.price).toFixed(2)}
        </span>
      </div>
      {action ?? <span className="list-item-status">{label ?? "Disponible"}</span>}
    </div>
  );
}

export default function TicketList({
  title,
  tickets,
  emptyMessage,
  ticketLabel,
  onPurchase,
  busyTicketId,
}: {
  title: string;
  tickets: Ticket[];
  emptyMessage: string;
  ticketLabel?: string;
  onPurchase?: (ticketId: number) => void;
  busyTicketId?: number | null;
}) {
  return (
    <section className="dashboard-section tickets-section">
      <h1 className="title">{title}</h1>
      {tickets.length === 0 ? (
        <p>{emptyMessage}</p>
      ) : (
        <div className="list list-full ticket-list">
          {tickets.map((ticket) => (
            <TicketItem
              key={ticket.id}
              ticket={ticket}
              label={ticketLabel}
              action={
                onPurchase ? (
                  <button
                    className="btn"
                    type="button"
                    disabled={busyTicketId === ticket.id}
                    onClick={() => onPurchase(ticket.id)}
                  >
                    {busyTicketId === ticket.id ? "Procesando..." : "Comprar"}
                  </button>
                ) : undefined
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}
