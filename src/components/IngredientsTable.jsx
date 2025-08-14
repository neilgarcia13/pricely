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


const IngredientsTable = ({ingredients, setIngredients, handleEditClick}) => {

  const deleteIngredient = (id) => {
    const confirm = window.confirm('Are you sure you want to delete this ingredient?');
    if (!confirm) return;

    setIngredients(ingredients.filter((ingredient) => ingredient.ingredientId !== id));
    toast.success('Ingredient deleted successfully.')
  }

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
                <TableCell className='text-center'>{`₱${(ingredient.unitCost).toFixed(2)}`}</TableCell>
                <TableCell className='flex gap-1'>                 
                  <Button 
                    className='rounded cursor-pointer px-3'
                    onClick={() => handleEditClick(ingredient)}>
                    Edit
                  </Button>

                  <Button 
                    onClick={() => deleteIngredient(ingredient.ingredientId)}className='bg-destructive rounded cursor-pointer px-3 hover:bg-amber-800'>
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

export default IngredientsTable