import { NavLink } from 'react-router-dom';
import { Calculator } from 'lucide-react';

const Navbar = () => {

  const linkClass = ({isActive}) => isActive 
  ? 'bg-neutral-100 text-neutral-900 transition duration-500 hover:bg-neutral-100 hover:text-neutral-900 rounded-md px-3 py-2' 
  :'bg-neutral-900 text-neutral-100 transition duration-500 hover:bg-neutral-100 hover:text-neutral-900 rounded-md px-3 py-2';

  return (
    <div>

      <nav className='bg-primary-foreground w-full rounded-b-4xl'>

        <div className="flex h-20 items-center justify-between mx-5">

          <div className="flex flex-1 items-center justify-center md:items-stretch md:justify-start">

            <a className="flex flex-shrink-0 gap-2 items-center mr-4">

              <Calculator color='black' size={24}/>
              <h1 className='font-bold text-2xl'>Selling Price Calculator</h1>

            </a>

          </div>

          <div className="md:ml-auto flex">

            <div className="flex space-x-2 items-center justify-center">

              <a href="" className='px-5 py-2 rounded-md transition duration-300 hover:bg-primary hover:text-white'>Home</a>

              <a href="" className='px-5 py-2 rounded-md transition duration-300 hover:bg-primary hover:text-white'>Ingredients</a>

              <a href="" className='px-5 py-2 rounded-md transition duration-300 hover:bg-primary hover:text-white'>Other Supplies</a>

              <a href="" className='px-5 py-2 rounded-md transition duration-300 hover:bg-primary hover:text-white'>Pricing</a>

            </div>

          </div>

        </div>

        

      </nav>
      
    </div>
  )
}

export default Navbar;