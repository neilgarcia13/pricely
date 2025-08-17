import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import PricingIngredientForm from "../PricingIngredientForm";
import PricedIngredientsTotalUnitCost from "../PricedIngredientsTotalCost";
import PricingIngredientsTable from "../PricingIngredientsTable";

const PricingIngredientsPage = ({ 
  ingredients, setIngredients, 
  ingredientName, setIngredientName }) => {

  const [mode, setMode] = useState('add');

  const [pricedIngredients, setPricedIngredients] = useState([]);   
  const [pricedIngredientName, setPricedIngredientName] = useState('');
  const [qtyNeeded, setQtyNeeded] = useState(0);
  const [unitValue, setUnitValue] = useState('');
  const [unitCost, setUnitCost] = useState(0);
  const [cost, setCost] = useState(0);

  const handleEditClick = (ingredient) => {

    setPricedIngredientName(ingredient.pricedIngredientName);
    setQtyNeeded(ingredient.qtyNeeded);
    setUnitValue(ingredient.unitValue);
    setUnitCost(ingredient.unitCost);
    setCost(ingredient.cost);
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
            ingredients={ingredients} 
            pricedIngredients={pricedIngredients} setPricedIngredients={setPricedIngredients}
            pricedIngredientName={pricedIngredientName} setPricedIngredientName={setPricedIngredientName}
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
            pricedIngredients={pricedIngredients} setPricedIngredients={setPricedIngredients}
            handleEditClick={handleEditClick}              
          />
          
          {(!pricedIngredients || pricedIngredients.length === 0) &&
            <p className="text-sm text-primary mt-5">No priced ingredients yet.</p>
          }

          <PricedIngredientsTotalUnitCost pricedIngredients={pricedIngredients} />

        </CardContent>
      
      </Card>
      
    </div>
  )  
}

export default PricingIngredientsPage;