import { NavLink } from 'react-router-dom';
import { Calculator } from 'lucide-react';

const Navbar = () => {

  const linkClass = ({isActive}) => isActive 
  ? 'bg-primary text-white transition duration-300 hover:bg-primary hover:text-white px-5 py-2 rounded-md' 
  :'transition duration-300 hover:bg-primary hover:text-white px-5 py-2 rounded-md';

  return (
    <div>

      <nav className='bg-primary-foreground w-full rounded-b-4xl'>

        <div className="flex h-20 items-center justify-between mx-5">

          <div className="flex flex-1 items-center justify-center md:items-stretch md:justify-start">

            <NavLink className='flex flex-shrink-0 gap-2 items-center mr-4' to='/'>

              <Calculator color='black' size={24}/>
              <h1 className='font-bold text-2xl'>Selling Price Calculator</h1>

            </NavLink>

          </div>

          <div className="md:ml-auto flex">

            <div className="flex space-x-2 items-center justify-center">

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

          </div>

        </div>

        

      </nav>
      
    </div>
  )
}

export default Navbar;