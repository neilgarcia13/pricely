import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import IngredientsTable from "../tables/IngredientsTable";
import IngredientForm from "../forms/IngredientForm";

const IngredientsPage = ({
    ingredients, setIngredients,
    ingredientId, setIngredientId,
    ingredientName, setIngredientName,
    ingredientUnitValue, setIngredientUnitValue,
    ingredientUnitCost, setIngredientUnitCost
  }) => {

  const [mode, setMode] = useState('add');  
  const [packagePrice, setPackagePrice] = useState(0);
  const [qtyPerPack, setQtyPerPack] = useState(0);
  
  const handleEditClick = (ingredient) => {

    setIngredientId(ingredient.ingredientId);
    setIngredientName(ingredient.ingredientName);
    setPackagePrice(ingredient.packagePrice);
    setQtyPerPack(ingredient.qtyPerPack);
    setIngredientUnitValue(ingredient.ingredientUnitValue);
    setIngredientUnitCost(ingredient.ingredientUnitCost);

    setMode('edit');
    
  };

  return (

    <div className="flex flex-wrap md:flex-nowrap gap-5 justify-center items-start p-5">

      <Card className='w-xl'>

        <CardHeader>
          <CardTitle className='text-2xl md:text-3xl'>
            {mode === 'add' ? 'Insert Ingredient' : 'Edit Ingredient'}
          </CardTitle>
          <CardDescription className='text-[14px] md:text-[16px]'>
            {mode === 'add' ? 'Enter your ingredient details below.' : 'Edit your ingredient details below.'}
          </CardDescription>
        </CardHeader>

        <CardContent>

          <IngredientForm 
            ingredients={ingredients} setIngredients={setIngredients}
            ingredientId={ingredientId} setIngredientId={setIngredientId}
            ingredientName={ingredientName} setIngredientName={setIngredientName}
            packagePrice={packagePrice} setPackagePrice={setPackagePrice}
            qtyPerPack={qtyPerPack} setQtyPerPack={setQtyPerPack}
            ingredientUnitValue={ingredientUnitValue} setIngredientUnitValue={setIngredientUnitValue}
            ingredientUnitCost={ingredientUnitCost} setIngredientUnitCost={setIngredientUnitCost}
            mode={mode} setMode={setMode} 
          />

        </CardContent>
      
      </Card>

      <Card className='w-full'>

        <CardHeader>
          <CardTitle className='text-2xl md:text-3xl'>Ingredients Table</CardTitle>
          <CardDescription className='text-[14px] md:text-[16px]'>See all of your ingredients info here.</CardDescription>
        </CardHeader>

        <CardContent>

          <IngredientsTable 
            ingredients={ingredients} setIngredients={setIngredients}           
            handleEditClick={handleEditClick}           
          />

          {(!ingredients || ingredients.length === 0) &&
            <p className="text-sm text-primary mt-5">No ingredients yet.</p>
          }

        </CardContent>
      
      </Card>
      
    </div>
    
  )
}

export default IngredientsPage