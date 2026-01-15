import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { placeOrder } from "../api/orderApi"
import { useAuth } from "../context/AuthContext"

export default function Checkout() {
  const { cartItems, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const handlePlaceOrder = async () => {
    if (!user) {
      alert("Please login to place order")
      navigate("/login")
      return
    }

    try {
      for (const item of cartItems) {
        await placeOrder({
          productId: item.id,
          quantity: item.quantity,
        })
      }

      clearCart()
      alert("Order placed successfully 🎉")
      navigate("/") // later → order success page
    } catch (error) {
      alert("Order failed: " + error.message)
    }
  }

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Checkout</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              {cartItems.map(item => (
                <div
                  key={item.id}
                  className="d-flex justify-content-between mb-2"
                >
                  <div>
                    <strong>{item.name}</strong>
                    <div className="text-muted">
                      Qty: {item.quantity}
                    </div>
                  </div>
                  <div>
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))}

              <hr />
              <h5 className="text-end">
                Total: <strong>₹{totalAmount}</strong>
              </h5>
            </div>
          </div>

          <button
            className="btn btn-warning w-100 fw-bold py-2"
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </>
      )}
    </div>
  )
}
