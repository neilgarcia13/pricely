import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { toast } from "react-toastify";
import IngredientsCombobox from "./IngredientsCombobox";

const PricingIngredientForm = ({
  ingredients, setIngredients,
  ingredientName, setIngredientName,
  pricedIngredients, setPricedIngredients,
  pricedIngredientName, setPricedIngredientName,
  qtyNeeded, setQtyNeeded,
  unitValue, setUnitValue,
  unitCost, setUnitCost,
  cost, setCost,
  mode, setMode, }) => {

  const [error, setError] = useState("");

  const addIngredient = (newIngredient) => {
    setPricedIngredients((prev) => [...prev, newIngredient]);
  };

  const updateIngredient = (updatedIngredient) => {

    setPricedIngredients(
      pricedIngredients.map((pricedIngredient) =>
        pricedIngredient.id === updatedIngredient.id ? updatedIngredient : pricedIngredient
      )
    );
    
    setMode('add');

  };

  const submitForm = (e) => {

    e.preventDefault();

    // Unit combobox validation
    if (!pricedIngredientName) {
      setError("Ingredient is required.");
      return;
    }

    const newIngredient = {
      pricedIngredientId: crypto.randomUUID(),
      pricedIngredientName: pricedIngredientName,
      qtyNeeded: qtyNeeded,
      unitValue: unitValue,
      unitCost: unitCost,
      cost: cost
    };

    if (mode === "add") {
      addIngredient(newIngredient);
      toast.success('Ingredient added successfully.');
    } else {
      updateIngredient(newIngredient);
      toast.success('Ingredient updated successfully.')
    }
    
    setError('');
    clearAllFormFields();
    
  }

  const calculateTotalCost = () => {

    const costTotal = qtyNeeded * unitCost;
    setCost(costTotal);

  }

  const clearAllFormFields = () => {

    setPricedIngredientName('');
    setQtyNeeded('')
    setUnitValue('');
    setUnitCost(0);
    setCost(0);
    
  }

  useEffect(() => {

    calculateTotalCost();

  }, [qtyNeeded, unitCost])

  return (
    <>
      <form className="w-full" onSubmit={submitForm}>

        <Label htmlFor='ingredient' className='mb-2 font-bold'>
          Ingredient
        </Label>

        <IngredientsCombobox
          id="ingredient"
          ingredients={ingredients}
          value={pricedIngredientName}
          onValueChange={(val) => {
            setPricedIngredientName(val);
            setError(""); // clear error when user selects a value
          }}
          unitValue={unitValue} setUnitValue={setUnitValue}
          unitCost={unitCost} setUnitCost={setUnitCost}
        />

        <Label htmlFor='qtyNeeded' className='mb-2 font-bold'>
          Quantity Needed
        </Label>
        <Input 
          className='mb-8' 
          type='number' id='qtyNeeded' placeholder='Enter quantity needed'
          min='1'
          required
          value={qtyNeeded}
          onChange={(e) => setQtyNeeded(e.target.value)}>
        </Input>

        <Label htmlFor='unit' className='mb-2 font-bold'>
          Unit
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='unit' placeholder='Select an ingredient first'
          readOnly
          value={unitValue}
          >
        </Input>

        <Label htmlFor='unitCost' className='mb-2 font-bold'>
          Unit Cost
        </Label>
        
        <Input 
          className='mb-8' 
          type='text' id='unitCost'
          readOnly
          value={qtyNeeded === 0 ? 0 : `₱${unitCost.toFixed(2)}`}
          onChange={(e) => setUnitCost(e.target.value)}>
        </Input>

        {error && <p className="text-sm text-destructive mb-8">{error}</p>}
        
        <Label htmlFor='cost' className='mb-2 font-bold'>
          Cost
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='Cost' placeholder='Cost'
          readOnly
          value={qtyNeeded !== 0 ? `₱${cost.toFixed(2)}` : 0}                   
          >
        </Input>

        <div className="flex justify-end">

          {mode === "edit" && 
            <Button className='text-black bg-primary-foreground cursor-pointer 
              hover:bg-accent hover:text-accent-foreground border-2 mr-12' 
              onClick={setMode('add')}>
              Cancel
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

export default PricingIngredientForm;