import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import SidebarFlore from "./SidebarFlore";
import { useAuth } from "../../context/AuthContext.jsx";

export default function DashboardShell() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();          // Limpia token, user, context
    navigate("/"); // Redirige
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-white to-[#F8F5F2] text-slate-800">
      <div className="mx-auto max-w-[1400px] p-4 sm:p-6">
        <div className="flex gap-6">

          {/* SIDEBAR */}
          <aside className="sticky top-4 hidden shrink-0 lg:flex flex-col justify-between w-64">
            <div>
              <SidebarFlore />
              <button
              onClick={handleLogout}
              className="cursor-pointer mt-6 w-full py-3 rounded-xl bg-[#9C7696] text-white font-semibold shadow-md hover:bg-[#865d7f] transition"
              >
                Cerrar sesión
              </button>
            </div>
          </aside>

          {/* CONTENIDO */}
          <main className="flex-1">
            <div className="rounded-[22px] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-xl ring-1 ring-slate-200 overflow-hidden">
              <div className="px-6 pb-8">
                <Outlet />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
