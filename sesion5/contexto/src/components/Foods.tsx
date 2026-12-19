import { useState, useContext } from "react";
import FoodOrder from "./FoodOrder";
import { FoodItemsContext } from "../context/FoodContext";

function Foods() {
  const [selectedFoodId, setSelectedFoodId] = useState<number | null>(null);

  const context = useContext(FoodItemsContext);

  if (!context) {
    throw new Error("Foods necesita estar dentro de FoodItemsContext");
  }

  const { menuItems } = context;

  const selectedFood = menuItems.find(
    (item) => item.id === selectedFoodId
  );

  if (selectedFood) {
    return (
      <FoodOrder
        food={selectedFood}
        onReturnToMenu={() => setSelectedFoodId(null)}
      />
    );
  }

  return (
    <>
      <h4 className="foodTitle">Carta</h4>

      <p>Pulsa sobre cada producto para pedirlo</p>

      <ul className="ulFoods">
        {menuItems.map((item) => {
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
                  src={`${import.meta.env.BASE_URL}images/${item.image}`}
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