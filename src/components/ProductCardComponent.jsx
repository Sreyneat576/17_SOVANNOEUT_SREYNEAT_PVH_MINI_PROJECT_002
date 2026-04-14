"use client";

import Image from "next/image";
import Link from "next/link";
import ButtonAddComponent from "./ButtonAddComponent";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";
export function StarRow({ rating = 4.8 }) {
  return (
    <p
      className="flex items-center gap-0.5 text-amber-400"
      aria-label={`${rating} stars`}
    >
      <span className="text-sm">★★★★★</span>
      <span className="ml-1 text-xs tabular-nums text-gray-500">{rating}</span>
    </p>
  );
}

export default function ProductCardComponent({
  product,
  showActions = false,
  onEdit,
  onDelete,
}) {
  const { productId, name, price, imageUrl } = product;

  const getValidImageUrl = (url) => {
    if (!url || typeof url !== "string") return null;
    if (url.startsWith("data:image/")) return url;
    if (url.startsWith("http") || url.startsWith("/")) return url;
    return null;
  };

  const validSrc = getValidImageUrl(imageUrl);
  return (
    <article className="group relative rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md">
      {showActions && (
        <div className="absolute top-3 right-3 z-10">
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Button
                isIconOnly
                variant="light"
                className="bg-white/90 border border-gray-300 shadow-sm rounded-full w-8 h-8 min-w-8"
              >
                <span className="font-bold text-gray-600 mb-1">...</span>
              </Button>
            </DropdownTrigger>
            <DropdownMenu aria-label="Product Actions">
              <DropdownItem
                key="edit"
                onClick={() => onEdit?.(product)}
                startContent={
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-square-pen-icon lucide-square-pen"
                    >
                      <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
                    </svg>
                  </span>
                }
              >
                Edit
              </DropdownItem>
              <DropdownItem
                key="delete"
                onClick={() => onDelete?.(product.productId)}
                startContent={
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-trash2-icon lucide-trash-2"
                    >
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                      <path d="M3 6h18" />
                      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </span>
                }
              >
                Delete
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      )}
      <Link href={`/products/${productId}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
          {validSrc ? (
            <Image
              src={validSrc}
              alt=""
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover border border-gray-100 rounded-2xl transition group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-linear-to-br from-gray-100 to-lime-50/30 text-gray-400">
              ◇
            </div>
          )}
        </div>
      </Link>
      <div className="relative mt-4 pr-14">
        <StarRow />
        <Link href={`/products/${productId}`}>
          <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900 hover:text-lime-700">
            {name}
          </h3>
        </Link>
        <p className="mt-2 text-base font-semibold tabular-nums text-gray-900">
          ${price}
        </p>
      </div>
      <div className="absolute bottom-4 right-4">
        <ButtonAddComponent productId={productId} product={product}/>
      </div>
    </article>
  );
}
