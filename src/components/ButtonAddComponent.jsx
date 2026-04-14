'use client'

import { useCart } from "@/store/cartStore";
import { Button } from "@heroui/react";
import React from "react";

export default function ButtonAddComponent({product}) {
  const addToCart = useCart((state) => state.addToCart);
  return (
    <Button
      isIconOnly
      aria-label="Add to cart"
      onClick={() => addToCart(product)}
      className={`size-11 rounded-full bg-lime-400 text-xl font-light text-gray-900 shadow-sm transition hover:bg-lime-300 active:scale-95}`}
    >
      +
    </Button>
  );
}
