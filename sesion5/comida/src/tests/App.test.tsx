import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

describe("Aplicación de comida rápida", () => {
  it("muestra cuatro productos con sus nombres y stocks", () => {
    render(<App />);

    const list = screen.getByRole("list");

    const products = within(list).getAllByRole("listitem");

    expect(products).toHaveLength(4);

    expect(
      screen.getByText("Hamburguesa de Pollo")
    ).toBeInTheDocument();

    expect(screen.getByText("#40")).toBeInTheDocument();

    expect(
      screen.getByText("Patatas Fritas")
    ).toBeInTheDocument();

    expect(screen.getByText("#50")).toBeInTheDocument();
  });

  it("muestra cuatro productos y sus precios al abrir la carta", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: "Pedir Comida" })
    );

    const list = await screen.findByRole("list");

    const products = within(list).getAllByRole("listitem");

    expect(products).toHaveLength(4);

    expect(screen.getByText("24€")).toBeInTheDocument();

    expect(screen.getByText("22€")).toBeInTheDocument();

    expect(screen.getByText("5€")).toBeInTheDocument();

    expect(screen.getByText("4€")).toBeInTheDocument();
  });

  it("actualiza el precio al modificar la cantidad del pedido", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: "Pedir Comida" })
    );

    const food = await screen.findByRole("button", {
      name: /Hamburguesa de Pollo/i,
    });

    await user.click(food);

    expect(screen.getByText("24€")).toBeInTheDocument();

    const quantity = screen.getByRole("spinbutton", {
      name: "Cantidad",
    });

    await user.clear(quantity);

    await user.type(quantity, "5");

    expect(quantity).toHaveValue(5);

    expect(screen.getByText("120€")).toBeInTheDocument();
  });
});