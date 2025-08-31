import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import PricedIngredientForm from "../forms/PricedIngredientForm";
import PricedIngredientsTable from "../tables/PricedIngredientsTable";
import PricedSuppliesForm from "../forms/PricedSuppliesForm";
import PricedSuppliesTable from "../tables/PricedSuppliesTable";
import RecipeInfo from "../RecipeInfo";
import PricingSummary from "../PricingSummary";

const PricingPage = ({ ingredients, supplies, recipeName }) => {

  const [mode, setMode] = useState('add');

  const [pricedIngredients, setPricedIngredients] = useState([]);
  const [pricedIngredientId, setPricedIngredientId] = useState(null);
  const [pricedIngredientName, setPricedIngredientName] = useState('');
  const [ingredientQtyNeeded, setIngredientQtyNeeded] = useState(0);
  const [ingredientUnitValue, setIngredientUnitValue] = useState('');
  const [ingredientUnitCost, setIngredientUnitCost] = useState(0);
  const [ingredientCost, setIngredientCost] = useState(0);

  const [pricedSupplies, setPricedSupplies] = useState([]);
  const [pricedSupplyId, setPricedSupplyId] = useState(null);
  const [pricedSupplyName, setPricedSupplyName] = useState('');
  const [supplyQtyNeeded, setSupplyQtyNeeded] = useState(0);
  const [supplyUnitValue, setSupplyUnitValue] = useState('');
  const [supplyUnitCost, setSupplyUnitCost] = useState(0);
  const [supplyCost, setSupplyCost] = useState(0);

  const ingredientFormState = {

    pricedIngredients, setPricedIngredients,
    pricedIngredientId, setPricedIngredientId,
    pricedIngredientName, setPricedIngredientName,
    ingredientQtyNeeded, setIngredientQtyNeeded,
    ingredientUnitValue, setIngredientUnitValue,
    ingredientUnitCost, setIngredientUnitCost,
    ingredientCost, setIngredientCost,
    mode, setMode

  }

  const suppliesFormState = {

    pricedSupplies, setPricedSupplies,
    pricedSupplyId, setPricedSupplyId,
    pricedSupplyName, setPricedSupplyName,
    supplyQtyNeeded, setSupplyQtyNeeded,
    supplyUnitValue, setSupplyUnitValue,
    supplyUnitCost, setSupplyUnitCost,
    supplyCost, setSupplyCost,
    mode, setMode

  }

  
  const handleEditClickIngredient = (ingredient) => {

    setPricedIngredientId(ingredient.pricedIngredientId);
    setPricedIngredientName(ingredient.pricedIngredientName);
    setIngredientQtyNeeded(ingredient.ingredientQtyNeeded);
    setIngredientUnitValue(ingredient.ingredientUnitValue);
    setIngredientUnitCost(ingredient.ingredientUnitCost);
    setIngredientCost(ingredient.ingredientCost);
    setMode('edit');

  };

  const handleEditClickSupply = (supply) => {

    setPricedSupplyId(supply.pricedSupplyId);
    setPricedSupplyName(supply.pricedSupplyName);
    setSupplyQtyNeeded(supply.supplyQtyNeeded);
    setSupplyUnitValue(supply.supplyUnitValue);
    setSupplyUnitCost(supply.supplyUnitCost);
    setSupplyCost(supply.supplyCost);
    setMode('edit');

  };

  // Function to calculate total cost
  const calculateTotalCost = (items, costKey) => items.reduce((sum, item) => sum + item[costKey], 0);

  const pricedIngredientsTotalCost = calculateTotalCost(pricedIngredients, "ingredientCost");
  const pricedSuppliesTotalCost = calculateTotalCost(pricedSupplies, "supplyCost");

  return (

    <div>

      <div className="flex flex-wrap md:flex-nowrap gap-5 justify-center items-start p-5">
        <Card className='w-xl'>

          <CardHeader>
            <CardTitle className='text-2xl md:text-3xl'>
              {mode === 'add' ? 'Select Ingredient' : 'Edit Ingredient'}
            </CardTitle>
            <CardDescription className='text-[14px] md:text-[16px]'>
              {mode === 'add' ? 'Select ingredient and enter quantity needed.' : 'Edit your ingredient details below.'}
            </CardDescription>
          </CardHeader>

          <CardContent>

            <PricedIngredientForm
              ingredients={ingredients} ingredientFormState={ingredientFormState}
            />

          </CardContent>
        
        </Card>

        <Card className='w-xl md:w-full'>

          <CardHeader>
            <CardTitle className='text-2xl md:text-3xl'>Priced Ingredients Table</CardTitle>
            <CardDescription className='text-[14px] md:text-[16px]'>See all of your priced ingredients info here.</CardDescription>
          </CardHeader>

          <CardContent>

            <PricedIngredientsTable 
              pricedIngredients={pricedIngredients} setPricedIngredients={setPricedIngredients}
              handleEditClickIngredient={handleEditClickIngredient}              
            />
            
            {(!pricedIngredients || pricedIngredients.length === 0) &&
              <p className="text-sm text-primary mt-5">No priced ingredients yet.</p>
            }

            <p className="text-right text-sm font-bold mr-5 mt-5">Priced Ingredients' Total Cost: ₱{pricedIngredientsTotalCost.toFixed(2)}</p>

          </CardContent>
        
        </Card>
      </div>

      <div className="flex flex-wrap md:flex-nowrap gap-5 justify-center items-start p-5">
          <Card className='w-xl'>

          <CardHeader>
            <CardTitle className='text-2xl md:text-3xl'>
              {mode === 'add' ? 'Select Supply' : 'Edit Supply'}
            </CardTitle>
            <CardDescription className='text-[14px] md:text-[16px]'>
              {mode === 'add' ? 'Select supply and enter quantity needed.' : 'Edit your supply details below.'}
            </CardDescription>
          </CardHeader>

          <CardContent>

            <PricedSuppliesForm
              supplies={supplies} suppliesFormState={suppliesFormState}
            />

          </CardContent>
        
        </Card>

        <Card className='w-xl md:w-full'>

          <CardHeader>
            <CardTitle className='text-2xl md:text-3xl'>Priced Supplies Table</CardTitle>
            <CardDescription className='text-[14px] md:text-[16px]'>See all of your priced supplies info here.</CardDescription>
          </CardHeader>

          <CardContent>

            <PricedSuppliesTable 
              pricedSupplies={pricedSupplies} setPricedSupplies={setPricedSupplies}
              handleEditClickSupply={handleEditClickSupply}              
            />
            
            {(!pricedSupplies || pricedSupplies.length === 0) &&
              <p className="text-sm text-primary mt-5">No priced supplies yet.</p>
            }

            <p className="text-right text-sm font-bold mr-5 mt-5">Priced Supplies' Total Cost: ₱{pricedSuppliesTotalCost.toFixed(2)}</p>

          </CardContent>
        
        </Card>
      </div>

      <div className="flex flex-wrap md:flex-nowrap gap-5 justify-center items-start p-5">

        <Card className='w-xl'>

          <CardHeader>
            <CardTitle className='text-2xl md:text-3xl'>
              Recipe Information
            </CardTitle>
            <CardDescription className='text-[14px] md:text-[16px]'>
              Upload your recipe image and view it with the recipe name below.
            </CardDescription>
          </CardHeader>

          <CardContent>

            <RecipeInfo recipeName={recipeName} />

          </CardContent>
        
        </Card>

        <Card className='w-xl'>

          <CardHeader>
            <CardTitle className='text-2xl md:text-3xl'>
              Price Wisely!
            </CardTitle>
            <CardDescription className='text-[14px] md:text-[16px]'>
              Enter desired target margin and see the calculated prices below.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <PricingSummary 
              pricedIngredientsTotalCost={pricedIngredientsTotalCost}
              pricedSuppliesTotalCost={pricedSuppliesTotalCost}
            />
          </CardContent>
        
        </Card>

      </div>
      
    </div>
  )  
}

export default PricingPage;