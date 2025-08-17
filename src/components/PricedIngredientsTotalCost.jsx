import { useEffect, useState } from "react";

const PricedIngredientsTotalCost = ({ pricedIngredients }) => {

  const [pricedIngredientsTotalCost, setPricedIngredientsTotalCost] = useState('');

  const total = pricedIngredients.reduce((sum, pricedIngredient) => sum + pricedIngredient.cost, 0);

  useEffect(() => {
    setPricedIngredientsTotalCost(total);
  }, [total, setPricedIngredientsTotalCost]);

  return (
    <>
      <p className="text-right text-sm font-bold mr-5 mt-5">Priced Ingredients' Total Cost: ₱{total.toFixed(2)}</p>
    </>
  )
}

export default PricedIngredientsTotalCost