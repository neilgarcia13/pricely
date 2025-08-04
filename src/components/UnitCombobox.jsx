"use client"

import * as React from "react"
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



const units = [
  {
    value: "g",
    label: "g",
  },
  {
    value: "kg",
    label: "kg",
  },
  {
    value: "oz",
    label: "oz", 
  },
  {
    value: "lbs",
    label: "lbs",
  },
  {
    value: "mg",
    label: "mg",

    value: "mL",
    label: "mL",

    value: "L",
    label: "L",

    value: "piece",
    label: "piece"
  }
]

const UnitCombobox = () => {

  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[120px] mb-8 justify-between"
        >
          {value
            ? units.find((unit) => unit.value === value)?.label
            : "Select unit..."}
          <ChevronDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search unit..." className="h-9" />
          <CommandList>
            <CommandEmpty>No unit found.</CommandEmpty>
            <CommandGroup>
              {units.map((unit) => (
                <CommandItem
                  key={unit.value}
                  value={unit.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  {unit.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === unit.value ? "opacity-100" : "opacity-0"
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

export default UnitCombobox;

