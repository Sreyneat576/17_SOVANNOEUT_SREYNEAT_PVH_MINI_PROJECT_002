import { auth } from "../src/app/auth";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isProtectedRoute =
    req.nextUrl.pathname.startsWith("/products") ||
    req.nextUrl.pathname.startsWith("/manage-products") ||
    req.nextUrl.pathname.startsWith("/cart") ||
    req.nextUrl.pathname.startsWith("/orders");

  if (isProtectedRoute && !isLoggedIn) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    return Response.redirect(loginUrl);
  }
});

export const config = {
  matcher: ["/products/:path*", "/manage-products/:path*", "/cart/:path*", "/orders/:path*"],
};
