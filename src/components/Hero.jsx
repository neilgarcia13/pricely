import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { NavLink } from "react-router-dom";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";


const Hero = ({recipeName, setRecipeName}) => {

  return (
    <div className="mx-5">
      <Card className='my-5 px-16 py-8'>

        <CardHeader>
          <CardTitle className='text-3xl text-center m-3 sm:text-4xl md:text-5xl'>
            Cook, Calculate, Profit.
          </CardTitle>

          <CardDescription className='text-lg sm:text-xl md:text-2xl text-center mb-5'>
            From kitchen costs to selling price -- an app where you can compute regular and discounted prices based on ingredients and other supplies costs for your food business, made easy.
          </CardDescription>
        </CardHeader>

        <CardContent>

          <div>  

            <p className="text-lg md:text-xl text-center font-bold mb-5"> What recipe are you trying to sell? Name it below.</p>

            <div className="flex gap-5 justify-center items-center">

              <Input 
                className="max-w-80 shrink-0 p-3" placeholder="Enter recipe name..."
                value={recipeName}
                onChange={(e) => setRecipeName(e.target.value)}
              />

              <NavLink to='/ingredients'>
                <Button className="text-[16px] cursor-pointer">Get Started!</Button>
              </NavLink>
            
            </div>

          </div>

        </CardContent>
        
      </Card>
    </div>
  )

}

export default Hero;