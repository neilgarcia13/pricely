import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const PricingSummary = ({pricedIngredientsTotalCost, pricedSuppliesTotalCost}) => {

  const [targetMargin, setTargetMargin] = useState(0);

  const totalCost = pricedIngredientsTotalCost + pricedSuppliesTotalCost;
  const regularSellingPrice = totalCost / (1 - (targetMargin / 100));
  const profitPerOrder = regularSellingPrice - totalCost;

  const discount = regularSellingPrice * 0.2;
  const discountedPrice = regularSellingPrice - discount;
  const discountedProfit = discountedPrice - totalCost;
  const lostProfit = regularSellingPrice - discountedPrice;

  return (
    <div>
      
      <div className="flex justify-center gap-10">
        <Label htmlFor='targetMargin' className='font-bold text-lg text-center md:text-xl'>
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

        <span className="items-center font-bold text-xl md:text-2xl">%</span>

      </div>

      <div className="flex justify-around items-center mt-10">

        <div className="flex flex-col gap-10">

          <div className="flex flex-col gap-3">
            <Label htmlFor='pricedIngredients' className='text-[16px] md:text-lg'>
              Priced Ingredients: 
            </Label>

            <Label htmlFor='pricedSupplies' className='text-[16px] md:text-lg'>
              Priced Supplies: 
            </Label>

            <Label htmlFor='totalCost' className='text-[16px] md:text-lg'>
              Total Cost: 
            </Label>
          </div>

          <div className="flex flex-col gap-3">
            <Label htmlFor='regularSellingPrice' className='text-[16px] md:text-lg'>
              Regular Selling Price: 
            </Label>

            <Label htmlFor='profitPerOrder' className='text-[16px] md:text-lg'>
              Profit Per Order: 
            </Label>
          </div>

        </div>

        <div className="flex flex-col gap-10">

          <div className="flex flex-col gap-3">
            <Label htmlFor='pricedIngredients' className='text-[16px] md:text-lg'>
              {`₱${pricedIngredientsTotalCost.toFixed(2)}`}
            </Label>

            <Label htmlFor='pricedSupplies' className='text-[16px] md:text-lg'>
              {`₱${pricedSuppliesTotalCost.toFixed(2)}`}
            </Label>

            <Label htmlFor='totalCost' className='text-[16px] md:text-lg'>
              {`₱${totalCost.toFixed(2)}`} 
            </Label>
          </div>

          <div className="flex flex-col gap-3">
            <Label htmlFor='regularSellingPrice' className='font-bold text-[16px] md:text-lg'>
              {targetMargin ? `₱${regularSellingPrice.toFixed(2)}` : `₱${0}.00`}
            </Label>

            <Label htmlFor='profitPerOrder' className='text-[16px] md:text-lg'>
              {targetMargin ? `₱${profitPerOrder.toFixed(2)}` : `₱${0}.00`}
            </Label>
          </div>

        </div>

      </div>

      <div className="bg-border w-full h-1 mt-5 mb-5 rounded"></div>

      <div>

        <div>
          <h1 className='font-bold text-lg md:text-xl text-center'>
            With Senior/PWD Discount
          </h1>
        </div>

        <div className="flex flex-row justify-around items-center mt-10">

        <div className="flex flex-col gap-10">

          <div className="flex flex-col gap-3">
            <Label htmlFor='pricedIngredients' className='text-[16px] md:text-lg'>
              Discount (20%): 
            </Label>

            <Label htmlFor='pricedSupplies' className='font-bold text-[16px] md:text-lg'>
              Discounted Price: 
            </Label>

          </div>

          <div className="flex flex-col gap-3">
            <Label htmlFor='regularSellingPrice' className='text-[16px] md:text-lg'>
              Profit (after discount): 
            </Label>

            <Label htmlFor='profitPerOrder' className='text-[16px] md:text-lg'>
              Lost Profit (vs regular): 
            </Label>
          </div>

        </div>

        <div className="flex flex-col gap-10">

          <div className="flex flex-col gap-3">
            <Label htmlFor='pricedIngredients' className='text-[16px] md:text-lg'>
              {targetMargin ? `₱${discount.toFixed(2)}` : `₱${0}.00`}
            </Label>

            <Label htmlFor='pricedSupplies' className='font-bold text-[16px] md:text-lg'>
              {targetMargin ? `₱${discountedPrice.toFixed(2)}` : `₱${0}.00`}
            </Label>
          </div>

          <div className="flex flex-col gap-3">
            <Label htmlFor='regularSellingPrice' className='text-lg'>
              {targetMargin ? `₱${discountedProfit.toFixed(2)}` : `₱${0}.00`}
            </Label>

            <Label htmlFor='profitPerOrder' className='text-lg'>
              {targetMargin ? `₱${lostProfit.toFixed(2)}` : `₱${0}.00`}
            </Label>
          </div>

        </div>

      </div>

      </div>
      

    </div>
  )
}

export default PricingSummary;