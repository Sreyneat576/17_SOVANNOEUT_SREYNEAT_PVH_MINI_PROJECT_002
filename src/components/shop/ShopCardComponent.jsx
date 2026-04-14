"use client";
import Link from "next/link";
import Image from "next/image";
import { StarRow } from "../ProductCardComponent";
import { useState } from "react";

const categoryTone = {
  Skincare: "bg-sky-50 text-sky-800",
  Makeup: "bg-violet-50 text-violet-800",
  Fragrance: "bg-amber-50 text-amber-900",
  Haircare: "bg-emerald-50 text-emerald-900",
};

function badgeClass(label) {
  return categoryTone[label] ?? "bg-indigo-50 text-indigo-800";
}

const btnClass =
  "mt-2 block w-full rounded-xl border border-gray-900 bg-gray-900 py-2.5 text-center text-sm font-medium text-white transition hover:bg-gray-800";

export default function ShopCardComponent({ products, categories }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState(300);
  const [activePriceFilter, setActivePriceFilter] = useState("All prices");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const prices = ["Under $50", "Under $100", "Under $150", "All prices"];

  const getValidImageUrl = (url) => {
    if (!url || typeof url !== "string") return null;
    if (url.startsWith("data:image/")) return url;
    if (url.startsWith("http") || url.startsWith("/")) return url;
    return null;
  };

  const filteredProducts = products?.filter((pro) => {
    const matchesSearch = pro.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesSlider = pro.price <= priceRange;

    let matchesQuickPrice = true;
    if (activePriceFilter === "Under $50") matchesQuickPrice = pro.price <= 50;
    else if (activePriceFilter === "Under $100")
      matchesQuickPrice = pro.price <= 100;
    else if (activePriceFilter === "Under $150")
      matchesQuickPrice = pro.price <= 150;
    else if (activePriceFilter === "All prices")
      matchesQuickPrice = pro.price < 300;

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(pro.categoryId);

    return (
      matchesSearch && matchesSlider && matchesQuickPrice && matchesCategory
    );
  });

  return (
    <div className="w-full m-auto max-w-7xl py-16 lg:py-20">
      <div className="flex  mb-6">
        <div className="items-center gap-4">
          <h1 className="text-4xl text-black">Luxury beauty products</h1>
          <p>Use the filters to narrow by price and brand.</p>
        </div>
        <div className="flex-shrink-0 ml-auto">
          <input
            className=" border-1 rounded-lg p-2 border-gray-300 focus:ring-2 focus:ring-lime-400 focus:outline-none focus:border-lime-400 transition"
            type="text"
            placeholder="Search by product name...."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-start gap-4 text-sm text-gray-500">
        <div className="flex w-80 h-fit flex-col gap-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm text-gray-800">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">Filters</span>
            <button
              onClick={() => {
                setSearchQuery("");
                setPriceRange(300);
                setActivePriceFilter("All");
                setSelectedCategories([]);
              }}
              className="rounded-full bg-gray-100 px-4 py-1.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-200"
            >
              Reset filters
            </button>
          </div>

          <div className="space-y-4">
            <p className="text-[11px] font-bold tracking-wider text-gray-500">
              PRICE RANGE
            </p>
            <div className="space-y-3">
              <p className="text-lg font-bold">$0 - ${priceRange}</p>
              <input
                type="range"
                className="h-1.5 w-full cursor-pointer appearance-auto rounded-lg bg-gray-200 accent-gray-900"
                min="0"
                max="300"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
              />
              <div className="flex justify-between text-sm font-medium text-gray-400">
                <span>$0</span>
                <span>$300</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[11px] font-bold tracking-wider text-gray-500">
              QUICK SELECT
            </p>
            <div className="grid grid-cols-2 gap-2">
              {prices.map((price) => (
                <button
                  key={price}
                  onClick={() => {
                    setActivePriceFilter(price);
                    if (price === "Under $50") setPriceRange(50);
                    else if (price === "Under $100") setPriceRange(100);
                    else if (price === "Under $150") setPriceRange(150);
                    else if (price === "All prices") setPriceRange(300);
                  }}
                  className={`rounded-xl py-3 text-sm font-bold transition ${
                    activePriceFilter === price
                      ? "bg-[#11131e] text-white"
                      : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {price}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[11px] font-bold tracking-wider text-gray-500">
              CATEGORIES
            </p>
            {categories.map((cat) => {
              const productCount = products.filter(
                (pro) => pro.categoryId == cat.categoryId,
              ).length;
              return (
                <div key={cat.categoryId} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.categoryId)}
                        onChange={() => {
                          if (selectedCategories.includes(cat.categoryId)) {
                            setSelectedCategories(
                              selectedCategories.filter(
                                (id) => id !== cat.categoryId,
                              ),
                            );
                          } else {
                            setSelectedCategories([
                              ...selectedCategories,
                              cat.categoryId,
                            ]);
                          }
                        }}
                        className="h-5 w-5 rounded border-gray-300 accent-gray-900"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        {cat.name}
                      </span>
                    </label>
                    <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-bold text-gray-400">
                      {productCount}
                    </span>
                  </div>
                </div>
              );
            })}

            <p className="text-xs text-gray-400 pt-2">
              Select none to include all categories.
            </p>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts?.length > 0 ? (
            filteredProducts.map((pro) => {
              const category = categories?.find(
                (cat) => cat.categoryId === pro.categoryId,
              );
              const validSrc = getValidImageUrl(pro.imageUrl);
              return (
                <article
                  key={pro.productId}
                  className="h-fit group w-full flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative aspect-square overflow-hidden">
                    {validSrc ? (
                      <Image
                        src={validSrc}
                        alt="image"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        className={`object-cover`}
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center bg-linear-to-br from-gray-100 to-lime-50/30 text-gray-400">
                        ◇
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div>
                      <h3 className="font-semibold leading-snug text-gray-900">
                        {pro.name}
                      </h3>
                      <p className="mt-1 min-h-10 line-clamp-2 text-sm leading-5 text-gray-500">
                        {pro.description}
                      </p>
                    </div>
                    <StarRow />
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-2">
                      <p className="text-xl font-semibold tabular-nums text-gray-900">
                        ${pro.price}
                      </p>
                      <span
                        key={category?.id}
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${badgeClass(category?.name)}`}
                      >
                        {category?.name}
                      </span>
                    </div>
                    <Link href={`/products/${pro.productId}`} className={`${btnClass}`}>
                      View Product
                    </Link>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="col-span-full mt-4 h-fit flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-200 py-24 text-center">
              <h3 className="text-xl font-bold text-gray-900">
                No products match these filters
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Try raising the price limit or clearing category filters.
              </p>

              <button
                onClick={() => {
                  setSearchQuery("");
                  setPriceRange(300);
                  setActivePriceFilter("All");
                  setSelectedCategories([]);
                }}
                className="mt-8 rounded-full bg-[#11131e] px-8 py-3 text-sm font-semibold text-white transition hover:bg-black"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
