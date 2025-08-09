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

  const [ingredients, setIngredients] = useState([]);
  

  return (

    <div className="flex flex-row gap-5 w-full justify-center items-start mt-5 ml-5 mr-5">

      <Card className='w-xl'>

        <CardHeader>
          <CardTitle className='text-3xl'>Insert/Edit Ingredient</CardTitle>
          <CardDescription className='text-[16px]'>Enter your ingredient details below.</CardDescription>
        </CardHeader>

        <CardContent>
          <IngredientForm ingredients={ingredients} setIngredients={setIngredients} />
        </CardContent>
      
      </Card>

      <Card className='w-full'>

        <CardHeader>
          <CardTitle className='text-3xl'>Ingredients Table</CardTitle>
          <CardDescription className='text-[16px]'>See all of your ingredients info here.</CardDescription>
        </CardHeader>

        <CardContent>
          <IngredientsTable ingredients={ingredients} setIngredients={setIngredients} />
          <IngredientsTotalUnitCost ingredients={ingredients} />
        </CardContent>
      
      </Card>
      
    </div>
    
  )
}

export default IngredientsPage