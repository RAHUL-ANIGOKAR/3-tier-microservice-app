import { useEffect, useState } from "react"
import { getAllProducts } from "../api/productApi"
import ProductCard from "../components/ProductCard"

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  useEffect(() => {
    getAllProducts()
      .then(data => setProducts(data))
      .finally(() => setLoading(false))
  }, [])

  // 🔍 Filter products by search text
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[60vh] flex items-center justify-center">
        
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

        {/* Content Layer (IMPORTANT: z-10) */}
        <div className="relative z-10 w-full max-w-4xl px-6 text-center">
          <h1 className="text-5xl font-extrabold text-white mb-4">
            Discover Amazing Products
          </h1>

          <p className="text-lg text-white/90 mb-8">
            High quality items at the best price
          </p>

          {/* Search Bar */}
          <input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="
    w-full max-w-md mx-auto
    rounded-full px-5 py-3
    text-sm text-gray-800
    shadow-md
    focus:outline-none
    focus:ring-2 focus:ring-white/60
  "
/>
    
        </div>
      </section>

      {/* ================= PRODUCT LIST ================= */}
      <section className="p-8 bg-gray-100 min-h-screen">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Products
        </h2>

        {loading ? (
          <p>Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <p className="text-gray-500">No products found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
