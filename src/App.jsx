import { useState } from 'react';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import IngredientsPage from './components/pages/IngredientsPage';
import OtherSuppliesPage from './components/pages/OtherSuppliesPage';
import PricingIngredientsPage from './components/pages/PricingIngredientsPage';

import { ToastContainer } from 'react-toastify';

import RecipeNameInput from './components/RecipeNameInput';
import IngredientsTable from './components/IngredientsTable';
import MainLayout from './layouts/MainLayout';

const App = () => {

  const [ingredients, setIngredients] = useState([]);
  const [ingredientName, setIngredientName] = useState('');
  const [unitValue, setUnitValue] = useState('');
  const [unitCost, setUnitCost] = useState(0);

  return (
    <div>

      <Navbar />

      <main className='flex'>
        <Sidebar />
        <IngredientsPage 
          ingredients={ingredients} setIngredients={setIngredients}
          ingredientName={ingredientName} setIngredientName={setIngredientName} 
          unitValue={unitValue} setUnitValue={setUnitValue}
          unitCost={unitCost} setUnitCost={setUnitCost}
        />        
      </main>
      
      <div className='flex'>
          <OtherSuppliesPage />
      </div>

      <div className='flex'>
          <PricingIngredientsPage 
            ingredients={ingredients} setIngredients={setIngredients}
            ingredientName={ingredientName} setIngredientName={setIngredientName}
            unitValue={unitValue} setUnitValue={setUnitValue}
            unitCost={unitCost} setUnitCost={setUnitCost}
          />
      </div>

      <ToastContainer />
      
    </div>
  )

}

export default App;