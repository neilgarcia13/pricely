import Navbar from './components/Navbar';
import RecipeNameInput from './components/RecipeNameInput';
import IngredientsTable from './components/IngredientsTable';
import MainLayout from './layouts/MainLayout';
import Sidebar from './components/Sidebar';
import IngredientsPage from './components/pages/IngredientsPage';
import { Button } from './components/ui/button';

const App = () => {

  return (

    <div>

      <Navbar />

      <main className='flex gap-5'>
        <Sidebar />
        <IngredientsPage />
      </main>
           
    </div>
  )

}

export default App;