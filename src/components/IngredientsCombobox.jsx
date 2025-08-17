"use client"

import { useState } from "react"
import { Check, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const IngredientsCombobox = ({
  ingredients, 
  value, onValueChange, 
  setUnitValue,setUnitCost }) => {

  const [open, setOpen] = useState(false);

  const handleAutofill = (ingredient) => {
  
    setUnitValue(ingredient.unitValue);
    setUnitCost(ingredient.unitCost);

  };

  
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          required
          className="w-full mb-8 justify-between"
        >
          {value || "Select ingredient..."}
          <ChevronDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search ingredient..." className="h-9" />
          <CommandList>
            <CommandEmpty>No ingredient found.</CommandEmpty>
            <CommandGroup required>
              {ingredients.map((ingredient) => (
                <CommandItem
                  key={ingredient.ingredientId}
                  value={ingredient.ingredientName}
                  onSelect={(selectedValue) => {
                    onValueChange(selectedValue);
                    setOpen(false);
                    setUnitValue(ingredient.ingredientUnitValue);
                    setUnitCost(ingredient.ingredientUnitCost);
                  }}
                >
                  {ingredient.ingredientName}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === ingredient.ingredientName ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )

}

export default IngredientsCombobox