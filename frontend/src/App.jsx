import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { CartUIProvider } from "./context/CartUIContext";
import "./assets/styles/App.css";
import "./assets/styles/EmblaCarousel.css";

import ScrollToTop from "./components/common/ScrollToTop";
import PublicLayout from "./layouts/PublicLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

import Home from "./pages/store/Home";
import Us from "./pages/store/Us";
import Menu from "./pages/store/Menu";
import Reservation from "./pages/store/Reservation";
import Delivery from "./pages/store/Delivery";

const AccountPage = lazy(() => import("./pages/store/AccountPage"));
const AdminLayout = lazy(() => import("./layouts/AdminLayout"));
const DashboardPage = lazy(() => import("./pages/admin/DashboardPage"));
const OrdersPage = lazy(() => import("./pages/admin/OrdersPage"));
const ReservationsPage = lazy(() => import("./pages/admin/ReservationsPage"));
const UsersPage = lazy(() => import("./pages/admin/UsersPage"));
const TablesPage = lazy(() => import("./pages/admin/TablesPage"));
const MenuManagementPage = lazy(() => import("./pages/admin/MenuManagementPage"));
const WhatsAppSettingsPage = lazy(() => import("./pages/admin/WhatsAppSettingsPage"));

function PageFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center text-[#9C7696]">
      <span className="loading loading-spinner loading-lg" />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <CartUIProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/us" element={<Us />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/reservation" element={<Reservation />} />
                  <Route path="/delivery" element={<Delivery />} />
                  <Route element={<ProtectedRoute allowedRoles={["client", "employee"]} />}>
                    <Route path="/account" element={<AccountPage />} />
                  </Route>
                </Route>

                <Route element={<ProtectedRoute allowedRoles={["employee"]} />}>
                  <Route path="/dashboard" element={<AdminLayout />}>
                    <Route index element={<DashboardPage />} />
                    <Route path="orders" element={<OrdersPage />} />
                    <Route path="reservations" element={<ReservationsPage />} />
                    <Route path="menu" element={<MenuManagementPage />} />
                    <Route path="users" element={<UsersPage />} />
                    <Route path="tables" element={<TablesPage />} />
                    <Route path="whatsapp" element={<WhatsAppSettingsPage />} />
                  </Route>
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </CartUIProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
