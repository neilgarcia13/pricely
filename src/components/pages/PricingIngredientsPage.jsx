import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import IngredientsTable from "../IngredientsTable";
import PricingIngredientForm from "../PricingIngredientForm";
import IngredientsTotalUnitCost from "../IngredientsTotalUnitCost";
import PricingIngredientsTable from "../PricingIngredientsTable";

const PricingIngredientsPage = (
  { ingredients, setIngredients,
    ingredientName, setIngredientName,
    unitValue, setUnitValue,
    unitCost, setUnitCost
  }) => {

  const [mode, setMode] = useState('add');
  const [qtyNeeded, setQtyNeeded] = useState(0);
  const [cost, setCost] = useState(0);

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
            {mode === 'add' ? 'Select Ingredient' : 'Edit Ingredient'}
          </CardTitle>
          <CardDescription className='text-[16px]'>
            {mode === 'add' ? 'Select ingredient and enter quantity needed.' : 'Edit your ingredient details below.'}
          </CardDescription>
        </CardHeader>

        <CardContent>

          <PricingIngredientForm 
            ingredients={ingredients} setIngredients={setIngredients}
            ingredientName={ingredientName} setIngredientName={setIngredientName}
            qtyNeeded={qtyNeeded} setQtyNeeded={setQtyNeeded}
            unitValue={unitValue} setUnitValue={setUnitValue}
            unitCost={unitCost} setUnitCost={setUnitCost}
            cost={cost} setCost={setCost}
            mode={mode} setMode={setMode} 
          />

        </CardContent>
      
      </Card>

      <Card className='w-full'>

        <CardHeader>
          <CardTitle className='text-3xl'>Priced Ingredients Table</CardTitle>
          <CardDescription className='text-[16px]'>See all of your priced ingredients info here.</CardDescription>
        </CardHeader>

        <CardContent>

          <PricingIngredientsTable 
            ingredients={ingredients} setIngredients={setIngredients}           
            handleEditClick={handleEditClick}           
          />
          
          <IngredientsTotalUnitCost ingredients={ingredients} />

        </CardContent>
      
      </Card>
      
    </div>
  )  
}

export default PricingIngredientsPage;