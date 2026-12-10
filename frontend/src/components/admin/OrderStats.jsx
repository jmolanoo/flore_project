import { useOrders } from "../../context/OrderContext";

const OrderStats = () => {
  const { stats, statsLoading, error } = useOrders();

  if (statsLoading)
    return <p className="text-center py-10 text-slate-600">Cargando estadísticas...</p>;

  if (error)
    return <p className="text-center text-red-500 py-10">{error}</p>;

  return (
    <section className="max-w-5xl mx-auto px-4 py-4 text-center">
      <h2 className="text-3xl font-semibold mb-5 text-[#9C7696]">
        Resumen de Pedidos
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        <StatCard label="Pendientes" value={stats.pending} />
        <StatCard label="En preparación" value={stats.preparing} />
        <StatCard label="Completados" value={stats.completed} />
      </div>
    </section>
  );
};

const StatCard = ({ label, value }) => (
  <div className="p-6 rounded-3xl bg-[#FFF9F7] shadow-sm">
    <p className="text-5xl font-bold text-[#9C7696]">{value}</p>
    <p className="mt-2 text-slate-600">{label}</p>
  </div>
);

export default OrderStats;

