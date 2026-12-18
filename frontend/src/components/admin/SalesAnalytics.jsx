import { useOrders } from "../../context/OrderContext";
import { formatCurrency } from "../../utils/format";

export default function SalesAnalytics() {
  const { stats, statsLoading } = useOrders();

  if (statsLoading) return null;

  const dailyTrend = stats.dailyTrend || [];
  const topDishes = stats.topDishes || [];
  const maxRevenue = Math.max(1, ...dailyTrend.map((day) => day.revenue || 0));

  return (
    <section className="max-w-5xl mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#9C7696]/10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#9C7696]">
            Ingresos últimos 7 días
          </h3>
          <span className="text-xs font-medium text-slate-500">
            Total: {formatCurrency(stats.revenue?.last7Days || 0)}
          </span>
        </div>

        <div className="h-44 flex items-end gap-2 pt-4">
          {dailyTrend.map((day) => {
            const heightPct = Math.round(((day.revenue || 0) / maxRevenue) * 100);
            const shortDate = day.date.slice(5);

            return (
              <div
                key={day.date}
                className="flex-1 flex flex-col items-center justify-end h-full gap-1.5"
                title={`${day.date}: ${day.orders} órdenes — ${formatCurrency(day.revenue)}`}
              >
                <span className="text-[10px] text-slate-500">
                  {day.orders > 0 ? day.orders : ""}
                </span>
                <div className="w-full flex-1 flex items-end">
                  <div
                    className="w-full rounded-t-lg bg-[#9C7696] transition-all duration-500 min-h-[4px]"
                    style={{ height: `${Math.max(4, heightPct)}%` }}
                  />
                </div>
                <span className="text-[11px] text-slate-600 font-medium">{shortDate}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#9C7696]/10">
        <h3 className="text-lg font-semibold text-[#9C7696] mb-4">
          Top 5 Platos Más Vendidos
        </h3>

        {topDishes.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">
            Aún no hay suficientes pedidos para generar el ranking.
          </p>
        ) : (
          <ul className="space-y-3">
            {topDishes.map((dish, index) => (
              <li
                key={dish.dishId}
                className="flex items-center justify-between rounded-xl bg-[#FFF9F7] px-4 py-2.5 text-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-[#9C7696] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <span className="font-medium text-slate-700 truncate">{dish.title}</span>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <span className="font-semibold text-[#9C7696]">{dish.quantity} uds</span>
                  <span className="block text-[11px] text-slate-500">
                    {formatCurrency(dish.revenue)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
