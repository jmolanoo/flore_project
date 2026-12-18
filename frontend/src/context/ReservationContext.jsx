import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { extractApiError } from "../api/client";
import {
  deleteReservationRequest,
  getReservationsRequest,
  updateReservationStatusRequest,
} from "../api/reservations.api";

const ReservationContext = createContext(null);

export const useReservations = () => {
  const context = useContext(ReservationContext);
  if (!context) throw new Error("useReservations must be used within a ReservationProvider");
  return context;
};

const DEFAULT_PAGINATION = { total: 0, page: 1, limit: 8, totalPages: 1 };

export const ReservationProvider = ({ children }) => {
  const [reservations, setReservations] = useState([]);
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
  const [filters, setFilters] = useState({
    estado: "all",
    search: "",
    date: "",
    page: 1,
    limit: 8,
  });
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadReservations = useCallback(async (customFilters) => {
    const activeFilters = customFilters || filters;
    try {
      setLoading(true);
      setError(null);
      const params = { ...activeFilters };
      if (!params.date) delete params.date;
      const res = await getReservationsRequest(params);
      if (Array.isArray(res.data)) {
        setReservations(res.data);
        setPagination({
          total: res.data.length,
          page: 1,
          limit: res.data.length || 8,
          totalPages: 1,
        });
      } else {
        setReservations(res.data.items || []);
        setPagination(res.data.pagination || DEFAULT_PAGINATION);
      }
    } catch (err) {
      setError(extractApiError(err, "Error al cargar reservas"));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const updateFilters = useCallback((patch) => {
    setFilters((prev) => ({
      ...prev,
      ...patch,
      page: Object.hasOwn(patch, "page") ? patch.page : 1,
    }));
  }, []);

  const updateReservationStatus = useCallback(async (id, estado) => {
    try {
      setActionLoading(true);
      const res = await updateReservationStatusRequest(id, estado);
      setReservations((prev) => prev.map((r) => (r._id === id ? res.data : r)));
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error actualizando reserva") };
    } finally {
      setActionLoading(false);
    }
  }, []);

  const cancelReservation = useCallback(async (id) => {
    try {
      setActionLoading(true);
      await deleteReservationRequest(id);
      setReservations((prev) => prev.filter((r) => r._id !== id));
      return { success: true };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error eliminando reserva") };
    } finally {
      setActionLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReservations(filters);
  }, [filters, loadReservations]);

  const value = useMemo(
    () => ({
      reservations,
      pagination,
      filters,
      updateFilters,
      loading,
      actionLoading,
      error,
      loadReservations,
      updateReservationStatus,
      cancelReservation,
    }),
    [
      reservations,
      pagination,
      filters,
      updateFilters,
      loading,
      actionLoading,
      error,
      loadReservations,
      updateReservationStatus,
      cancelReservation,
    ]
  );

  return <ReservationContext.Provider value={value}>{children}</ReservationContext.Provider>;
};
