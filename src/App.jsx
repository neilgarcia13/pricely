import React from 'react';
import Navbar from './components/Navbar';
import RecipeNameInput from './components/RecipeNameInput';
import IngredientsTable from './IngredientsTable';
import { ComboboxDemo } from './components/Combobox';

const App = () => {
  return (
    <div>
      <Navbar />
      <RecipeNameInput />
      <IngredientsTable />
    </div>
  )
}

export default App;