import { auth } from "@/app/auth";
import CartClient from "@/components/cart/CartClient";

export default async function CartPage() {
  const session = await auth();
  const token = session?.user?.accessToken || null;
  return <CartClient token={token} />;
}
