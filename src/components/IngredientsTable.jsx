import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import EditButton from "./EditButton";
import DeleteButton from "./DeleteButton";

const IngredientsTable = ({ingredients}) => {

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

            {ingredients.map((ingredient) => (
              
              <TableRow key={ingredient.ingredientId}>  
                <TableCell className="font-semibold">{ingredient.ingredientName}</TableCell>
                <TableCell className='text-center'>{`₱${ingredient.packagePrice}`}</TableCell>
                <TableCell className='text-center'>{ingredient.qtyPerPack}</TableCell>
                <TableCell className='text-center'>{ingredient.unitValue}</TableCell>
                <TableCell className='text-center'>{`₱${ingredient.unitCost}`}</TableCell>
                <TableCell className='flex gap-1'> 
                  <EditButton />
                  <DeleteButton />  
                </TableCell>
              </TableRow>
              
            ))}

          </TableBody>

      </Table>
    </>
  )
}

export default IngredientsTable