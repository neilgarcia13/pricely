import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const PricingSummary = ({pricedIngredientsTotalCost, pricedSuppliesTotalCost}) => {

  const [targetMargin, setTargetMargin] = useState(0);

  const totalCost = pricedIngredientsTotalCost + pricedSuppliesTotalCost;
  const regularSellingPrice = totalCost / (1 - (targetMargin / 100));
  const profitPerOrder = regularSellingPrice - totalCost;

  return (
    <div>

      <div className="flex justify-center gap-10">
        <Label htmlFor='targetMargin' className='font-bold text-xl'>
          Your Target Margin
        </Label>

        <Input 
          className='w-20' 
          type='number' id='targetMargin'
          min='1' max='100'
          required
          onChange={(e) => setTargetMargin(e.target.value)}
        >
        </Input>

        <span className="items-center font-bold text-2xl">%</span>

      </div>

      <div className="flex flex-row justify-around items-center mt-15">

        <div className="flex flex-col gap-10">

          <div className="flex flex-col gap-3">
            <Label htmlFor='pricedIngredients' className='text-lg'>
              Priced Ingredients: 
            </Label>

            <Label htmlFor='pricedSupplies' className='text-lg'>
              Priced Supplies: 
            </Label>

            <Label htmlFor='totalCost' className='text-lg'>
              Total Cost: 
            </Label>
          </div>

          <div className="flex flex-col gap-3">
            <Label htmlFor='regularSellingPrice' className='text-lg font-bold'>
              Regular Selling Price: 
            </Label>

            <Label htmlFor='profitPerOrder' className='text-lg'>
              Profit Per Order: 
            </Label>
          </div>

        </div>

        <div className="flex flex-col gap-10">

          <div className="flex flex-col gap-3">
            <Label htmlFor='pricedIngredients' className='text-lg'>
              {`₱${pricedIngredientsTotalCost.toFixed(2)}`}
            </Label>

            <Label htmlFor='pricedSupplies' className='text-lg'>
              {`₱${pricedSuppliesTotalCost.toFixed(2)}`}
            </Label>

            <Label htmlFor='totalCost' className='text-lg'>
              {`₱${totalCost.toFixed(2)}`} 
            </Label>
          </div>

          <div className="flex flex-col gap-3">
            <Label htmlFor='regularSellingPrice' className='text-lg font-bold'>
              {targetMargin ? `₱${regularSellingPrice.toFixed(2)}` : `₱${0}`}
            </Label>

            <Label htmlFor='profitPerOrder' className='text-lg'>
              {targetMargin ? `₱${profitPerOrder.toFixed(2)}` : `₱${0}`}
            </Label>
          </div>

        </div>

      </div>

    </div>
  )
}

export default PricingSummary;