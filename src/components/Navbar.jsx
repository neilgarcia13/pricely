import React from 'react';
import { Calculator } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='bg-primary flex items-center gap-2 p-5'>

      <Calculator color='white' size={54}/>
      <h1 className='text-white font-bold text-4xl'>Pricer</h1>

    </div>
  )
}

export default Navbar;