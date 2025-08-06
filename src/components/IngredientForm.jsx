import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import UnitCombobox from "./UnitCombobox";

const IngredientForm = () => {

  const [ingredientName, setIngredientName] = useState('');
  const [packagePrice, setPackagePrice] = useState('');
  const [qtyPerPack, setQtyPerPack] = useState('');
  const [unitValue, setUnitValue] = useState('');
  const [unitCost, setUnitCost] = useState('');

  const submitForm = (e) => {

    e.preventDefault();

    const newIngredient = {

      ingredientName,
      packagePrice,
      qtyPerPack,
      unitValue,
      unitCost

    }

    calculateUnitCost();

    console.log(newIngredient);

  }

  const calculateUnitCost = () => {

    const unitCost = packagePrice / qtyPerPack;
    setUnitCost(unitCost);

  }

  return (
    <>
      <form className="w-full" onSubmit={submitForm}>

        <Label htmlFor='ingredientName' className='mb-2 font-bold'>
          Ingredient Name
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='ingredientName' placeholder='Enter ingredient name'
          required
          value={ingredientName}
          onChange={(e) => setIngredientName(e.target.value)}>
        </Input>

        <Label htmlFor='packagePrice' className='mb-2 font-bold'>
          Package Price (₱₱₱)
        </Label>
        <Input 
          className='mb-8' 
          type='number' id='packagePrice' placeholder='Enter package price in peso'
          required
          value={packagePrice}
          onChange={(e) => setPackagePrice(e.target.value)}>
        </Input>

        <Label htmlFor='qtyPerPack' className='mb-2 font-bold'>
          Qty Per Pack
        </Label>
        <Input 
          className='mb-8' 
          type='number' id='qtyPerPack' placeholder='Enter quantity per pack'
          required
          value={qtyPerPack}
          onChange={(e) => setQtyPerPack(e.target.value)}>
        </Input>

        <Label htmlFor='unit' className='mb-2 font-bold'>
          Unit
        </Label>
        
        <UnitCombobox
          id="unit"
          value={unitValue}
          onValueChange={setUnitValue}
        />

        <Label htmlFor='unitCost' className='mb-2 font-bold'>
          Unit Cost
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='unitCost' placeholder='Unit Cost'
          disabled
          value={unitCost}
          >
        </Input>

        <div className="flex gap-1 justify-end">

          <Button className='bg-gray-400 hover:bg-gray-500 cursor-pointer'>Clear All</Button>
          <Button type='submit' className='cursor-pointer'>Save</Button>
          
        </div>
        
      </form>
    </>
  )
}

export default IngredientForm;