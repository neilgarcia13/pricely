import { useEffect, useState } from "react";

const OtherSuppliesTotalUnitCost = ({ supplies }) => {

  const [suppliesTotalUnitCost, setSuppliesTotalUnitCost] = useState('');

  const total = supplies.reduce((sum, ingredient) => sum + ingredient.unitCost, 0);

  useEffect(() => {
    setSuppliesTotalUnitCost(total);
  }, [total, setSuppliesTotalUnitCost]);

  return (
    <>
      <p className="text-right text-sm font-bold mr-5 mt-5">Other Supplies' Total Unit Cost: ₱{total.toFixed(2)}</p>
    </>
  )
}

export default OtherSuppliesTotalUnitCost