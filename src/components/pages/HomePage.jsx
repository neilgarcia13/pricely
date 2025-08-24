import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const HomePage = ({recipeName, setRecipeName}) => {

  return (
    <div className="mx-5">

      <Card className='my-5 px-24 py-8'>

        <CardHeader>
          <CardTitle className='text-5xl text-center m-3'>
            Cook, Calculate, Profit.
          </CardTitle>

          <CardDescription className='text-xl text-center mb-5'>
            From kitchen costs to selling price -- an app where you can compute regular and discounted pricing based on ingredients and other supplies costs for your food business, made easy.
          </CardDescription>
        </CardHeader>

        <CardContent>

          <div>  

            <p className="text-xl text-center font-bold mb-5"> What recipe are you trying to sell? Name it below.</p>

            <div className="flex gap-5 justify-center items-center">
              <Input 
                className="max-w-80 text-xl p-3" placeholder="Enter recipe name..."
                value={recipeName}
                onChange={(e) => setRecipeName(e.target.value)}
              />
              <Button className="text-[16px] cursor-pointer">Get Started!</Button>
            </div>

          </div>

        </CardContent>
        
        </Card>
    </div>
  )
}

export default HomePage
