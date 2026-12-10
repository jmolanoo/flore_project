import React from "react";
import { NavLink } from "react-router-dom";

const cx = (...c) => c.filter(Boolean).join(" ");

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: DashboardIcon, exact: true },
  { to: "/dashboard/orders", label: "Órdenes", icon: BagIcon },
  { to: "/dashboard/reservations", label: "Reservas", icon: CalendarIcon },
  { to: "/dashboard/users", label: "Usuarios", icon: UsersIcon },
  { to: "/dashboard/tables", label: "Mesas", icon: TableIcon },
];

export default function SidebarFlore() {
  return (
    <div className="rounded-[22px] bg-[#9C7696] text-white shadow-xl shadow-[#9C7696]/20 ring-1 ring-white/20 overflow-hidden">
      {/* Logo / Marca */}
      <div className="px-6 py-6 flex items-center gap-3">
        <div className="size-10 rounded-xl bg-white/20 grid place-items-center font-semibold">Fl</div>
        <div>
          <p className="text-lg font-semibold leading-none">Floré Admin</p>
          <p className="text-xs/4 text-white/75">Panel</p>
        </div>
      </div>

      {/* Navegación */}
      <nav className="px-2 pb-4">
        {NAV.map(({ to, label, icon: Icon, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={!!exact}
            className={({ isActive }) =>
              cx(
                "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm/5 transition-all",
                isActive
                  ? "bg-white text-slate-900 shadow-sm ring-1 ring-[#9C7696]/20"
                  : "text-white/90 hover:bg-white/10"
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={cx("size-4", isActive && "text-[#9C7696]")} />
                <span className={cx(isActive && "font-semibold")}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Redes */}
      <div className="px-6 pb-6 mt-2">
        <div className="flex items-center gap-3 text-xs/5 text-white/80">
          <a href="#" className="hover:underline">Facebook</a>
          <span>•</span>
          <a href="#" className="hover:underline">Instagram</a>
          <span>•</span>
          <a href="#" className="hover:underline">Google</a>
        </div>
      </div>
    </div>
  );
}

/* Íconos inline */
function DashboardIcon(p){return(<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}><path d="M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v4h8V3h-8Z"/></svg>)}
function BagIcon(p){return(<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7a3 3 0 1 1 6 0"/></svg>)}
function CalendarIcon(p){return(<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>)}
function UsersIcon(p){return(<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}><circle cx="9" cy="7" r="4"/><path d="M17 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21a7 7 0 0 1 14 0"/><path d="M17 17a6 6 0 0 1 5 4"/></svg>)}
function TableIcon(p){return(<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>)}
