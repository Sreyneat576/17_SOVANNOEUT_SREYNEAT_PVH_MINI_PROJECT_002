"use client";

export default function OrderedProductsPage({ orders = [] }) {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Ordered products</h1>
        <p className="text-gray-500 text-sm">
          {orders.length} orders from your account.
        </p>
      </div>
      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.orderId}
            className="border border-gray-200 rounded-2xl p-5 bg-white shadow-sm"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-gray-500">ORDER</p>
                <p className="font-medium text-sm">{order.orderId}</p>
              </div>

              <div className="text-right">
                <p className="text-xs text-gray-500">Total</p>
                <p className="font-bold text-lg">
                  ${order.totalAmount?.toFixed(2) || 0}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4 text-sm text-gray-600">
              <div>
                <p className="text-xs text-gray-400">User ID</p>
                <p className="break-all">{order.appUserId}</p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Order date</p>
                <p>{order.orderDate || "No date"}</p>
              </div>
            </div>
            <div className="mt-5 bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 mb-2">ORDER DETAILS</p>
              {order.orderDetailsResponse.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center text-sm"
                >
                  <div>
                    <p className="font-medium">
                      Product: <span className="font-bold">{item.productName || "Product"}</span>
                    </p>
                  </div>

                  <div className="text-gray-600">Qty {item.orderQty}</div>

                  <div className="font-semibold">
                    ${item.price?.toFixed(2) || 0}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {orders.length === 0 && (
          <p className="text-center text-gray-500 mt-10">No orders found</p>
        )}
      </div>
    </div>
  );
}
