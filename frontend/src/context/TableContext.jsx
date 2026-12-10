import { createContext, useContext, useEffect, useState } from "react";
import {
  getTablesRequest,
  createTableRequest,
  updateTableRequest,
  deleteTableRequest
} from "../api/table";

const TableContext = createContext();
export const useTables = () => useContext(TableContext);

export function TableProvider({ children }) {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadTables = async () => {
    try {
      setLoading(true);
      const res = await getTablesRequest();
      setTables(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error al cargar mesas");
    } finally {
      setLoading(false);
    }
  };

  const createTable = async (payload) => {
    try {
      setActionLoading(true);
      const res = await createTableRequest(payload);
      setTables(prev => [res.data, ...prev].sort((a,b)=>a.number - b.number));
      return { success: true, data: res.data };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.response?.data?.message || err.message };
    } finally {
      setActionLoading(false);
    }
  };

  const updateTable = async (id, payload) => {
    try {
      setActionLoading(true);
      const res = await updateTableRequest(id, payload);
      setTables(prev => prev.map(t => (t._id === id ? res.data : t)).sort((a,b)=>a.number - b.number));
      return { success: true, data: res.data };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.response?.data?.message || err.message };
    } finally {
      setActionLoading(false);
    }
  };

  const deleteTable = async (id) => {
    try {
      setActionLoading(true);
      await deleteTableRequest(id);
      setTables(prev => prev.filter(t => t._id !== id));
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.response?.data?.message || err.message };
    } finally {
      setActionLoading(false);
    }
  };

  useEffect(() => {
    loadTables();
  }, []);

  return (
    <TableContext.Provider value={{
      tables,
      loading,
      error,
      actionLoading,
      loadTables,
      createTable,
      updateTable,
      deleteTable
    }}>
      {children}
    </TableContext.Provider>
  );
}
