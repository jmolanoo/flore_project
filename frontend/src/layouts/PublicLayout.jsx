import { Outlet } from "react-router-dom";
import Navbar from "../components/store/layout/Navbar";
import Footer from "../components/store/layout/Footer";

const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
