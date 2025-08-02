import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator
} from "@/components/ui/command";

import { 
  ShoppingBasket, 
  Container, 
  SquarePercent, 
  SquareKanban, 
  Banknote 
} from "lucide-react";

const Sidebar = () => {
  return (
    <div className="w-[200px] h-[100vh] hidden sm:block">
      <Command className='bg-[#f5f8fb]'>
        <CommandList>
            <CommandGroup heading="Suggestions">
              <CommandItem 
                className='cursor-pointer'><ShoppingBasket />
                Ingredients
              </CommandItem>
              <CommandItem 
                className='cursor-pointer'><Container />
                Other Supplies
              </CommandItem>
              <CommandItem 
                className='cursor-pointer'><SquarePercent />
                Pricing
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Settings">
              <CommandItem 
                className='cursor-pointer'><Banknote />
                OPEX
              </CommandItem>
              <CommandItem 
                className='cursor-pointer'><SquareKanban />
                Summary
              </CommandItem>
            </CommandGroup>
        </CommandList>
      </Command>
    </div>
  )
}

export default Sidebar;