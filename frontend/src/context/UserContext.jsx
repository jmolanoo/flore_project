import { createContext, useContext, useEffect, useState } from "react";
import {
  getUsersRequest,
  deleteUserRequest,
  updateUserRequest,
} from "../api/users";

const UserContext = createContext();

export const useUsers = () => useContext(UserContext);

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Obtener usuarios al cargar
  const loadUsers = async () => {
    try {
      const res = await getUsersRequest();
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    try {
      await deleteUserRequest(id);
      setUsers(users.filter((u) => u._id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const updateUser = async (id, data) => {
    try {
      const res = await updateUserRequest(id, data);
      setUsers(users.map((u) => (u._id === id ? res.data : u)));
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <UserContext.Provider
      value={{
        users,
        loading,
        deleteUser,
        updateUser,
        reloadUsers: loadUsers
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
