import "@/css/components.css";
import "./css/dashboard.css";
import SidebarMenu from "./_components/SidebarMenu";
import { AuthProvider } from "../auth/AuthProvider";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <div className="main-container">

        <SidebarMenu />

        {children}

      </div>
    </AuthProvider>
  );
}
