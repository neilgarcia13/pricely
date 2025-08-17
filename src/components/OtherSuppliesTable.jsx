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

const OtherSuppliesTable = ({supplies, setSupplies, handleEditClick}) => {

  const deleteSupply = (id) => {
    const confirm = window.confirm('Are you sure you want to delete this supply?');
    if (!confirm) return;

    setSupplies(supplies.filter((supply) => supply.supplyId !== id));
    toast.success('Supply deleted successfully.')
  }

  return (
    <>
      <Table className='border-2'>
        
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Supply Name</TableHead>
            <TableHead className='text-center'>Package Price</TableHead>
            <TableHead className='text-center'>Qty Per Pack</TableHead>
            <TableHead className='text-center'>Unit</TableHead>
            <TableHead className="text-center">Unit Cost</TableHead>
            <TableHead className='w-[100px] text-center'>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>

          {supplies.map((supply) => (
            
            <TableRow key={supply.supplyId}>  
              <TableCell className="font-semibold">{supply.supplyName}</TableCell>
              <TableCell className='text-center'>{`₱${supply.packagePrice}`}</TableCell>
              <TableCell className='text-center'>{supply.qtyPerPack}</TableCell>
              <TableCell className='text-center'>{supply.supplyUnitValue}</TableCell>
              <TableCell className='text-center'>{`₱${(supply.supplyUnitCost).toFixed(2)}`}</TableCell>
              <TableCell className='flex gap-1'>                 
                <Button 
                  className='rounded cursor-pointer px-3'
                  onClick={() => handleEditClick(supply)}>
                  Edit
                </Button>

                <Button 
                  onClick={() => deleteSupply(supply.supplyId)}className='bg-destructive rounded cursor-pointer px-3 hover:bg-amber-800'>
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

export default OtherSuppliesTable