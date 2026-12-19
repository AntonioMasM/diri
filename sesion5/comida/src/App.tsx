import "./App.css";
import { useState, lazy, Suspense } from "react";
import type { MenuItem } from "./entities/entities";

const Foods = lazy(() => import("./components/Foods"));

function App() {
  const [isChooseFoodPage, setIsChooseFoodPage] = useState(false);

  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: 1,
      name: "Hamburguesa de Pollo",
      quantity: 40,
      desc: "Hamburguesa de pollo frito - lechuga, tomate, queso y mayonesa",
      price: 24,
      image: "cb.jpg",
    },
    {
      id: 2,
      name: "Hamburguesa Vegetariana",
      quantity: 30,
      desc: "Hamburguesa verde - lechuga, tomate, queso vegano y mayonesa",
      price: 22,
      image: "vb.jpg",
    },
    {
      id: 3,
      name: "Patatas Fritas",
      quantity: 50,
      desc: "Patatas fritas",
      price: 5,
      image: "chips.jpg",
    },
    {
      id: 4,
      name: "Helado",
      quantity: 30,
      desc: "Helado de sabores",
      price: 4,
      image: "ic.jpg",
    },
  ]);

  function handleQuantityUpdated(id: number, quantity: number) {
    setMenuItems((previousItems) =>
      previousItems.map((item) => {
        if (
          item.id === id &&
          Number.isInteger(quantity) &&
          quantity > 0 &&
          quantity <= item.quantity
        ) {
          return {
            ...item,
            quantity: item.quantity - quantity,
          };
        }

        return item;
      }),
    );
  }

  return (
    <div className="App">
      <button
        className="toggleButton"
        onClick={() => setIsChooseFoodPage(!isChooseFoodPage)}
      >
        {isChooseFoodPage ? "Disponibilidad" : "Pedir Comida"}
      </button>

      <h3 className="title">Comida Rápida Online</h3>

      {!isChooseFoodPage && (
        <>
          <h4 className="subTitle">Menús</h4>

          <ul className="ulApp">
            {menuItems.map((item) => {
              return (
                <li key={item.id} className="liApp">
                  <p>{item.name}</p>
                  <p>#{item.quantity}</p>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {isChooseFoodPage && (
        <Suspense fallback={<p>Cargando carta...</p>}>
          <Foods
            foodItems={menuItems}
            onQuantityUpdated={handleQuantityUpdated}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
