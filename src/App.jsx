import React from 'react';
import Navbar from './components/Navbar';
import RecipeNameInput from './components/RecipeNameInput';
import IngredientsTable from './components/IngredientsTable';
import MainLayout from './layouts/MainLayout';

const App = () => {
  return (
    <div>

      <MainLayout />
      <IngredientsTable />

    </div>
  )
}

export default App;