import { auth } from "@/app/auth";
import OrderedProductsPage from "@/components/OrderedProductsPage";
import { getOrderProduct } from "@/services/product.service";

export default async function Page() {
  const session = await auth();
  const token = session?.user?.accessToken;

  let orders = [];

  if (token) {
    orders = await getOrderProduct(token);
    // console.log(orders);
  }

  return <OrderedProductsPage orders={orders} />;
}
