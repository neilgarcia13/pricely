import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import Combobox from "./Combobox";
import EditButton from "./EditButton";
import DeleteButton from "./DeleteButton";

const IngredientsTable = () => {
  return (
    <>
        <Table className='mt-5 border-2 rounded-4xl'>
          
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Ingredient Name</TableHead>
              <TableHead className="w-[100px] text-center">Supplier</TableHead>
              <TableHead>Package Price</TableHead>
              <TableHead>Qty Per Pack</TableHead>
              <TableHead className='text-center'>Unit</TableHead>
              <TableHead className="text-center">Unit Cost</TableHead>
              <TableHead className='w-[100px] text-center'>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            <TableRow>  
              <TableCell className="font-semibold">MANACC</TableCell>
              <TableCell className='text-center'>Supplier A</TableCell>
              <TableCell className='text-center'>₱120.00</TableCell>
              <TableCell className='text-center'>₱0.180</TableCell>
              <TableCell> <Combobox /> </TableCell>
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