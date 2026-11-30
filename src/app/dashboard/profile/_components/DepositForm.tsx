"use client";

import { FormEvent, useState } from "react";
import "@/css/components.css";
import "../css/DepositForm.css";
import { API_URL } from "../../../../../constants";

export default function DepositForm({
  onDeposit,
}: {
  onDeposit: (money: string) => void;
}) {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function deposit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const amount = Number(new FormData(form).get("amount"));
    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/transactions/deposit`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(Array.isArray(result.message) ? result.message.join(", ") : result.message || "No se pudo ingresar el dinero.");
        setSubmitting(false);
        return;
      }
      setError("");
      setNotice("Dinero ingresado correctamente.");
      onDeposit(result.money);
      form.reset();
    } catch {
      setError("No se pudo conectar con el servidor.");
    }

    setSubmitting(false);
  }

  return (
    <section className="dashboard-section profile-deposit-section">
      <h2>Ingresar dinero</h2>
      {error && <p className="feedback-message feedback-error" role="alert">{error}</p>}
      {notice && <p className="feedback-message feedback-success" role="status">{notice}</p>}
      <form className="dashboard-form profile-deposit-form" onSubmit={deposit}>
        <label>
          Monto
          <input className="input" name="amount" type="number" min="0.01" step="0.01" required />
        </label>
        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Procesando..." : "Ingresar dinero"}
        </button>
      </form>
    </section>
  );
}
