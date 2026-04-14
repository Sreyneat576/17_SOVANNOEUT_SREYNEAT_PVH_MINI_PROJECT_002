import { getAllProducts } from "@/services/product.service";
import ShopCardComponent from "../../../components/shop/ShopCardComponent";
import React from "react";
import { getAllCategories } from "@/services/category.service";
import { auth } from "@/app/auth";

export default async function Page() {
  const session = await auth();
  const token = session?.user?.accessToken;
  let products = [];
  let categories = [];
  if (token) {
    products = await getAllProducts(token);
    categories = await getAllCategories(token);
  } else {
    console.log("No token found, skipping product fetch.");
  }
  return (
    <div>
      <ShopCardComponent products={products} categories={categories} />
    </div>
  );
}
