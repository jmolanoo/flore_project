import { createContext, useContext, useState, useEffect } from "react";
import { 
  getOrdersRequest, 
  updateOrderStatusRequest,
  getOrderStatisticsRequest,
  createOrderRequest
} from "../api/orders";

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    pending: 0,
    preparing: 0,
    completed: 0
  });

  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);

  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState(null);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await getOrdersRequest();
      setOrders(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Error al obtener órdenes");
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      setStatsLoading(true);
      const res = await getOrderStatisticsRequest();
      setStats(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Error al obtener estadísticas");
    } finally {
      setStatsLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      setUpdating(true);
      const res = await updateOrderStatusRequest(id, status);

      setOrders(prev =>
        prev.map(order => (order._id === id ? res.data : order))
      );

      loadStats();

    } catch (err) {
      setError(err.response?.data?.error || "Error al actualizar estado");
    } finally {
      setUpdating(false);
    }
  };

  const createOrder = async (orderData) => {
    try {
      const res = await createOrderRequest(orderData);
      
      setOrders(prev => [res.data.order, ...prev]);

      loadStats();

      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error || "Error al crear la orden"
      };
    }
  };

  useEffect(() => {
    loadOrders();
    loadStats();
  }, []);

  return (
    <OrderContext.Provider
      value={{
        orders,
        stats,
        loading,
        statsLoading,
        error,
        updating,
        loadOrders,
        loadStats,
        updateStatus,
        createOrder
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
