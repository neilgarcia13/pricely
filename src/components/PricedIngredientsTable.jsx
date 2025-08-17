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

const PricingIngredientsTable = ({ 
  pricedIngredients, setPricedIngredients, handleEditClick }) => {

  const deleteIngredient = (id) => {
    const confirm = window.confirm('Are you sure you want to delete this ingredient?');
    if (!confirm) return;

    setPricedIngredients(pricedIngredients.filter((pricedIngredient) => pricedIngredient.pricedIngredientId !== id));
    toast.success('Ingredient deleted successfully.');
  }


  return (
    <>
      <Table className='border-2'>
        
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Ingredient</TableHead>
            <TableHead className='text-center'>Quantity Needed</TableHead>
            <TableHead className='text-center'>Unit</TableHead>
            <TableHead className='text-center'>Unit Cost</TableHead>
            <TableHead className="text-center">Cost</TableHead>
            <TableHead className='w-[100px] text-center'>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>

          {pricedIngredients.map((pricedIngredient) => (
            
            <TableRow key={pricedIngredient.pricedIngredientId}>  
              <TableCell className="font-semibold">{pricedIngredient.pricedIngredientName}</TableCell>
              <TableCell className='text-center'>{pricedIngredient.qtyNeeded}</TableCell>
              <TableCell className='text-center'>{pricedIngredient.unitValue}</TableCell>
              <TableCell className='text-center'>{`₱${(pricedIngredient.unitCost).toFixed(2)}`}</TableCell>
              <TableCell className='text-center'>{`₱${(pricedIngredient.cost).toFixed(2)}`}</TableCell>
              <TableCell className='flex gap-1'>                 
                <Button 
                  className='rounded cursor-pointer px-3'
                  onClick={() => handleEditClick(pricedIngredient)}>
                  Edit
                </Button>

                <Button 
                  onClick={() => deleteIngredient(pricedIngredient.pricedIngredientId)}className='bg-destructive rounded cursor-pointer px-3 hover:bg-amber-800'>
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

export default PricingIngredientsTable;