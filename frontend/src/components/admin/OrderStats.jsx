import { useOrders } from "../../context/OrderContext";
import { formatCurrency } from "../../utils/format";

const StatCard = ({ label, value, sublabel }) => (
  <div className="p-5 rounded-3xl bg-[#FFF9F7] shadow-sm border border-[#EAD9D5]/60">
    <p className="text-3xl sm:text-4xl font-bold text-[#9C7696]">{value}</p>
    <p className="mt-1.5 text-sm font-medium text-slate-700">{label}</p>
    {sublabel && <p className="mt-0.5 text-xs text-slate-500">{sublabel}</p>}
  </div>
);

const OrderStats = () => {
  const { stats, statsLoading, error } = useOrders();

  if (statsLoading) {
    return <p className="text-center py-10 text-slate-600">Cargando estadísticas...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 py-10">{error}</p>;
  }

  const revenue = stats.revenue || {};

  return (
    <section className="max-w-5xl mx-auto px-4 py-4 text-center">
      <h2 className="text-3xl font-semibold mb-5 text-[#9C7696]">
        Resumen Operativo
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <StatCard
          label="Ventas Hoy"
          value={formatCurrency(revenue.today || 0)}
          sublabel={`Ticket prom: ${formatCurrency(revenue.averageTicket || 0)}`}
        />
        <StatCard
          label="Pendientes"
          value={stats.pending ?? 0}
          sublabel={`En preparación: ${stats.preparing ?? 0}`}
        />
        <StatCard
          label="Completados"
          value={stats.completed ?? 0}
          sublabel={`En camino: ${stats.delivering ?? 0}`}
        />
        <StatCard
          label="Reservas Hoy"
          value={stats.todayReservations ?? 0}
          sublabel="Activas para hoy"
        />
      </div>
    </section>
  );
};

export default OrderStats;
