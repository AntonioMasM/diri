import {
  useState,
  useContext,
  type MouseEventHandler,
  type FormEvent,
} from "react";

import type { MenuItem } from "../entities/entities";
import { FoodItemsContext } from "../context/FoodContext";

interface FoodOrderProps {
  food: MenuItem;
  onReturnToMenu: MouseEventHandler<HTMLButtonElement> | undefined;
}

function FoodOrder(props: FoodOrderProps) {
  const [quantity, setQuantity] = useState(1);
  const [orderSent, setOrderSent] = useState(false);

  const context = useContext(FoodItemsContext);

  if (!context) {
    throw new Error("FoodOrder necesita estar dentro de FoodItemsContext");
  }

  const { setMenuItems } = context;

  const totalPrice = quantity * props.food.price;

  const validQuantity =
    Number.isInteger(quantity) &&
    quantity > 0 &&
    quantity <= props.food.quantity;

  function handleSendOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validQuantity || orderSent) {
      return;
    }

    setMenuItems((previousItems) =>
      previousItems.map((item) => {
        if (item.id === props.food.id && quantity <= item.quantity) {
          return {
            ...item,
            quantity: item.quantity - quantity,
          };
        }

        return item;
      })
    );

    setOrderSent(true);
  }

  return (
    <div className="foodOrder">
      <h4 className="foodTitle">{props.food.name}</h4>

      <img
        className="orderImg"
        src={`${import.meta.env.BASE_URL}images/${props.food.image}`}
        alt={props.food.name}
      />

      <form className="orderForm" onSubmit={handleSendOrder}>
        <p>{props.food.desc}</p>

        <p className="foodPrice">{totalPrice}€</p>

        <label>
          Cantidad
          <input
            type="number"
            min={1}
            max={props.food.quantity}
            step={1}
            value={quantity}
            onChange={(event) =>
              setQuantity(Number(event.target.value))
            }
            disabled={orderSent}
            required
          />
        </label>

        <input
          type="text"
          placeholder="Nombre"
          aria-label="Nombre"
          disabled={orderSent}
          required
        />

        <input
          type="tel"
          placeholder="Teléfono"
          aria-label="Teléfono"
          disabled={orderSent}
          required
        />

        <div className="orderButtons">
          <button
            type="submit"
            className="sendButton"
            disabled={orderSent || !validQuantity}
          >
            Enviar pedido
          </button>

          <button
            type="button"
            className="returnButton"
            onClick={props.onReturnToMenu}
          >
            Volver al menú
          </button>
        </div>

        {orderSent && (
          <p className="confirmation" role="status">
            Pedido enviado. Pago en efectivo al recoger.
          </p>
        )}
      </form>
    </div>
  );
}

export default FoodOrder;