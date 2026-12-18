import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { extractApiError } from "../api/client";
import {
  createDishRequest,
  deleteDishRequest,
  getDishesRequest,
  updateDishAvailabilityRequest,
  updateDishRequest,
} from "../api/dishes.api";
import { invalidateMenuCache } from "../hooks/store/useMenuData";

const DishContext = createContext(null);

export const useDishes = () => {
  const context = useContext(DishContext);
  if (!context) throw new Error("useDishes must be used within a DishProvider");
  return context;
};

export function DishProvider({ children }) {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadDishes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getDishesRequest({ includeUnavailable: true });
      setDishes(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(extractApiError(err, "Error al cargar el menú"));
    } finally {
      setLoading(false);
    }
  }, []);

  const createDish = useCallback(async (payload) => {
    try {
      setActionLoading(true);
      const res = await createDishRequest(payload);
      setDishes((prev) => [...prev, res.data]);
      invalidateMenuCache();
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error creando plato") };
    } finally {
      setActionLoading(false);
    }
  }, []);

  const updateDish = useCallback(async (id, payload) => {
    try {
      setActionLoading(true);
      const res = await updateDishRequest(id, payload);
      setDishes((prev) => prev.map((dish) => (dish._id === id ? res.data : dish)));
      invalidateMenuCache();
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error actualizando plato") };
    } finally {
      setActionLoading(false);
    }
  }, []);

  const toggleDishAvailability = useCallback(async (id, available) => {
    try {
      setActionLoading(true);
      const res = await updateDishAvailabilityRequest(id, available);
      setDishes((prev) => prev.map((dish) => (dish._id === id ? res.data : dish)));
      invalidateMenuCache();
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error cambiando disponibilidad") };
    } finally {
      setActionLoading(false);
    }
  }, []);

  const deleteDish = useCallback(async (id) => {
    try {
      setActionLoading(true);
      await deleteDishRequest(id);
      setDishes((prev) => prev.filter((dish) => dish._id !== id));
      invalidateMenuCache();
      return { success: true };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error eliminando plato") };
    } finally {
      setActionLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDishes();
  }, [loadDishes]);

  const value = useMemo(
    () => ({
      dishes,
      loading,
      actionLoading,
      error,
      loadDishes,
      createDish,
      updateDish,
      toggleDishAvailability,
      deleteDish,
    }),
    [
      dishes,
      loading,
      actionLoading,
      error,
      loadDishes,
      createDish,
      updateDish,
      toggleDishAvailability,
      deleteDish,
    ]
  );

  return <DishContext.Provider value={value}>{children}</DishContext.Provider>;
}
