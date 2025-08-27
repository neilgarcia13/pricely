import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import HomePage from "../components/pages/HomePage";
import { Outlet } from "react-router-dom";


const MainLayout = () => {
  return (
    <div className="bg-sidebar">
      
      <Navbar />

      <Outlet />

      <Footer />
      
    </div>
  )
}

export default MainLayout