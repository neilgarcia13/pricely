import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Hero from "../Hero";
import HowItWorks from "../HowItWorks";

const HomePage = ({recipeName, setRecipeName}) => {

  return (

    <div>
      <Hero recipeName={recipeName} setRecipeName={setRecipeName} />
      <HowItWorks />
    </div>
    
  )
}

export default HomePage
