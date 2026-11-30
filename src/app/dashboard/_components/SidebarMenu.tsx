"use client";

import "../css/sidebarMenu.css";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "../../auth/AuthProvider";
import { usePathname } from "next/navigation";

export default function SidebarMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const { session } = useAuth();

    const pathname = usePathname();

    return (
        <>
            <div className={isOpen ? "sidebar active" : "sidebar"} onClick={() => setIsOpen(!isOpen)}>
                <div className="content">{isOpen ? "✕" : "☰"}</div>
            </div>

            <aside className={`sidebar-menu ${isOpen ? "open" : ""}`}>

                <div className="sidebar-menu-content">
                    <h2>Dashboard</h2>

                    <h2>{session && (
                        <span className="sidebar-account">
                            {session.name}
                        </span>
                    )}</h2>

                    <nav>
                        <Link href="/dashboard" className={pathname === "/dashboard" ? "active" : ""}>
                            {/* <img src={cloudBackground.src} style={{ width: "30px", aspectRatio: "1/1" }} alt="" /> */}
                            Inicio
                        </Link>

                        <Link href="/dashboard/routes" className={pathname === "/dashboard/routes" ? "active" : ""}>Rutas</Link>

                        <Link href="/dashboard/tickets" className={pathname === "/dashboard/tickets" ? "active" : ""}>
                            Boletos
                        </Link>

                        <Link href="/dashboard/profile" className={pathname === "/dashboard/profile" ? "active" : ""}>Perfil</Link>
                        
                    </nav>
                </div>

            </aside>
        </>
    );
}

