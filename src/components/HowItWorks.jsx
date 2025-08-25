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
          
          <CardTitle className='text-4xl m-3 text-center'>
            How It Works
          </CardTitle>

        </CardHeader>

        <CardContent className='grid grid-cols-3 gap-5'>

          <div className="flex flex-col justify-center items-center p-3 rounded-2xl hover:text-white hover:bg-primary transition duration-300 ease-out">
            <ShoppingBasket size={64} />
            <h2 className="text-xl font-bold m-2">1. Add Your Ingredients</h2>
            <span className="text-lg text-center mt-3">Enter items and costs that make up your dish in the <strong>Ingredients</strong> and <strong>Other Supplies</strong> tab.</span>
          </div>

          <div className="flex flex-col justify-center items-center p-3 rounded-2xl hover:text-white hover:bg-primary transition duration-300 ease-out">
            <SquarePercent size={64} />
            <h2 className="text-xl font-bold m-2">2. Set Your Target Margin</h2>
            <span className="text-lg text-center mt-3">In the <strong>Pricing</strong> tab, select all necessary ingredients and other supplies and set your desired target margin. </span>
          </div>

          <div className="flex flex-col justify-center items-center p-3 rounded-2xl hover:text-white hover:bg-primary transition duration-300 ease-out">
            <PhilippinePeso size={64} />
            <h2 className="text-xl font-bold m-2">3. Get Your Price</h2>
            <span className="text-lg text-center mt-3">Instantly see the regular and discounted selling price that you should charge.</span>
          </div>

        </CardContent>

      </Card>
    </div>
  )
}

export default HowItWorks;