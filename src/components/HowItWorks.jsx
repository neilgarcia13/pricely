import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { ShoppingBasket, SquarePercent, PhilippinePeso } from "lucide-react";

const HowItWorks = () => {

  return (
    <div className="mx-5">
      <Card className='flex gap-1'>

        <CardHeader>
          
          <CardTitle className='text-2xl sm:3xl md:text-4xl m-3 text-center'>
            How It Works
          </CardTitle>

        </CardHeader>

        <CardContent className='grid grid-cols-1 md:grid-cols-3 gap-5'>

          <div className="flex flex-col justify-center items-center p-3 rounded-2xl hover:text-white hover:bg-primary transition duration-300 ease-out">

            <ShoppingBasket className="w-12 h-12 md:w-16 md:h-16" />
            <h2 className="text-lg md:text-xl text-center font-bold m-2">1. Add Your Ingredients</h2>
            <span className="text-[14px] md:text-lg text-center mt-3">Enter items and costs that make up your dish in the <strong>Ingredients</strong> and <strong>Other Supplies</strong> tab.</span>

          </div>

          <div className="flex flex-col justify-center items-center p-3 rounded-2xl hover:text-white hover:bg-primary transition duration-300 ease-out">

            <SquarePercent className="w-12 h-12 md:w-16 md:h-16" />
            <h2 className="text-lg md:text-xl text-center font-bold m-2">2. Set Target Margin</h2>
            <span className="text-[14px] md:text-lg text-center mt-3">In the <strong>Pricing</strong> tab, select all necessary ingredients and other supplies and set your desired target margin. </span>

          </div>

          <div className="flex flex-col justify-center items-center p-3 rounded-2xl hover:text-white hover:bg-primary transition duration-300 ease-out">

            <PhilippinePeso className="w-12 h-12 md:w-16 md:h-16" />
            <h2 className="text-lg md:text-xl text-center font-bold m-2">3. Get Your Price</h2>
            <span className="text-[14px] md:text-lg text-center mt-3">Instantly see the regular and discounted selling price that you should charge.</span>
            
          </div>

        </CardContent>

      </Card>
    </div>
  )
}

export default HowItWorks;