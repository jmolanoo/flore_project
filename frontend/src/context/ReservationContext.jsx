import { createContext, useContext, useEffect, useState } from "react";
import {
  getReservationsRequest,
  updateReservationStatusRequest,
  deleteReservationRequest,
  createReservationRequest
} from "../api/reservation";

const ReservationContext = createContext();
export const useReservations = () => useContext(ReservationContext);

export function ReservationProvider({ children }) {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadReservations = async () => {
    try {
      setLoading(true);
      const res = await getReservationsRequest();
      setReservations(res.data);
    } catch (err) {
      console.error(err);
      setError("Error al cargar reservas");
    } finally {
      setLoading(false);
    }
  };

  const updateReservationStatus = async (id, estado) => {
    try {
      setActionLoading(true);
      const res = await updateReservationStatusRequest(id, { estado });


      setReservations(prev =>
        prev.map(r => (r._id === id ? res.data : r))
      );

      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.response?.data?.message };
    } finally {
      setActionLoading(false);
    }
  };

  const cancelReservation = async (id) => {
    try {
      setActionLoading(true);
      await deleteReservationRequest(id);
      setReservations(prev => prev.filter(r => r._id !== id));
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.response?.data?.message };
    } finally {
      setActionLoading(false);
    }
  };

  const createReservation = async (reservationData) => {
    try {
      setActionLoading(true);
      const res = await createReservationRequest(reservationData);
      setReservations(prev => [...prev, res.data]);
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.response?.data?.message };
    } finally {
      setActionLoading(false);
    }
  };

  useEffect(() => {
    loadReservations();
  }, []);

  return (
    <ReservationContext.Provider value={{
      reservations,
      loading,
      actionLoading,
      updateReservationStatus,
      cancelReservation,
      loadReservations,
      createReservation
    }}>
      {children}
    </ReservationContext.Provider>
  );
}
