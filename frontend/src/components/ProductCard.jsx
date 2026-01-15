import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"
import { useNavigate } from "react-router-dom"

export default function ProductCard({ product }) {
  const { user } = useAuth()
  const { addToCart } = useCart()
  const navigate = useNavigate()

  const handleAddToCart = () => {
    if (!user) {
      alert("Please login to add items to cart")
      navigate("/login")
      return
    }

    addToCart(product)
  }

  return (
    <div
      className="card product-card shadow-sm h-100 border-0"
      style={{ transition: "all 0.3s ease" }}
    >
      {/* Image */}
      <div
        className="d-flex justify-content-center align-items-center bg-light"
        style={{ height: "180px", overflow: "hidden" }}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-image"
          style={{
            maxHeight: "150px",
            transition: "transform 0.3s ease"
          }}
          onError={(e) => {
            e.target.src = "/images/products/placeholder.jpg"
          }}
        />
      </div>

      {/* Content */}
      <div className="card-body d-flex flex-column">
        <h6 className="fw-bold mb-1">{product.name}</h6>

        <p className="text-success fw-bold mb-3">
          ₹{product.price}
        </p>

        <button
          className="btn btn-warning fw-bold mt-auto"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
