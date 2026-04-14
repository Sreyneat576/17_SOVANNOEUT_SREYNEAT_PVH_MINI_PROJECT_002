
import { auth } from "@/app/auth";
import ProductDetailPage from "@/components/ProductDetailComponent";
import { getProductById, getProductsByCategory } from "@/services/product.service";

export default async function Page({params}) {
    const {id} = await params;
    const session = await auth();
      const token = session?.user?.accessToken;
      let product = null;
      let productByCategory = [];
      if (token) {
        product = await getProductById(token, id);
        productByCategory = await getProductsByCategory(token, product.categoryId);
    } else {
        console.log("No token found, skipping product fetch.");
    }  
  return <ProductDetailPage products={product} productByCategory={productByCategory} />;
}