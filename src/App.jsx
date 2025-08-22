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

  //Ingredients States
  const [ingredients, setIngredients] = useState([]);
  const [ingredientId, setIngredientId] = useState(null);
  const [ingredientName, setIngredientName] = useState('');
  const [ingredientUnitValue, setIngredientUnitValue] = useState('');
  const [ingredientUnitCost, setIngredientUnitCost] = useState(0);

  //Supplies States
  const [supplies, setSupplies] = useState([]);
  const [supplyId, setSupplyId] = useState(null);
  const [supplyName, setSupplyName] = useState('');
  const [supplyUnitValue, setSupplyUnitValue] = useState('');
  const [supplyUnitCost, setSupplyUnitCost] = useState(0);

  return (
    <div>

      <Navbar />

      <main className='flex'>
        <Sidebar />
        <IngredientsPage 
          ingredients={ingredients} setIngredients={setIngredients}
          ingredientId={ingredientId} setIngredientId={setIngredientId}
          ingredientName={ingredientName} setIngredientName={setIngredientName} 
          ingredientUnitValue={ingredientUnitValue} setIngredientUnitValue={setIngredientUnitValue}
          ingredientUnitCost={ingredientUnitCost} setIngredientUnitCost={setIngredientUnitCost}
        />        
      </main>

      
      <div className='flex'>
          <OtherSuppliesPage
            supplies={supplies} setSupplies={setSupplies}
            supplyId={supplyId} setSupplyId={setSupplyId}
            supplyName={supplyName} setSupplyName={setSupplyName}
            supplyUnitValue={supplyUnitValue} setSupplyUnitValue={setSupplyUnitValue}
            supplyUnitCost={supplyUnitCost} setSupplyUnitCost={setSupplyUnitCost}
          />
      </div>

      <PricingPage ingredients={ingredients} supplies={supplies} />

      <ToastContainer />
      
    </div>
  )

}

export default App;