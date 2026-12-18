import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { CartProvider, useCart } from "../context/CartContext";

function CartHarness() {
  const { cartItems, totalItems, totalPrice, addToCart, updateQuantity, removeFromCart, clearCart } =
    useCart();

  return (
    <div>
      <span data-testid="total-items">{totalItems}</span>
      <span data-testid="total-price">{totalPrice}</span>
      <span data-testid="items-count">{cartItems.length}</span>
      <span data-testid="first-image">{cartItems[0]?.image || ""}</span>
      <button
        type="button"
        onClick={() =>
          addToCart({
            dishId: "bowl_acai",
            title: "Bowl de Açaí",
            price: 22000,
            image: "https://example.com/acai.jpg",
          })
        }
      >
        Add
      </button>
      <button
        type="button"
        onClick={() =>
          addToCart(
            {
              dishId: "bowl_acai",
              title: "Bowl de Açaí",
              price: 22000,
              image: "https://example.com/acai.jpg",
            },
            3
          )
        }
      >
        Add3
      </button>
      <button type="button" onClick={() => updateQuantity("bowl_acai", -1)}>
        Dec
      </button>
      <button type="button" onClick={() => removeFromCart("bowl_acai")}>
        Remove
      </button>
      <button type="button" onClick={clearCart}>
        Clear
      </button>
    </div>
  );
}

describe("CartContext", () => {
  it("adds single and multi-quantity items, preserves image, persists, and clears", async () => {
    const user = userEvent.setup();
    render(
      <CartProvider>
        <CartHarness />
      </CartProvider>
    );

    await user.click(screen.getByText("Add3"));
    expect(screen.getByTestId("total-items")).toHaveTextContent("3");
    expect(screen.getByTestId("total-price")).toHaveTextContent("66000");
    expect(screen.getByTestId("first-image")).toHaveTextContent("https://example.com/acai.jpg");

    await user.click(screen.getByText("Add"));
    expect(screen.getByTestId("total-items")).toHaveTextContent("4");

    const stored = JSON.parse(localStorage.getItem("flore_cart_v1"));
    expect(stored).toHaveLength(1);
    expect(stored[0].quantity).toBe(4);
    expect(stored[0].image).toBe("https://example.com/acai.jpg");

    await user.click(screen.getByText("Dec"));
    expect(screen.getByTestId("total-items")).toHaveTextContent("3");

    await user.click(screen.getByText("Remove"));
    expect(screen.getByTestId("items-count")).toHaveTextContent("0");

    await user.click(screen.getByText("Add"));
    await user.click(screen.getByText("Clear"));
    expect(screen.getByTestId("total-items")).toHaveTextContent("0");
  });
});
