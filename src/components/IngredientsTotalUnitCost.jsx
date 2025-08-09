import { useEffect, useState } from "react";

const IngredientsTotalUnitCost = ({ ingredients }) => {

  const [ingredientsTotalUnitCost, setIngredientsTotalUnitCost] = useState('');

  const total = ingredients.reduce((sum, ingredient) => sum + ingredient.unitCost, 0);

  useEffect(() => {
    setIngredientsTotalUnitCost(total);
  }, [total, setIngredientsTotalUnitCost]);

  return (
    <>
      <p className="text-right text-sm font-bold mr-5 mt-5">Ingredients' Total Unit Cost: ₱{total.toFixed(2)}</p>
    </>
  )
}

export default IngredientsTotalUnitCost;