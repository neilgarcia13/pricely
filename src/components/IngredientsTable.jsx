import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import UnitCombobox from "./UnitCombobox";
import EditButton from "./EditButton";
import DeleteButton from "./DeleteButton";

const IngredientsTable = () => {
  return (
    <>
        <Table className='border-2'>
          
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Ingredient Name</TableHead>
              <TableHead className='text-center'>Package Price</TableHead>
              <TableHead className='text-center'>Qty Per Pack</TableHead>
              <TableHead className='text-center'>Unit</TableHead>
              <TableHead className="text-center">Unit Cost</TableHead>
              <TableHead className='w-[100px] text-center'>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            <TableRow>  
              <TableCell className="font-semibold">MANACC</TableCell>
              <TableCell className='text-center'>₱120.00</TableCell>
              <TableCell className='text-center'>2</TableCell>
              <TableCell className='text-center'>piece</TableCell>
              <TableCell className='text-center'>₱0.180</TableCell>
              <TableCell className='flex gap-1'> 
                <EditButton />
                <DeleteButton />  
              </TableCell>
            </TableRow>
          </TableBody>

      </Table>
    </>
  )
}

export default IngredientsTable