"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@heroui/react";
import { useCart } from "@/store/cartStore";

const centerLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop", badge: "NEW" },
  { href: "/manage-products", label: "Manage Products" },
  { href: "/orders", label: "Orders" },
];

function CartBagIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
      />
    </svg>
  );
}

function linkActive(pathname, label) {
  if (label === "Home") return pathname === "/";
  if (label === "Shop")
    return pathname === "/products" || pathname.startsWith("/products/");
  if (label === "Manage Products") return pathname === "/manage-products";
  if (label === "Orders") return pathname === "/orders";
  return false;
}

export default function NavbarComponent() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // ✅ FIX: reactive cart state
  const cartItems = useCart((state) => state.cartItems);

  // ✅ calculate total quantity properly
  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 0),
    0,
  );

  const cartLabel =
    totalQuantity > 0
      ? `Shopping cart, ${totalQuantity} items`
      : "Shopping cart";

  const linkClass = (active) =>
    `relative flex items-center rounded-full px-3 py-2 text-sm font-medium transition ${
      active ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/60 backdrop-blur-md">
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between py-3 lg:py-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-lg font-semibold text-gray-900 hover:text-lime-700"
        >
          PurelyStore
        </Link>

        {/* Desktop Menu */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 md:flex gap-2">
          {centerLinks.map(({ href, label, badge }) => {
            const active = linkActive(pathname, label);
            return (
              <Link key={href} href={href} className={linkClass(active)}>
                {badge && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-lime-400 px-1.5 text-[9px] font-bold">
                    {badge}
                  </span>
                )}
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Login/Register */}
          <div className="hidden sm:flex gap-2">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-gray-700"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-sm font-semibold bg-lime-400 rounded-full"
            >
              Register
            </Link>
          </div>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label={cartLabel}
            title={cartLabel}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition ${
              pathname === "/cart"
                ? "bg-lime-400 border-lime-500"
                : "border-gray-300 hover:bg-lime-50"
            }`}
          >
            <CartBagIcon className="h-5 w-5" />

            {/* Badge */}
            <span
              className={`absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-black text-white text-[10px] px-1 ${
                totalQuantity > 0 ? "opacity-100" : "opacity-0"
              }`}
            >
              {totalQuantity > 99 ? "99+" : totalQuantity}
            </span>
          </Link>

          {/* Mobile button */}
          <Button
            isIconOnly
            className="md:hidden border rounded-full"
            onPress={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="flex flex-col p-3 gap-2">
            {centerLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="p-2 rounded hover:bg-gray-100"
              >
                {label}
              </Link>
            ))}

            <Link href="/login" onClick={() => setOpen(false)}>
              Log in
            </Link>

            <Link href="/register" onClick={() => setOpen(false)}>
              Register
            </Link>

            <Link href="/cart" onClick={() => setOpen(false)}>
              Cart ({totalQuantity})
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
