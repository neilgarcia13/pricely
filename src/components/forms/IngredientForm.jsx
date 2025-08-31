import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import UnitCombobox from "../UnitCombobox";

import { toast } from "react-toastify";

const IngredientForm = ({
  ingredients, setIngredients,
  ingredientId, setIngredientId,
  ingredientName, setIngredientName,
  packagePrice, setPackagePrice,
  qtyPerPack, setQtyPerPack,
  ingredientUnitValue, setIngredientUnitValue,
  ingredientUnitCost, setIngredientUnitCost,
  mode, setMode }) => {

  const [error, setError] = useState("");

  const addIngredient = (newIngredient) => {
    setIngredients((prev) => [...prev, newIngredient]);
  };

  const updateIngredient = (updatedIngredient) => {

    setIngredients(
      ingredients.map((ingredient) =>
        ingredient.ingredientId === updatedIngredient.ingredientId ? updatedIngredient : ingredient
      )
    );
    
    setMode('add');

  };

  const submitForm = (e) => {

    e.preventDefault();

    // Unit combobox validation
    if (!ingredientUnitValue) {
      setError("Unit is required.");
      return;
    }

    const newIngredient = {
      ingredientId: mode === 'add' ? crypto.randomUUID() : ingredientId,
      ingredientName,
      packagePrice,
      qtyPerPack,
      ingredientUnitValue,
      ingredientUnitCost
    };

    if (mode === "add") {
      addIngredient(newIngredient);
      toast.success('Ingredient added successfully.');
    } else {
      updateIngredient(newIngredient);
      toast.success('Ingredient updated successfully.');
    }
    
    setError('');
    clearAllFormFields();
    
  }

  const calculateUnitCost = () => {

    const unitCost = packagePrice / qtyPerPack;
    setIngredientUnitCost(unitCost);

  }

  const clearAllFormFields = () => {
    setIngredientId(null);
    setIngredientName('');
    setPackagePrice(0);
    setQtyPerPack(0);
    setIngredientUnitValue('');
    setIngredientUnitCost(0);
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
          value={ingredientUnitValue}
          onValueChange={(val) => {
            setIngredientUnitValue(val);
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
          value={packagePrice && qtyPerPack !== 0 ? `₱${ingredientUnitCost.toFixed(2)}` : 0}                   
          >
        </Input>

        <div className="flex justify-end">

          {mode === "edit" && 
            <Button className='text-black bg-primary-foreground cursor-pointer 
              hover:bg-accent hover:text-accent-foreground border-2 mr-12' 
              onClick={() => setMode('add')}>Cancel
            </Button>
          }

          <div className="flex justify-end gap-1">
            <Button className='bg-gray-400 hover:bg-gray-500 cursor-pointer'
              onClick={clearAllFormFields}>
              Clear All
            </Button>

            <Button className='cursor-pointer'>
              {mode === "add" ? "Add Ingredient" : "Save Changes"}
            </Button>
          </div>
          
        </div>
        
      </form>
    </>
  )
}

export default IngredientForm;