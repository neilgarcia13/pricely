import Navbar from "@/components/Navbar"
import IngredientsPage from "@/components/pages/IngredientsPage"
import Sidebar from "@/components/Sidebar"
import { Button } from "@/components/ui/button"

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      <Sidebar />
      <Button />

    </div>
  )
}

export default MainLayout