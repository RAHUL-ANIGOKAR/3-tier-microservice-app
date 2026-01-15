import { useCart } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="flex items-center justify-between border p-4 rounded mb-3">
      <div>
        <h3 className="font-semibold">{item.name}</h3>
        <p>₹{item.price}</p>
      </div>

      <input
        type="number"
        min="1"
        value={item.quantity}
        onChange={(e) => updateQuantity(item.id, +e.target.value)}
        className="w-16 border p-1"
      />

      <button
        onClick={() => removeFromCart(item.id)}
        className="text-red-600"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
