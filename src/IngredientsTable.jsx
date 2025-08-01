import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { ComboboxDemo } from "./components/Combobox";

const IngredientsTable = () => {
  return (
    <div>
        <Table className='mt-5 max-w-2xl'>
          
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Ingredients</TableHead>
              <TableHead>Quantity Needed</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead className="text-right">Unit Cost</TableHead>
              <TableHead className="text-right">Cost</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-semibold"><ComboboxDemo className='w-[24px]' /></TableCell>
              <TableCell>120</TableCell>
              <TableCell>g</TableCell>
              <TableCell className="text-right">₱0.180</TableCell>
              <TableCell className="text-right">₱27.00</TableCell>
            </TableRow>
          </TableBody>
      </Table>
    </div>
  )
}

export default IngredientsTable