import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import IngredientsTable from "../IngredientsTable";
import IngredientForm from "../IngredientForm";
import IngredientsTotalUnitCost from "../IngredientsTotalUnitCost";

const IngredientsPage = () => {

  const [mode, setMode] = useState('add');

  const [ingredients, setIngredients] = useState([]);
  const [ingredientName, setIngredientName] = useState('');
  const [packagePrice, setPackagePrice] = useState(0);
  const [qtyPerPack, setQtyPerPack] = useState(0);
  const [unitValue, setUnitValue] = useState('');
  const [unitCost, setUnitCost] = useState(0);


  const handleEditClick = (ingredient) => {

    setIngredientName(ingredient.ingredientName);
    setPackagePrice(ingredient.packagePrice);
    setQtyPerPack(ingredient.qtyPerPack);
    setUnitValue(ingredient.unitValue);
    setUnitCost(ingredient.unitCost);
    setMode('edit');

  };

  return (

    <div className="flex flex-row gap-5 w-full justify-center items-start mt-5 ml-5 mr-5">

      <Card className='w-xl'>

        <CardHeader>
          <CardTitle className='text-3xl'>
            {mode === 'add' ? 'Insert Ingredient' : 'Edit Ingredient'}
          </CardTitle>
          <CardDescription className='text-[16px]'>
            {mode === 'add' ? 'Enter your ingredient details below.' : 'Edit your ingredient details below.'}
          </CardDescription>
        </CardHeader>

        <CardContent>

          <IngredientForm 
            ingredients={ingredients} 
            setIngredients={setIngredients}
            ingredientName={ingredientName} setIngredientName={setIngredientName}
            packagePrice={packagePrice} setPackagePrice={setPackagePrice}
            qtyPerPack={qtyPerPack} setQtyPerPack={setQtyPerPack}
            unitValue={unitValue} setUnitValue={setUnitValue}
            unitCost={unitCost} setUnitCost={setUnitCost}
            mode={mode}
            setMode={setMode} 
          />

        </CardContent>
      
      </Card>

      <Card className='w-full'>

        <CardHeader>
          <CardTitle className='text-3xl'>Ingredients Table</CardTitle>
          <CardDescription className='text-[16px]'>See all of your ingredients info here.</CardDescription>
        </CardHeader>

        <CardContent>

          <IngredientsTable 
            ingredients={ingredients} 
            setIngredients={setIngredients}           
            handleEditClick={handleEditClick}
           
          />
          
          <IngredientsTotalUnitCost ingredients={ingredients} />

        </CardContent>
      
      </Card>
      
    </div>
    
  )
}

export default IngredientsPage