import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import pricelyLogo from '../assets/images/pricely-logo.png';
import { Divide as Hamburger } from 'hamburger-react'

const Navbar = () => {

  const linkClass = ({isActive}) => isActive 
  ? 'bg-primary text-white text-center text-[14px] md:text-lg transition duration-300 hover:bg-primary hover:text-white px-5 py-2 rounded-md' 
  :'text-center text-[14px] md:text-lg transition duration-300 hover:bg-primary hover:text-white px-5 py-2 rounded-md';

  const [open, setOpen] = useState(true);

  return (

    <nav className='bg-primary-foreground sticky top-0 rounded-b-4xl w-full shadow-sm'>

      <div className="flex h-20 items-center justify-between mx-5">

        <div className="flex flex-1 items-center justify-center md:text-2xl md:items-stretch md:justify-start">

          <NavLink className='flex flex-shrink-0 gap-2 items-center mr-4' to='/'>

            <img src={pricelyLogo} alt="Pricely!" className='w-[48px]'/>
            <h1 className='text-lg md:text-2xl font-extrabold'>Pricely!</h1>

          </NavLink>

        </div>

        <div className="ml-auto flex">

          <div className="hidden sm:flex space-x-4 items-center justify-center">

            <NavLink className={ linkClass } to='/'>
              Home
            </NavLink>

            <NavLink className={ linkClass } to='/ingredients'>
              Ingredients
            </NavLink>

            <NavLink className={ linkClass } to='/other-supplies'>
              Other Supplies
            </NavLink>

            <NavLink className={ linkClass } to='/pricing'>
              Pricing
            </NavLink>

          </div>

          <div className="block sm:hidden">

            <Hamburger 
              toggle={setOpen}
              toggled={open}
            />              

          </div>

        </div>

      </div>        

      {open && 
      <div className='sm:hidden bg-white w-screen h-[320px] absolute top-20'>

        <div className='flex flex-col gap-3 justify-center items-center'>
          <NavLink className='py-3 w-screen text-center text-lg transition duration-300 hover:bg-primary hover:text-white rounded' to='/' onClick={() => setOpen(false)}>
            Home
          </NavLink>

          <NavLink className='py-3 w-screen text-center text-lg transition duration-300 hover:bg-primary hover:text-white rounded' to='/ingredients' onClick={() => setOpen(false)}>
            Ingredients
          </NavLink>

          <NavLink className='py-3 w-screen text-center text-lg transition duration-300 hover:bg-primary hover:text-white rounded' to='/other-supplies' onClick={() => setOpen(false)}>
            Other Supplies
          </NavLink>

          <NavLink className='py-3 w-screen text-center text-lg transition duration-300 hover:bg-primary hover:text-white rounded' to='/pricing' onClick={() => setOpen(false)}>
            Pricing
          </NavLink>

        </div>

      </div>}

    </nav>      
      
  )
}

export default Navbar;