import { Outlet } from "react-router-dom";
import Navbar from "./components/store/common/Navbar";
import Footer from "./components/store/common/Footer";

const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet /> {/* Aquí se renderizan las rutas hijas */}
      <Footer />
    </>
  );
};

export default PublicLayout;
