"use client";

import "../css/sidebarMenu.css";

import { useState } from "react";
import cloudBackground from "../assets/cloud-background.jpg";
import Link from "next/link";

export default function SidebarMenu() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className={isOpen ? "sidebar active" : "sidebar"} onClick={() => setIsOpen(!isOpen)}>
                <div className="content">{isOpen ? "✕" : "☰"}</div>
            </div>

            <aside className={`sidebar-menu ${isOpen ? "open" : ""}`}>

                <div className="sidebar-menu-content">
                    <h2>Dashboard</h2>

                    <nav>
                        <Link href="/dashboard">
                            {/* <img src={cloudBackground.src} style={{ width: "30px", aspectRatio: "1/1" }} alt="" /> */}
                            Inicio
                        </Link>

                        <Link href="/dashboard/routes">
                            Rutas
                        </Link>

                        <Link href="/dashboard/tickets">
                            Boletos
                        </Link>

                        <Link href="/dashboard/profile">
                            Perfil
                        </Link>
                    </nav>
                </div>

            </aside>
        </>
    );
}
