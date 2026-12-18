import { Link, NavLink } from "react-router-dom";
import { ADMIN_NAV_LINKS } from "../../constants/adminNav";

const cx = (...classes) => classes.filter(Boolean).join(" ");

function DashboardIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v4h8V3h-8Z" />
    </svg>
  );
}

function BagIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M6 7h12l1 13H5L6 7Z" />
      <path d="M9 7a3 3 0 1 1 6 0" />
    </svg>
  );
}

function CalendarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M4 6h16M4 12h16M4 18h10" />
    </svg>
  );
}

function UsersIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <circle cx="9" cy="7" r="4" />
      <path d="M17 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21a7 7 0 0 1 14 0" />
      <path d="M17 17a6 6 0 0 1 5 4" />
    </svg>
  );
}

function TableIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  );
}

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

const ICONS = {
  dashboard: DashboardIcon,
  orders: BagIcon,
  reservations: CalendarIcon,
  menu: MenuIcon,
  users: UsersIcon,
  tables: TableIcon,
  whatsapp: WhatsAppIcon,
};

export default function SidebarFlore() {
  return (
    <div className="rounded-[22px] bg-[#9C7696] text-white shadow-xl shadow-[#9C7696]/20 ring-1 ring-white/20 overflow-hidden">
      <div className="px-6 py-6 flex items-center gap-3">
        <div className="size-10 rounded-xl bg-white/20 grid place-items-center font-semibold">
          Fl
        </div>
        <div>
          <p className="text-lg font-semibold leading-none">Floré Admin</p>
          <p className="text-xs/4 text-white/75">Panel</p>
        </div>
      </div>

      <nav className="px-2 pb-4 space-y-1">
        {ADMIN_NAV_LINKS.map((item) => {
          const IconComponent = ICONS[item.key] || DashboardIcon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={Boolean(item.exact)}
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
                  <IconComponent className={cx("size-4", isActive && "text-[#9C7696]")} />
                  <span className={cx(isActive && "font-semibold")}>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="px-6 pb-6 pt-2 border-t border-white/15">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-white/90 hover:text-white hover:underline"
        >
          ← Ver tienda pública
        </Link>
      </div>
    </div>
  );
}
