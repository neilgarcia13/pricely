import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { toast } from "react-toastify";
import IngredientsCombobox from "../IngredientsCombobox";

const PricedIngredientForm = ({ ingredients, ingredientFormState }) => {

  const {
    
    pricedIngredients, setPricedIngredients,
    pricedIngredientId, setPricedIngredientId,
    pricedIngredientName, setPricedIngredientName,
    ingredientQtyNeeded, setIngredientQtyNeeded,
    ingredientUnitValue, setIngredientUnitValue,
    ingredientUnitCost, setIngredientUnitCost,
    ingredientCost, setIngredientCost,
    mode, setMode

  } = ingredientFormState;

  const [error, setError] = useState("");

  const addIngredient = (newIngredient) => {
    setPricedIngredients((prev) => [...prev, newIngredient]);
  };

  const updateIngredient = (updatedIngredient) => {

    setPricedIngredients(
      pricedIngredients.map((pricedIngredient) =>
        pricedIngredient.pricedIngredientId === updatedIngredient.pricedIngredientId ? updatedIngredient : pricedIngredient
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
      pricedIngredientId: mode === 'add' ? crypto.randomUUID() : pricedIngredientId,
      pricedIngredientName,
      ingredientQtyNeeded,
      ingredientUnitValue,
      ingredientUnitCost,
      ingredientCost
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

    const costTotal = ingredientQtyNeeded * ingredientUnitCost;
    setIngredientCost(costTotal);

  }

  const clearAllFormFields = () => {

    setPricedIngredientId(null);
    setPricedIngredientName('');
    setIngredientQtyNeeded('')
    setIngredientUnitValue('');
    setIngredientUnitCost(0);
    setIngredientCost(0);
    
  }

  useEffect(() => {

    calculateTotalCost();

  }, [ingredientQtyNeeded, ingredientUnitCost])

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
          setIngredientUnitValue={setIngredientUnitValue} setIngredientUnitCost={setIngredientUnitCost}
        />

        {error && <p className="text-sm text-destructive mb-8">{error}</p>}

        <Label htmlFor='qtyNeeded' className='mb-2 font-bold'>
          Quantity Needed
        </Label>
        <Input 
          className='mb-8' 
          type='number' id='qtyNeeded' placeholder='Enter quantity needed'
          min='1'
          required
          value={ingredientQtyNeeded}
          onChange={(e) => setIngredientQtyNeeded(e.target.value)}>
        </Input>

        <Label htmlFor='unit' className='mb-2 font-bold'>
          Unit
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='unit' placeholder='Select an ingredient first'
          readOnly
          value={ingredientUnitValue}
          >
        </Input>

        <Label htmlFor='unitCost' className='mb-2 font-bold'>
          Unit Cost
        </Label>
        
        <Input 
          className='mb-8' 
          type='text' id='unitCost'
          readOnly
          value={ingredientQtyNeeded === 0 ? 0 : `₱${ingredientUnitCost.toFixed(2)}`}>
        </Input>
        
        <Label htmlFor='cost' className='mb-2 font-bold'>
          Cost
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='Cost' placeholder='Cost'
          readOnly
          value={ingredientQtyNeeded !== 0 ? `₱${ingredientCost.toFixed(2)}` : 0}                   
          >
        </Input>

        <div className="flex justify-end">

          {mode === "edit" && 
            <Button className='text-black bg-primary-foreground cursor-pointer 
              hover:bg-accent hover:text-accent-foreground border-2 mr-12' 
              onClick={() => setMode('add')}>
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

export default PricedIngredientForm;