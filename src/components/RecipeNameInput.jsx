import React from 'react';
import { Input } from '@/components/ui/input';

const RecipeNameInput = () => {
  return (
    <div className='mt-5 flex items-center gap-3 pl-5'>
      <h1>Recipe Name: </h1>
      <Input className='max-w-xl p-3'></Input>
    </div>
  )
}

export default RecipeNameInput;