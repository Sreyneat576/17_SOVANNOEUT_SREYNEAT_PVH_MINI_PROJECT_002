import { auth } from '@/app/auth';
import ManageProductComponent from '@/components/ManageProductComponent'
import { getAllCategories } from '@/services/category.service';
import { getAllProducts } from '@/services/product.service';
import React from 'react'

export default async function page() {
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
        <ManageProductComponent token={token} products={products} categories={categories}/>
    </div>
  )
}
