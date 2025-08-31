import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import UnitCombobox from "../UnitCombobox";

import { toast } from "react-toastify";

const OtherSuppliesForm = ({
  supplies, setSupplies,
  supplyId, setSupplyId,
  supplyName, setSupplyName,
  packagePrice, setPackagePrice,
  qtyPerPack, setQtyPerPack,
  supplyUnitValue, setSupplyUnitValue,
  supplyUnitCost, setSupplyUnitCost,
  mode, setMode }) => {

  const [error, setError] = useState("");

  const addSupply = (newSupply) => {
    setSupplies((prev) => [...prev, newSupply]);
  };

  const updateSupply = (updatedSupply) => {

    setSupplies(
      supplies.map((supply) =>
        supply.supplyId === updatedSupply.supplyId ? updatedSupply : supply
      )
    );
    
    setMode('add');

  };

  const submitForm = (e) => {

    e.preventDefault();

    // Unit combobox validation
    if (!supplyUnitValue) {
      setError("Unit is required.");
      return;
    }

    const newSupply = {
      supplyId: mode === 'add' ? crypto.randomUUID() : supplyId,
      supplyName: supplyName,
      packagePrice: packagePrice,
      qtyPerPack: qtyPerPack,
      supplyUnitValue: supplyUnitValue,
      supplyUnitCost: supplyUnitCost,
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

  const calculateUnitCost = () => {

    const unitCost = packagePrice / qtyPerPack;
    setSupplyUnitCost(unitCost);

  }

  const clearAllFormFields = () => {
    
    setSupplyId(null);
    setSupplyName('');
    setPackagePrice(0);
    setQtyPerPack(0);
    setSupplyUnitValue('');
    setSupplyUnitCost(0);

  }

  useEffect(() => {

    calculateUnitCost();

  }, [packagePrice, qtyPerPack])

  return (
    <>
      <form className="w-full" onSubmit={submitForm}>

        <Label htmlFor='supplyName' className='mb-2 font-bold'>
          Supply Name
        </Label>
        <Input 
          className='mb-8' 
          type='text' id='supplyName' placeholder='Enter supply name'
          required
          value={supplyName}
          onChange={(e) => setSupplyName(e.target.value)}>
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
          value={supplyUnitValue}
          onValueChange={(val) => {
            setSupplyUnitValue(val);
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
          value={packagePrice && qtyPerPack !== 0 ? `₱${supplyUnitCost.toFixed(2)}` : 0}                   
          >
        </Input>

        <div className="flex justify-end">

          {mode === "edit" && 
            <Button className='text-black bg-primary-foreground cursor-pointer 
              hover:bg-accent hover:text-accent-foreground border-2 mr-15' 
              onClick={() => setMode('add')}>Cancel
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

export default OtherSuppliesForm;