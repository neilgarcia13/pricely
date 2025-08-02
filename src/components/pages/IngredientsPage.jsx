import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import IngredientsTable from "../IngredientsTable";

const IngredientsPage = () => {
  return (

    <div>

      <Card className='mt-5 w-full'>

        <CardHeader>
          <CardTitle className='text-3xl'>Ingredients Table</CardTitle>
          <CardDescription className='text-[16px]'>See all of your ingredients info here.</CardDescription>
        </CardHeader>

        <CardContent>

          <IngredientsTable />

        </CardContent>
      
      </Card>
    </div>
    
  )
}

export default IngredientsPage