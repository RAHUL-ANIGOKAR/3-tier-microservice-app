const ORDER_API = "http://localhost:8082/orders"

export async function placeOrder(orderRequest) {
  const response = await fetch(ORDER_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(orderRequest),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(error || "Order failed")
  }

  return response.json()
}
