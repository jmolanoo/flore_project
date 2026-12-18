import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { extractApiError } from "../api/client";
import {
  createTableRequest,
  deleteTableRequest,
  getTablesRequest,
  updateTableRequest,
} from "../api/tables.api";

const TableContext = createContext(null);

export const useTables = () => {
  const context = useContext(TableContext);
  if (!context) throw new Error("useTables must be used within a TableProvider");
  return context;
};

export const TableProvider = ({ children }) => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadTables = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getTablesRequest();
      setTables(res.data);
    } catch (err) {
      setError(extractApiError(err, "Error al cargar mesas"));
    } finally {
      setLoading(false);
    }
  }, []);

  const createTable = useCallback(async (payload) => {
    try {
      setActionLoading(true);
      const res = await createTableRequest(payload);
      setTables((prev) => [...prev, res.data].sort((a, b) => a.number - b.number));
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error creando mesa") };
    } finally {
      setActionLoading(false);
    }
  }, []);

  const updateTable = useCallback(async (id, payload) => {
    try {
      setActionLoading(true);
      const res = await updateTableRequest(id, payload);
      setTables((prev) =>
        prev
          .map((table) => (table._id === id ? res.data : table))
          .sort((a, b) => a.number - b.number)
      );
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error actualizando mesa") };
    } finally {
      setActionLoading(false);
    }
  }, []);

  const deleteTable = useCallback(async (id) => {
    try {
      setActionLoading(true);
      await deleteTableRequest(id);
      setTables((prev) => prev.filter((table) => table._id !== id));
      return { success: true };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error eliminando mesa") };
    } finally {
      setActionLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTables();
  }, [loadTables]);

  const value = useMemo(
    () => ({
      tables,
      loading,
      error,
      actionLoading,
      loadTables,
      createTable,
      updateTable,
      deleteTable,
    }),
    [tables, loading, error, actionLoading, loadTables, createTable, updateTable, deleteTable]
  );

  return <TableContext.Provider value={value}>{children}</TableContext.Provider>;
};
