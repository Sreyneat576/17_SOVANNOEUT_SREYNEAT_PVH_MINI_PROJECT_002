"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { StarRow } from "@/components/ProductCardComponent";
import Link from "next/link";
import { useCart } from "@/store/cartStore";

export default function ProductDetailPage({ products, productByCategory }) {
  const product = products;
  const productCategory = productByCategory;
  const addToCart = useCart((state) => state.addToCart);
  const getValidImageUrl = (url) => {
    if (!url || typeof url !== "string") return "/placeholder.png";
    if (
      url.startsWith("data:image/") ||
      url.startsWith("http") ||
      url.startsWith("/")
    ) {
      return url;
    }
    return "/placeholder.png";
  };

  const [selectedImage, setSelectedImage] = useState(
    getValidImageUrl(product?.imageUrl),
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState();
  const [selectedSize, setSelectedSize] = useState();

  useEffect(() => {
    if (product?.imageUrl) {
      setSelectedImage(getValidImageUrl(product.imageUrl));
    }
  }, [product]);

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-gray-500">
          Loading product details...
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:py-20">
      <nav className="mb-8 text-sm text-gray-500">
        <Link href={"/"}>Home / </Link>
        <Link href={"/products"}>Products / </Link>
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-20 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="relative aspect-square w-full h-fit overflow-hidden rounded-lg border-2 border-gray-200 bg-[#f8f9fa]">
            <Image
              src={selectedImage}
              alt={product.name || "Product image"}
              fill
              quality={90}
              className="object-cover"
            />
          </div>
          <div className="flex gap-4">
            {productCategory?.map((item, index) => (
              <button
                key={index}
                onClick={() =>
                  setSelectedImage(getValidImageUrl(item.imageUrl))
                }
                className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 transition-all ${
                  selectedImage === item.imageUrl
                    ? "border-blue-600 shadow-md"
                    : "border-gray-100 opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={getValidImageUrl(item.imageUrl)}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover p-1"
                  unoptimized={true}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <p className="text-3xl font-bold text-gray-900">{product.name}</p>
              <StarRow />
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-2xl font-bold text-[#1e2a5e]">
                ${Number(product.price || 0).toFixed(2)}
              </span>
              <span className="text-xl text-gray-400 line-through">
                $114.00
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="mb-2 text-small font-bold text-gray-900">
                Choose a color
              </p>
              <div className="flex gap-3">
                {product.colors?.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-full px-8 py-2.5 text-sm font-semibold capitalize transition ${
                      selectedColor === color
                        ? "bg-emerald-400 text-white shadow-lg"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-bold text-gray-900">
                Choose a size
              </p>
              <div className="flex gap-4">
                {product.sizes?.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-sm font-bold uppercase transition ${
                      selectedSize === size
                        ? "border-blue-600 text-blue-600 bg-blue-50/50"
                        : "border-gray-200 text-gray-400 hover:border-gray-300"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-gray-600">
              {product.description ||
                "No description available for this product."}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex px-8 py-1 items-center rounded-full border border-gray-200 bg-gray-50">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-lg font-medium text-gray-500 hover:text-gray-900"
              >
                −
              </button>
              <span className="min-w-[40px] text-center text-sm font-bold">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="text-lg font-medium text-gray-500 hover:text-gray-900"
              >
                +
              </button>
            </div>
            <button
              onClick={() =>
                addToCart({
                  productId: product.productId,
                  name: product.name,
                  price: product.price,
                  imageUrl: selectedImage,
                  color: selectedColor,
                  size: selectedSize,
                  quantity: quantity,
                })
              }
              className="rounded-full bg-[#0d1751] px-5 py-2 font-semibold text-white shadow-xl transition cursor-pointer"
            >
              🛍️ Add to cart
            </button>
          </div>

          <div className="mt-4 flex items-center gap-5 rounded-3xl border border-gray-100 bg-gray-50/30 p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-corner-down-left-icon lucide-corner-down-left"
              >
                <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                <path d="m9 10-5 5 5 5" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-gray-900">Free 30-day returns</p>
              <p className="text-sm text-gray-500">
                See return policy details in cart.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
