"use client";

import { useEffect } from "react";
import { useCart } from "@/store/cartStore";
import { Card, CardBody, Button, Image } from "@heroui/react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { orderProduct } from "@/services/product.service";

export default function CartClient() {
  const { cartItems, removeFromCart, increaseQty, decreaseQty, clearCart } =
    useCart();

  useEffect(() => {
    // setCartFromStorage();
  }, []);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleCheckout = async () => {
    try {
      const orderData = {
        orderDetailRequests: cartItems.map((item) => ({
          productId: item.productId,
          orderQty: item.quantity,
        })),
      };
      const token = null;
      const result = await orderProduct(token, orderData);
      console.log("Order success:", result);
      clearCart();
      alert("Order placed successfully!");
    } catch (error) {
      console.log("Checkout failed:", error);
    }
  };
  return (
    <div className="min-h-screen py-12 px-6 md:px-32 bg-white text-slate-900">
      <div className="w-full mx-auto space-y-8">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold tracking-tight">Your cart</h1>
          <p className="text-sm text-gray-500">
            Cart is store in memory for this visit - refreshing the page for
            cleans it.
          </p>
        </div>
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center border border-gray-200 shadow-sm rounded-2xl justify-center py-10 text-center space-y-4">
            <div className="bg-gray-50 p-8 rounded-full">
              <ShoppingBag size={48} className="text-gray-300" />
            </div>

            <h2 className="text-2xl font-bold">Your cart is empty</h2>

            <p className="text-gray-500 max-w-xs">
              Add products from shop page to see them here.
            </p>

            <Button
              className="bg-[#0e2347] text-white font-bold mt-4"
              radius="full"
              onPress={() => (window.location.href = "/products")}
            >
              Shop products
            </Button>
          </div>
        ) : (
          <>
            <p className="text-sm font-semibold">
              {cartItems.length} products in cart
            </p>
            {cartItems.map((item) => (
              <Card
                key={`${item.productId}-${item.color}-${item.size}`}
                shadow="sm"
                className="border-none bg-white py-2 px-1"
              >
                <CardBody className="flex flex-row items-center gap-6">
                  <div className="bg-gray-50 rounded-xl p-2 flex-shrink-0">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={100}
                      height={100}
                      className="rounded-xl object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold">{item.name}</h3>
                    <p className="text-sm text-gray-500">
                      Color: {item.color} | Size: {item.size}
                    </p>
                    <p className="text-sm text-gray-400">${item.price} each</p>
                  </div>
                  <div className="flex items-center bg-gray-100 rounded-full p-1">
                    <Button
                      isIconOnly
                      size="sm"
                      variant="light"
                      radius="full"
                      onPress={() => decreaseQty(item.productId)}
                    >
                      <Minus size={16} />
                    </Button>

                    <span className="px-4 font-bold text-sm">
                      {item.quantity}
                    </span>

                    <Button
                      isIconOnly
                      size="sm"
                      variant="light"
                      radius="full"
                      onPress={() => increaseQty(item.productId)}
                    >
                      <Plus size={16} />
                    </Button>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-xl font-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>

                    <Button
                      size="sm"
                      variant="light"
                      className="text-red-500 font-bold p-0 h-auto"
                      onPress={() => removeFromCart(item.productId)}
                    >
                      Remove
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
            <Card shadow="sm" className="border-none p-4">
              <CardBody className="space-y-6">
                <div className="flex justify-between items-center">
                  <h4 className="text-xl font-bold">Subtotal</h4>
                  <span className="text-2xl font-bold">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    onPress={handleCheckout}
                    className="bg-[#0e2347] text-white font-bold h-10"
                    radius="full"
                  >
                    Checkout
                  </Button>

                  <Button
                    variant="flat"
                    className="bg-gray-100 font-bold text-slate-600 h-10"
                    radius="full"
                    onPress={clearCart}
                  >
                    Clear cart
                  </Button>
                </div>
              </CardBody>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
