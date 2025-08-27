import { useState } from 'react';

import { 
  Route, 
  createBrowserRouter, 
  createRoutesFromElements, 
  RouterProvider 
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import IngredientsPage from './components/pages/IngredientsPage';
import OtherSuppliesPage from './components/pages/OtherSuppliesPage';
import PricingPage from './components/pages/PricingPage';

import { ToastContainer } from 'react-toastify';

import RecipeNameInput from './components/RecipeNameInput';
import IngredientsTable from './components/IngredientsTable';
import MainLayout from './layouts/MainLayout';
import HomePage from './components/pages/HomePage';
import Footer from './components/Footer';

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

  const [recipeName, setRecipeName] = useState('');

  const router = createBrowserRouter(
    createRoutesFromElements(<Route path='/' element={<MainLayout />}>

      <Route index element={<HomePage recipeName={recipeName} setRecipeName={setRecipeName} />} />

      <Route path='/ingredients' element={<IngredientsPage 
          ingredients={ingredients} setIngredients={setIngredients}
          ingredientId={ingredientId} setIngredientId={setIngredientId}
          ingredientName={ingredientName} setIngredientName={setIngredientName} 
          ingredientUnitValue={ingredientUnitValue} setIngredientUnitValue={setIngredientUnitValue}
          ingredientUnitCost={ingredientUnitCost} setIngredientUnitCost={setIngredientUnitCost}
        />} 
      />

      <Route path='/other-supplies' element={<OtherSuppliesPage
          supplies={supplies} setSupplies={setSupplies}
          supplyId={supplyId} setSupplyId={setSupplyId}
          supplyName={supplyName} setSupplyName={setSupplyName}
          supplyUnitValue={supplyUnitValue} setSupplyUnitValue={setSupplyUnitValue}
          supplyUnitCost={supplyUnitCost} setSupplyUnitCost={setSupplyUnitCost}
        />} 
      />

      <Route path='/pricing' element={<PricingPage 
        ingredients={ingredients} supplies={supplies} recipeName={recipeName} />} 
      />

    </Route>)
  );

  return <RouterProvider router = { router } />

}

export default App;