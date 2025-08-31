import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import OtherSuppliesTable from "../tables/OtherSuppliesTable";
import OtherSuppliesForm from "../forms/OtherSuppliesForm";

const OtherSuppliesPage = ({
  supplies, setSupplies,
  supplyId, setSupplyId,
  supplyName, setSupplyName,
  supplyUnitValue, setSupplyUnitValue,
  supplyUnitCost, setSupplyUnitCost
}) => {
  
  const [mode, setMode] = useState('add');
  const [packagePrice, setPackagePrice] = useState(0);
  const [qtyPerPack, setQtyPerPack] = useState(0);
  
  const handleEditClick = (supply) => {

    setSupplyId(supply.supplyId);
    setSupplyName(supply.supplyName);
    setPackagePrice(supply.packagePrice);
    setQtyPerPack(supply.qtyPerPack);
    setSupplyUnitValue(supply.supplyUnitValue);
    setSupplyUnitCost(supply.supplyUnitCost);

    setMode('edit');

  };

  return (

    <div className="flex flex-wrap md:flex-nowrap gap-5 justify-center items-start p-5">

      <Card className='w-xl'>

        <CardHeader>
          <CardTitle className='text-2xl md:text-3xl'>
            {mode === 'add' ? 'Insert Supply' : 'Edit Supply'}
          </CardTitle>
          <CardDescription className='text-[14px] md:text-[16px]'>
            {mode === 'add' ? 'Enter your supply details below.' : 'Edit your supply details below.'}
          </CardDescription>
        </CardHeader>

        <CardContent>

          <OtherSuppliesForm 
            supplies={supplies} setSupplies={setSupplies}
            supplyId={supplyId} setSupplyId={setSupplyId}
            supplyName={supplyName} setSupplyName={setSupplyName}
            packagePrice={packagePrice} setPackagePrice={setPackagePrice}
            qtyPerPack={qtyPerPack} setQtyPerPack={setQtyPerPack}
            supplyUnitValue={supplyUnitValue} setSupplyUnitValue={setSupplyUnitValue}
            supplyUnitCost={supplyUnitCost} setSupplyUnitCost={setSupplyUnitCost}
            mode={mode} setMode={setMode} 
          />

        </CardContent>
      
      </Card>

      <Card className='w-full'>

        <CardHeader>
          <CardTitle className='text-2xl md:text-3xl'>Other Supplies Table</CardTitle>
          <CardDescription className='text-[14px] md:text-[16px]'>See all of your supplies info here.</CardDescription>
        </CardHeader>

        <CardContent>

          <OtherSuppliesTable 
            supplies={supplies} setSupplies={setSupplies}           
            handleEditClick={handleEditClick}           
          />

          {(!supplies || supplies.length === 0) &&
            <p className="text-sm text-primary mt-5">No supplies yet.</p>
          }

        </CardContent>
      
      </Card>
      
    </div>
    
  )
}

export default OtherSuppliesPage;
