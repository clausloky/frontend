import "@/css/components.css";
import "./css/dashboard.css";
import SidebarMenu from "./_components/SidebarMenu";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="main-container">

      <SidebarMenu />

      {children}

    </div>
  );
}
