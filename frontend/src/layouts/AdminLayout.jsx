import { Outlet, useNavigate } from "react-router-dom";
import { OrderProvider } from "../context/OrderContext";
import { ReservationProvider } from "../context/ReservationContext";
import { TableProvider } from "../context/TableContext";
import { UserProvider } from "../context/UserContext";
import { DishProvider } from "../context/DishContext";
import { SettingsProvider } from "../context/SettingsContext";
import { useAuth } from "../context/AuthContext";
import SidebarFlore from "../components/admin/SidebarFlore";
import { ADMIN_NAV_LINKS } from "../constants/adminNav";
import useAdminEvents from "../hooks/admin/useAdminEvents";
import { NavLink } from "react-router-dom";

function AdminShellContent() {
  useAdminEvents();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-white to-[#F8F5F2] text-slate-800">
      <div className="mx-auto max-w-[1400px] p-4 sm:p-6">
        {/* Compact mobile navigation */}
        <div className="lg:hidden mb-4 rounded-2xl bg-[#9C7696] p-3 text-white shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold">Floré Admin</span>
            <button
              type="button"
              onClick={handleLogout}
              className="cursor-pointer rounded-lg bg-white/20 px-3 py-1 text-xs font-medium hover:bg-white/30"
            >
              Cerrar sesión
            </button>
          </div>
          <nav className="flex flex-wrap gap-2">
            {ADMIN_NAV_LINKS.map(({ to, label, exact }) => (
              <NavLink
                key={to}
                to={to}
                end={Boolean(exact)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-1.5 text-xs transition ${
                    isActive ? "bg-white text-slate-900 font-semibold" : "text-white/90 hover:bg-white/10"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex gap-6">
          <aside className="sticky top-4 hidden shrink-0 lg:flex flex-col justify-between w-64">
            <div>
              <SidebarFlore />
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer mt-6 w-full py-3 rounded-xl bg-[#9C7696] text-white font-semibold shadow-md hover:bg-[#865d7f] transition"
              >
                Cerrar sesión
              </button>
            </div>
          </aside>

          <main className="flex-1 min-w-0">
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

export default function AdminLayout() {
  return (
    <OrderProvider>
      <ReservationProvider>
        <TableProvider>
          <UserProvider>
            <DishProvider>
              <SettingsProvider>
                <AdminShellContent />
              </SettingsProvider>
            </DishProvider>
          </UserProvider>
        </TableProvider>
      </ReservationProvider>
    </OrderProvider>
  );
}
