import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";


const MainLayout = () => {
  return (
    <div className="bg-sidebar">
      <Navbar />
      <Outlet />
      <Footer />

      <ToastContainer />      
    </div>
  )
}

export default MainLayout