"use client";

import Link from "next/link";
import "../css/ProfilePageContent.css";
import { useAuth } from "../../../auth/AuthProvider";
import ProfileDetails from "./ProfileDetails";
import ProfileImage from "./ProfileImage";
import DepositForm from "./DepositForm";

export default function ProfilePageContent() {
  const { session, ready, updateSession } = useAuth();

  if (!ready) return <main className="profile-page">Cargando...</main>;
  if (!session) {
    return (
      <main className="profile-page">
        <p role="alert">
          Inicia sesión para ver tu perfil. <Link href="/login">Iniciar sesión</Link>
        </p>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <ProfileDetails session={session} />
      <ProfileImage />
      <DepositForm
        onDeposit={(money) => updateSession({ ...session, money })}
      />
    </main>
  );
}
