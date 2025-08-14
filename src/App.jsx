import Navbar from './components/Navbar';
import RecipeNameInput from './components/RecipeNameInput';
import IngredientsTable from './components/IngredientsTable';
import MainLayout from './layouts/MainLayout';
import Sidebar from './components/Sidebar';
import IngredientsPage from './components/pages/IngredientsPage';

import { ToastContainer } from 'react-toastify';

const App = () => {

  return (
    <div>

      <Navbar />

      <main className='flex'>
        <Sidebar />
        <IngredientsPage />
      </main>
      
      <ToastContainer />
    </div>
  )

}

export default App;