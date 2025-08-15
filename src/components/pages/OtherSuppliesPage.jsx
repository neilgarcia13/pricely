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
import OtherSuppliesTotalUnitCost from "../OtherSuppliesTotalUnitCost";

const IngredientsPage = () => {
  
  const [mode, setMode] = useState('add');

  const [supplies, setSupplies] = useState([]);
  const [supplyName, setSupplyName] = useState('');
  const [packagePrice, setPackagePrice] = useState(0);
  const [qtyPerPack, setQtyPerPack] = useState(0);
  const [unitValue, setUnitValue] = useState('');
  const [unitCost, setUnitCost] = useState(0);


  const handleEditClick = (supply) => {

    setSupplyName(supply.supplyName);
    setPackagePrice(supply.packagePrice);
    setQtyPerPack(supply.qtyPerPack);
    setUnitValue(supply.unitValue);
    setUnitCost(supply.unitCost);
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
            supplyName={supplyName} setSupplyName={setSupplyName}
            packagePrice={packagePrice} setPackagePrice={setPackagePrice}
            qtyPerPack={qtyPerPack} setQtyPerPack={setQtyPerPack}
            unitValue={unitValue} setUnitValue={setUnitValue}
            unitCost={unitCost} setUnitCost={setUnitCost}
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
          
          <OtherSuppliesTotalUnitCost supplies={supplies} />

        </CardContent>
      
      </Card>
      
    </div>
    
  )
}

export default IngredientsPage
