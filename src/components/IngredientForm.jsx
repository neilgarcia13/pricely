import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import UnitCombobox from "./UnitCombobox";

const IngredientForm = () => {
  return (
    <>
      <form action="submit" className="w-full">

        <Label htmlFor='ingredientName' className='mb-2 font-bold'>
          Ingredient Name
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='ingredientName' placeholder='Enter ingredient name'>
        </Input>

        <Label htmlFor='packagePrice' className='mb-2 font-bold'>
          Package Price (₱₱₱)
        </Label>
        <Input 
          className='mb-8' 
          type='number' id='packagePrice' placeholder='Enter package price in peso'>
        </Input>

        <Label htmlFor='qtyPerPack' className='mb-2 font-bold'>
          Qty Per Pack
        </Label>
        <Input 
          className='mb-8' 
          type='number' id='qtyPerPack' placeholder='Enter quantity per pack'>
        </Input>

        <Label htmlFor='unit' className='mb-2 font-bold'>
          Unit
        </Label>
        
        <UnitCombobox id='unit' />

        <Label htmlFor='unitCost' className='mb-2 font-bold'>
          Unit Cost
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='unitCost' placeholder='Unit Cost'
          disabled>
        </Input>

        <div className="flex gap-1 justify-end">
          <Button className='bg-gray-400 hover:bg-gray-500 cursor-pointer'>Clear All</Button>
          <Button className='cursor-pointer'>Save</Button>
          
        </div>
        
      </form>
    </>
  )
}

export default IngredientForm;