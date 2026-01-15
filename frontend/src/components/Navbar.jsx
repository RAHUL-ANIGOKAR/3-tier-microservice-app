import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { useAuth } from "../context/AuthContext"

export default function Navbar() {
  const { cartItems } = useCart()
  const { user, logout } = useAuth()

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow">
      <Link className="navbar-brand fw-bold" to="/">
        🛒 MiniCommerce
      </Link>

      <div className="ms-auto d-flex align-items-center gap-3">
        {!user ? (
          <>
            <Link className="btn btn-outline-light btn-sm" to="/login">
              Login
            </Link>
            <Link className="btn btn-warning btn-sm" to="/register">
              Register
            </Link>
          </>
        ) : (
          <>
            <span className="text-light small">
              Hi, <strong>{user.username}</strong>
            </span>

            <Link
              className="position-relative btn btn-outline-light btn-sm"
              to="/cart"
            >
              🛒 Cart
              {cartItems?.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartItems.length}
                </span>
              )}
            </Link>

            <button
              className="btn btn-danger btn-sm"
              onClick={logout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  )
}
