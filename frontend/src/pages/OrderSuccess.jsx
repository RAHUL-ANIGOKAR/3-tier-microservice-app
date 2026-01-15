import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { useCart } from "../context/CartContext"

export default function OrderSuccess() {
  const navigate = useNavigate()
  const { clearCart } = useCart()

  // Safety: ensure cart is empty even if user refreshes
  useEffect(() => {
    clearCart()
  }, [clearCart])

  return (
    <div className="container d-flex justify-content-center align-items-center py-5">
      <div
        className="card shadow-lg text-center p-5"
        style={{ maxWidth: "500px", width: "100%" }}
      >
        <div className="display-4 mb-3">🎉</div>

        <h2 className="fw-bold mb-3 text-success">
          Order Placed Successfully!
        </h2>

        <p className="text-muted mb-4">
          Thank you for your purchase. Your order has been placed and is being
          processed.
        </p>

        <button
          className="btn btn-warning fw-bold px-4 py-2"
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  )
}
