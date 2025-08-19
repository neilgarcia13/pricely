import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";

const PricedSuppliesTable = ({ 
  pricedSupplies, setPricedSupplies, handleEditClickSupply }) => {

  const deleteSupply = (id) => {
    const confirm = window.confirm('Are you sure you want to delete this supply?');
    if (!confirm) return;

    setPricedSupplies(pricedSupplies.filter((pricedSupply) => pricedSupply.pricedSupplyId !== id));
    toast.success('Supply deleted successfully.');
  }    

  return (
    <>
      <Table className='border-2'>
        
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Supply</TableHead>
            <TableHead className='text-center'>Quantity Needed</TableHead>
            <TableHead className='text-center'>Unit</TableHead>
            <TableHead className='text-center'>Unit Cost</TableHead>
            <TableHead className="text-center">Cost</TableHead>
            <TableHead className='w-[100px] text-center'>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>

          {pricedSupplies.map((pricedSupply) => (
            
            <TableRow key={pricedSupply.pricedSupplyId}>  
              <TableCell className="font-semibold">{pricedSupply.pricedSupplyName}</TableCell>
              <TableCell className='text-center'>{pricedSupply.supplyQtyNeeded}</TableCell>
              <TableCell className='text-center'>{pricedSupply.supplyUnitValue}</TableCell>
              <TableCell className='text-center'>{`₱${(pricedSupply.supplyUnitCost).toFixed(2)}`}</TableCell>
              <TableCell className='text-center'>{`₱${(pricedSupply.supplyCost).toFixed(2)}`}</TableCell>
              <TableCell className='flex gap-1'>                 
                <Button 
                  className='rounded cursor-pointer px-3'
                  onClick={() => handleEditClickSupply(pricedSupply)}>
                  Edit
                </Button>

                <Button 
                  onClick={() => deleteSupply(pricedSupply.pricedSupplyId)}className='bg-destructive rounded cursor-pointer px-3 hover:bg-amber-800'>
                  Delete
                </Button>  
              </TableCell>
            </TableRow>
            
          ))}

        </TableBody>

      </Table>
    </>
  )

}

export default PricedSuppliesTable;