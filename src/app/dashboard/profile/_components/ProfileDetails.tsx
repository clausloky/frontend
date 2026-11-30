import "@/css/components.css";
import "../css/ProfileDetails.css";
import { AuthSession } from "../../../auth/session";

export default function ProfileDetails({ session }: { session: AuthSession }) {
  return (
    <section className="dashboard-section profile-card">
      <h1 className="title">Perfil</h1>
      <p><strong>Nombre:</strong> {session.name}</p>
      <p><strong>Correo:</strong> {session.email}</p>
      <p>
        <strong>Saldo conocido:</strong>{" "}
        {session.money === undefined ? "Aún no consultado" : `$${Number(session.money).toFixed(2)}`}
      </p>
    </section>
  );
}
