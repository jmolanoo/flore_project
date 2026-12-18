import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { extractApiError } from "../api/client";
import { deleteUserRequest, getUsersRequest, updateUserRequest } from "../api/users.api";

const UserContext = createContext(null);

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUsers must be used within a UserProvider");
  return context;
};

const DEFAULT_PAGINATION = { total: 0, page: 1, limit: 8, totalPages: 1 };

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
  const [filters, setFilters] = useState({ role: "all", search: "", page: 1, limit: 8 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUsers = useCallback(async (customFilters) => {
    const activeFilters = customFilters || filters;
    try {
      setLoading(true);
      setError(null);
      const res = await getUsersRequest(activeFilters);
      if (Array.isArray(res.data)) {
        setUsers(res.data);
        setPagination({
          total: res.data.length,
          page: 1,
          limit: res.data.length || 8,
          totalPages: 1,
        });
      } else {
        setUsers(res.data.items || []);
        setPagination(res.data.pagination || DEFAULT_PAGINATION);
      }
    } catch (err) {
      setError(extractApiError(err, "Error al cargar usuarios"));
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

  const deleteUser = useCallback(async (id) => {
    try {
      await deleteUserRequest(id);
      setUsers((prev) => prev.filter((u) => u._id !== id));
      return { success: true };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error eliminando usuario") };
    }
  }, []);

  const updateUser = useCallback(async (id, data) => {
    try {
      const res = await updateUserRequest(id, data);
      setUsers((prev) => prev.map((u) => (u._id === id ? res.data : u)));
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, error: extractApiError(err, "Error actualizando usuario") };
    }
  }, []);

  useEffect(() => {
    loadUsers(filters);
  }, [filters, loadUsers]);

  const value = useMemo(
    () => ({
      users,
      pagination,
      filters,
      updateFilters,
      loading,
      error,
      deleteUser,
      updateUser,
      reloadUsers: loadUsers,
    }),
    [users, pagination, filters, updateFilters, loading, error, deleteUser, updateUser, loadUsers]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
