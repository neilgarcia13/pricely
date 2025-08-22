import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import OtherSuppliesTable from "../OtherSuppliesTable";
import OtherSuppliesForm from "../OtherSuppliesForm";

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

    <div className="flex flex-row gap-5 w-full justify-center items-start mt-5 ml-5 mr-5">

      <Card className='w-xl'>

        <CardHeader>
          <CardTitle className='text-3xl'>
            {mode === 'add' ? 'Insert Supply' : 'Edit Supply'}
          </CardTitle>
          <CardDescription className='text-[16px]'>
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
          <CardTitle className='text-3xl'>Other Supplies Table</CardTitle>
          <CardDescription className='text-[16px]'>See all of your supplies info here.</CardDescription>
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
