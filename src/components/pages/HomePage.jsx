import Hero from "../Hero";
import HowItWorks from "../HowItWorks";

const HomePage = ({recipeName, setRecipeName}) => {

  return (
    <div>
      <Hero recipeName={recipeName} setRecipeName={setRecipeName} />
      <HowItWorks />
    </div>
  )
}

export default HomePage;
