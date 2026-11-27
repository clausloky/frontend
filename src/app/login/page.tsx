"use client";

import "@/css/login.css";
import "@/css/components.css";

import { useRouter } from "next/navigation";
import { API_URL } from "../../../constants";

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const data = {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    }

    console.log("Iniciando sesión...");

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        headers: {"Content-Type": "application/json"},
        method: "POST",
        credentials: 'include',
        body: JSON.stringify(data),
      })
      
      const resData = await res.json();

      if (res.status === 201) {
        router.push("/dashboard");
      }

      else throw resData;
    } catch (e) {
      // Mostrar error al usuario

    }
  };

  return (
    <div className="container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1 className="main-title">Inicio de sesión</h1>

        <input
          className="input"
          type="text"
          name="email"
          placeholder="Email de la cuenta"
          required
        />

        <input
          className="input"
          name="password"
          type="password"
          placeholder="Contraseña"
          required
        />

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
            Iniciar sesión
          </button>

          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {router.push("/createAccount");}}
          >
            Crear cuenta
          </button>
        </div>
      </form>
    </div>
  );
}
