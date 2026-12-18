import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { extractApiError } from "../api/client";
import {
  getOrdersRequest,
  getOrderStatisticsRequest,
  updateOrderStatusRequest,
} from "../api/orders.api";

const OrderContext = createContext(null);

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders must be used within an OrderProvider");
  return context;
};

const INITIAL_STATS = {
  pending: 0,
  accepted: 0,
  preparing: 0,
  delivering: 0,
  completed: 0,
  canceled: 0,
  counts: {
    pending: 0,
    accepted: 0,
    preparing: 0,
    delivering: 0,
    completed: 0,
    canceled: 0,
    total: 0,
  },
  revenue: {
    today: 0,
    last7Days: 0,
    totalCompleted: 0,
    averageTicket: 0,
  },
  dailyTrend: [],
  topDishes: [],
  todayReservations: 0,
};

const DEFAULT_PAGINATION = {
  total: 0,
  page: 1,
  limit: 8,
  totalPages: 1,
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
  const [filters, setFilters] = useState({ status: "all", search: "", page: 1, limit: 8 });
  const [stats, setStats] = useState(INITIAL_STATS);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState(null);

  const loadOrders = useCallback(async (customFilters) => {
    const activeFilters = customFilters || filters;
    try {
      setLoading(true);
      setError(null);
      const res = await getOrdersRequest(activeFilters);
      if (Array.isArray(res.data)) {
        setOrders(res.data);
        setPagination({
          total: res.data.length,
          page: 1,
          limit: res.data.length || 8,
          totalPages: 1,
        });
      } else {
        setOrders(res.data.items || []);
        setPagination(res.data.pagination || DEFAULT_PAGINATION);
      }
    } catch (err) {
      setError(extractApiError(err, "Error al obtener órdenes"));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const loadStats = useCallback(async () => {
    try {
      setStatsLoading(true);
      const res = await getOrderStatisticsRequest();
      setStats({ ...INITIAL_STATS, ...res.data });
    } catch (err) {
      setError(extractApiError(err, "Error al obtener estadísticas"));
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const updateFilters = useCallback((patch) => {
    setFilters((prev) => ({
      ...prev,
      ...patch,
      page: Object.hasOwn(patch, "page") ? patch.page : 1,
    }));
  }, []);

  const updateStatus = useCallback(
    async (id, status) => {
      try {
        setUpdating(true);
        const res = await updateOrderStatusRequest(id, status);
        setOrders((prev) => prev.map((order) => (order._id === id ? res.data : order)));
        await loadStats();
        return { success: true, data: res.data };
      } catch (err) {
        const message = extractApiError(err, "Error al actualizar estado");
        setError(message);
        return { success: false, error: message };
      } finally {
        setUpdating(false);
      }
    },
    [loadStats]
  );

  useEffect(() => {
    loadOrders(filters);
  }, [filters, loadOrders]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const value = useMemo(
    () => ({
      orders,
      pagination,
      filters,
      updateFilters,
      stats,
      loading,
      statsLoading,
      error,
      updating,
      loadOrders,
      loadStats,
      updateStatus,
    }),
    [
      orders,
      pagination,
      filters,
      updateFilters,
      stats,
      loading,
      statsLoading,
      error,
      updating,
      loadOrders,
      loadStats,
      updateStatus,
    ]
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};
