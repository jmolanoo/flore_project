import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/cartContext';
import { CartUIProvider } from './context/cartUIContext';
import { AuthProvider } from './context/AuthContext';
import { UserProvider } from './context/UserContext.jsx';
import { OrderProvider } from './context/OrderContext.jsx';
import { TableProvider } from './context/TableContext.jsx';
import { ReservationProvider } from './context/ReservationContext.jsx';
import ProtectedRoutes from './ProtectedRoutes.jsx';
import './assets/styles/App.css';
import './assets/styles/EmblaCarousel.css';

import Home from './pages/store/Home';
import Us from './pages/store/Us';
import Menu from './pages/store/Menu';
import Reservation from './pages/store/Reservation';
import Delivery from './pages/store/Delivery';

import DashboardHome  from './pages/admin/Dashboard';
import DashboardShell from './components/admin/DashboardShell';
import OrdersPage from './components/admin/OrdersPage';
import ReservationsPage from './components/admin/ReservationsPage';
import UsersPage from './components/admin/UsersPage';
import TablesPage from './components/admin/TablesPage';

import Navbar from './components/store/common/Navbar';
import Footer from './components/store/common/Footer';
import ScrollToTop from './components/store/layout/ScrollToTop';

import ProtectedLayout from './ProtectedLayout.jsx';
import PublicLayout from './PublicLayout.jsx';

function App() {
  return (
    <AuthProvider>
      <UserProvider>
        <OrderProvider>
          <TableProvider>
            <ReservationProvider>
              <CartProvider>
                <CartUIProvider>
                  <BrowserRouter>
                    <Routes>
                      {/* Rutas públicas con Navbar + Footer */}
                      <Route element={<PublicLayout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/us" element={<Us />} />
                        <Route path="/menu" element={<Menu />} />
                        <Route path="/reservation" element={<Reservation />} />
                        <Route path="/delivery" element={<Delivery />} />
                      </Route>

                      {/* Rutas protegidas SIN Navbar ni Footer */}
                      <Route element={<ProtectedRoutes allowedRoles={["employee"]} />}>
                        <Route element={<ProtectedLayout />}>
                          <Route path="/dashboard" element={<DashboardShell />}>
                            <Route index element={<DashboardHome />} />
                            <Route path="orders" element={<OrdersPage />} />
                            <Route path="reservations" element={<ReservationsPage />} />
                            <Route path="users" element={<UsersPage />} />
                            <Route path="tables" element={<TablesPage />} />
                          </Route>
                        </Route>
                      </Route>
                    </Routes>
                  </BrowserRouter>
                </CartUIProvider>
              </CartProvider>
            </ReservationProvider>
          </TableProvider>
        </OrderProvider>
      </UserProvider>
    </AuthProvider>
  );
}

export default App;