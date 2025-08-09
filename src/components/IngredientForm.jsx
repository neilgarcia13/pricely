import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";

import UnitCombobox from "./UnitCombobox";

const IngredientForm = ({setIngredients}) => {

  const [ingredientName, setIngredientName] = useState('');
  const [packagePrice, setPackagePrice] = useState(0);
  const [qtyPerPack, setQtyPerPack] = useState(0);
  const [unitValue, setUnitValue] = useState('');
  const [unitCost, setUnitCost] = useState(0);

  const [error, setError] = useState("");

  const addIngredient = (newIngredient) => {
    setIngredients((prev) => [...prev, newIngredient]);
  };

  const submitForm = (e) => {

    e.preventDefault();

    // Unit combobox validation
    if (!unitValue) {
      setError("Unit is required.");
      return;
    }

    const newIngredient = {
      ingredientId: crypto.randomUUID(),
      ingredientName: ingredientName,
      packagePrice: packagePrice,
      qtyPerPack: qtyPerPack,
      unitValue: unitValue,
      unitCost: unitCost,
    };

    
    addIngredient(newIngredient);
    setError('');


    clearAllFormFields();
    toast.success('Ingredient added successfully.');

  }

  const calculateUnitCost = () => {

    const unitCost = packagePrice / qtyPerPack;
    setUnitCost(unitCost);

  }

  const clearAllFormFields = () => {

    setIngredientName('');
    setPackagePrice(0);
    setQtyPerPack(0);
    setUnitValue('');
    setUnitCost(0);
  }

  useEffect(() => {

    calculateUnitCost();

  }, [packagePrice, qtyPerPack])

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
          min='1'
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
          min='1'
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
          onValueChange={(val) => {
            setUnitValue(val);
            setError(""); // clear error when user selects a value
          }}

        />

        {error && <p className="text-sm text-destructive mb-8">{error}</p>}
        
        <Label htmlFor='unitCost' className='mb-2 font-bold'>
          Unit Cost
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='unitCost' placeholder='Unit Cost'
          readOnly
          value={packagePrice && qtyPerPack !== 0 ? `₱${unitCost.toFixed(2)}` : 0}                   
          >
        </Input>

        <div className="flex gap-1 justify-end">

          <Button className='bg-gray-400 hover:bg-gray-500 cursor-pointer'
            onClick={clearAllFormFields}>
            Clear All
          </Button>

          <Button className='cursor-pointer'>Add/Save Ingredient</Button>
          
        </div>
        
      </form>
    </>
  )
}

export default IngredientForm;