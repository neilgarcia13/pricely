import pricelyLogo from '../assets/images/pricely-logo.png';

const Footer = () => {
  return (
    <div>
      <footer className="bg-sidebar flex justify-center items-center gap-2 mt-3 p-3">

        <div className='flex justify-center font-extrabold items-center gap-1'>
          <img src={pricelyLogo} alt="Pricely!" className='w-[24px]' />
          <span> Pricely!</span>
        </div>

        <p>|</p>

        <div>
          <span>&copy; 2025 All rights reserved. </span> 
        </div>

      </footer>
    </div>
  )
}

export default Footer;