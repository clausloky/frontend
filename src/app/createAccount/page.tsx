"use client";

import { API_URL } from "../../../constants";
import "@/css/login.css";
import "@/css/components.css";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthSession, saveSession } from "../auth/session";

export default function CreatePage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const data = {
      name: formData.get("accountName") as string,
      email: formData.get("accountEmail") as string,
      password: formData.get("accountPassword") as string,
    }

    try {
      setError("");
      const response = await fetch(`${API_URL}/auth/register/user`, {
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          method: "POST",
          body: JSON.stringify(data)
      });

      console.log("Creando cuenta...");

      const resData = await response.json();

      console.log(resData);

      if (response.ok) {
        const session: AuthSession = {
          userId: resData.userId,
          name: resData.name,
          email: resData.email,
          role: resData.role,
        };
        saveSession(session);
        router.push("/dashboard");
      }
      else {
        setError(
          Array.isArray(resData.message)
            ? resData.message.join(", ")
            : resData.message || "No se pudo crear la cuenta.",
        );
      }
    } catch {
      setError("No se pudo conectar con el servidor.");
    }
  };

  return (
    <div className="container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1 className="main-title">Crear cuenta</h1>

        <input
          className="input"
          type="text"
          name="accountName"
          placeholder="Nombre de la cuenta"
          required
        />

        <input
          className="input"
          type="email"
          name="accountEmail"
          placeholder="Correo de la cuenta"
          required
        />

        <input
          className="input"
          type="password"
          name="accountPassword"
          placeholder="Contraseña"
          required
        />

        {error && <p role="alert">{error}</p>}

        <div
          className="btn-group"
          style={{
            marginTop: "auto",
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            width: "100%",
          }}
        >
          <button type="submit" className="btn">
            Crear cuenta
          </button>

          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {router.push("/login");}}
          >
            Iniciar sesión
          </button>
        </div>
      </form>
    </div>
  );
}