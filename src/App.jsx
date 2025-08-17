import { useState } from 'react';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import IngredientsPage from './components/pages/IngredientsPage';
import OtherSuppliesPage from './components/pages/OtherSuppliesPage';
import PricingPage from './components/pages/PricingPage';

import { ToastContainer } from 'react-toastify';

import RecipeNameInput from './components/RecipeNameInput';
import IngredientsTable from './components/IngredientsTable';
import MainLayout from './layouts/MainLayout';

const App = () => {

  const [ingredients, setIngredients] = useState([]);
  const [ingredientName, setIngredientName] = useState('');
  const [ingredientUnitValue, setIngredientUnitValue] = useState('');
  const [ingredientUnitCost, setIngredientUnitCost] = useState(0);

  return (
    <div>

      <Navbar />

      <main className='flex'>
        <Sidebar />
        <IngredientsPage 
          ingredients={ingredients} setIngredients={setIngredients}
          ingredientName={ingredientName} setIngredientName={setIngredientName} 
          ingredientUnitValue={ingredientUnitValue} setIngredientUnitValue={setIngredientUnitValue}
          ingredientUnitCost={ingredientUnitCost} setIngredientUnitCost={setIngredientUnitCost}
        />        
      </main>
      
      <div className='flex'>
          <OtherSuppliesPage
            
          />
      </div>

      <div className='flex'>
          <PricingPage ingredients={ingredients} />
      </div>

      <ToastContainer />
      
    </div>
  )

}

export default App;