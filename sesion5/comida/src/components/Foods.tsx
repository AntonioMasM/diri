import { useState } from "react";
import type { MenuItem } from "../entities/entities";
import FoodOrder from "./FoodOrder";

interface FoodsProps {
  foodItems: MenuItem[];
  onQuantityUpdated(id: number, quantity: number): void;
}

function Foods(props: FoodsProps) {
  const [selectedFoodId, setSelectedFoodId] = useState<number | null>(null);

  const selectedFood = props.foodItems.find(
    (item) => item.id === selectedFoodId
  );

  if (selectedFood) {
    return (
      <FoodOrder
        food={selectedFood}
        onQuantityUpdated={props.onQuantityUpdated}
        onReturnToMenu={() => setSelectedFoodId(null)}
      />
    );
  }

  return (
    <>
      <h4 className="foodTitle">Carta</h4>

      <p>Pulsa sobre cada producto para pedirlo</p>

      <ul className="ulFoods">
        {props.foodItems.map((item) => {
          return (
            <li key={item.id} className="liFoods">
              <button
                type="button"
                className="foodCard"
                onClick={() => setSelectedFoodId(item.id)}
                disabled={item.quantity === 0}
              >
                <img
                  className="foodImg"
                  src={`/images/${item.image}`}
                  alt={item.name}
                />

                <span className="foodItem">
                  <span className="foodDesc">{item.desc}</span>

                  <span className="foodPrice">{item.price}€</span>

                  {item.quantity === 0 && <span>Agotado</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default Foods;