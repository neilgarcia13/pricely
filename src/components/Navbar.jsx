import React from 'react';
import { Calculator } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='bg-primary flex items-center gap-2 p-4 w-full'>

      <Calculator color='white' size={24}/>
      <h1 className='text-white font-bold text-xl'>PriceChecker ni Neil</h1>

    </div>
  )
}

export default Navbar;