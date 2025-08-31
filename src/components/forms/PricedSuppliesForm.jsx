import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { toast } from "react-toastify";
import SuppliesCombobox from "../SuppliesCombobox";

const PricedSuppliesForm = ({
  supplies, suppliesFormState }) => {

  const {

    pricedSupplies, setPricedSupplies,
    pricedSupplyId, setPricedSupplyId,
    pricedSupplyName, setPricedSupplyName,
    supplyQtyNeeded, setSupplyQtyNeeded,
    supplyUnitValue, setSupplyUnitValue,
    supplyUnitCost, setSupplyUnitCost,
    supplyCost, setSupplyCost,
    mode, setMode

  } = suppliesFormState;

  const [error, setError] = useState("");

  const addSupply = (newSupply) => {
    setPricedSupplies((prev) => [...prev, newSupply]);
  };

  const updateSupply = (updatedSupply) => {

    setPricedSupplies(
      pricedSupplies.map((pricedSupply) =>
        pricedSupply.pricedSupplyId === updatedSupply.pricedSupplyId ? updatedSupply : pricedSupply
      )
    );
    
    setMode('add');

  };

  const submitForm = (e) => {

    e.preventDefault();

    // Unit combobox validation
    if (!pricedSupplyName) {
      setError("Ingredient is required.");
      return;
    }

    const newSupply = {
      pricedSupplyId: mode === 'add' ? crypto.randomUUID() : pricedSupplyId,
      pricedSupplyName: pricedSupplyName,
      supplyQtyNeeded: supplyQtyNeeded,
      supplyUnitValue: supplyUnitValue,
      supplyUnitCost: supplyUnitCost,
      supplyCost: supplyCost
    };

    if (mode === "add") {
      addSupply(newSupply);
      toast.success('Supply added successfully.');
    } else {
      updateSupply(newSupply);
      toast.success('Supply updated successfully.')
    }
    
    setError('');
    clearAllFormFields();
    
  }

  const calculateTotalCost = () => {

    const costTotal = supplyQtyNeeded * supplyUnitCost;
    setSupplyCost(costTotal);

  }

  const clearAllFormFields = () => {

    setPricedSupplyId(null);
    setPricedSupplyName('');
    setSupplyQtyNeeded('')
    setSupplyUnitValue('');
    setSupplyUnitCost(0);
    setSupplyCost(0);
    
  }

  useEffect(() => {

    calculateTotalCost();

  }, [supplyQtyNeeded, supplyUnitCost])

  return (
    <>
      <form className="w-full" onSubmit={submitForm}>

        <Label htmlFor='supply' className='mb-2 font-bold'>
          Ingredient
        </Label>

        <SuppliesCombobox
          id="supply"
          supplies={supplies}
          value={pricedSupplyName}
          onValueChange={(val) => {
            setPricedSupplyName(val);
            setError(""); // clear error when user selects a value
          }}
          setSupplyUnitValue={setSupplyUnitValue} setSupplyUnitCost={setSupplyUnitCost}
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
          value={supplyQtyNeeded}
          onChange={(e) => setSupplyQtyNeeded(e.target.value)}>
        </Input>

        <Label htmlFor='unit' className='mb-2 font-bold'>
          Unit
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='unit' placeholder='Select an ingredient first'
          readOnly
          value={supplyUnitValue}
          >
        </Input>

        <Label htmlFor='unitCost' className='mb-2 font-bold'>
          Unit Cost
        </Label>
        
        <Input 
          className='mb-8' 
          type='text' id='unitCost'
          readOnly
          value={supplyQtyNeeded === 0 ? 0 : `₱${supplyUnitCost.toFixed(2)}`}>
        </Input>
        
        <Label htmlFor='cost' className='mb-2 font-bold'>
          Cost
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='Cost' placeholder='Cost'
          readOnly
          value={supplyQtyNeeded !== 0 ? `₱${supplyCost.toFixed(2)}` : 0}                   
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
              {mode === "add" ? "Add Supply" : "Save Changes"}
            </Button>
          </div>
          
        </div>
        
      </form>
    </>
  )
}

export default PricedSuppliesForm;