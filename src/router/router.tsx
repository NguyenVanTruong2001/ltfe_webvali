import ComparePage from "../components/compare/ComparePage.tsx";
import { createBrowserRouter } from "react-router";
import App from "../App.tsx";
import Layout from "./Layout.tsx";
import ErrorPage from "./ErrorPage.tsx";
import Redirect from "./Redirect.tsx";
import { ordersLoader, productsLoader } from "./loaders.ts";
import ProductListPage from "../components/product-list/ProductListPage.tsx";
import ProductDetailPage from "../components/product-detail/ProductDetailPage.tsx";
import ProductReviewsPage from "../components/product-reviews/ProductReviewsPage.tsx";
import News from "../components/news/News-List.tsx";
import CartPage from "../components/cart/CartPage.tsx";
import WishlistPage from "../components/wishlist/WishlistPage.tsx";
import CheckoutPage from "../components/checkout/CheckoutPage.tsx";
import OrderSuccessPage from "../components/checkout/OrderSuccessPage.tsx";
import OrderHistoryPage from "../components/order-history/OrderHistoryPage.tsx";
import OrderDetailPage from "../components/order-history/OrderDetailPage.tsx";
import OrderTrackingPage from "../components/order-history/OrderTrackingPage.tsx";
import ShippingPolicy from "../components/policy/ShippingPolicy.tsx";
import WarrantyPolicy from "../components/policy/WarrantyPolicy.tsx";
import PaymentPolicy from "../components/policy/PaymentPolicy.tsx";
import ReturnPolicy from "../components/policy/ReturnPolicy.tsx";
import PrivacyPolicy from "../components/policy/PrivacyPolicy.tsx";
import AboutUs from "../components/aboutus/AboutUs.tsx";
import Stores from "../components/stores/Stores.tsx";
import Register from "../components/account/Register.tsx";
import LogIn from "../components/account/LogIn.tsx";
import AccountPage from "../components/account/AccountPage.tsx";
import AdminDashboard from "../components/admin/Dashboard.tsx";
import ProtectedRoute from "./ProtectedRoute.tsx";
import ProductManagement from "../components/admin/ProductManagement.tsx";
import UserManagement from "../components/admin/UserManagement.tsx";
import ReviewManagement from "../components/admin/ReviewManagement.tsx";
import OrderManagement from "../components/admin/OrderManagement.tsx";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <p className="emptyTitle">Đang tải...</p>,
        children: [
            { index: true, element: <App />, loader: productsLoader },
            { path: "news", element: <News /> },
            { path: "register", element: <Register /> },
            { path: "login", element: <LogIn /> },
            {
                path: "account",
                element: (
                    <ProtectedRoute allowedRoles={["User", "Admin"]}>
                        <AccountPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: "admin/dashboard",
                element: (
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <AdminDashboard />
                    </ProtectedRoute>
                ),
            },
            {
                path: "admin/products",
                element: (
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <ProductManagement />
                    </ProtectedRoute>
                ),
            },
            {
                path: "admin/users",
                element: (
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <UserManagement />
                    </ProtectedRoute>
                ),
            },
            {
                path: "admin/orders",
                element: (
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <OrderManagement />
                    </ProtectedRoute>
                ),
            },
            {
                path: "admin/reviews",
                element: (
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <ReviewManagement />
                    </ProtectedRoute>
                ),
            },
            { path: "aboutus", element: <AboutUs /> },
            { path: "stores", element: <Stores /> },
            { path: "products", element: <ProductListPage />, loader: productsLoader },
            { path: "products/:id/reviews", element: <ProductReviewsPage />, loader: productsLoader },
            { path: "products/:id/:slug?", element: <ProductDetailPage />, loader: productsLoader },
            {
                path: "cart",
                element: (
                    <ProtectedRoute allowedRoles={["User", "Admin"]}>
                        <CartPage />
                    </ProtectedRoute>
                ),
                loader: productsLoader,
            },
            {
                path: "wishlist",
                element: (
                    <ProtectedRoute allowedRoles={["User", "Admin"]}>
                        <WishlistPage />
                    </ProtectedRoute>
                ),
                loader: productsLoader,
            },
            {
                path: "checkout",
                element: (
                    <ProtectedRoute allowedRoles={["User", "Admin"]}>
                        <CheckoutPage />
                    </ProtectedRoute>
                ),
                loader: ordersLoader,
            },
            {
                path: "order-success",
                element: (
                    <ProtectedRoute allowedRoles={["User", "Admin"]}>
                        <OrderSuccessPage />
                    </ProtectedRoute>
                ),
                loader: ordersLoader,
            },
            {
                path: "orders",
                element: (
                    <ProtectedRoute allowedRoles={["User", "Admin"]}>
                        <OrderHistoryPage />
                    </ProtectedRoute>
                ),
                loader: ordersLoader,
            },
            {
                path: "order-detail",
                element: (
                    <ProtectedRoute allowedRoles={["User", "Admin"]}>
                        <OrderDetailPage />
                    </ProtectedRoute>
                ),
                loader: ordersLoader,
            },
            { path: "order-tracking", element: <OrderTrackingPage />, loader: ordersLoader },
            { path: "shippingPolicy", element: <ShippingPolicy /> },
            { path: "warrantyPolicy", element: <WarrantyPolicy /> },
            { path: "paymentPolicy", element: <PaymentPolicy /> },
            { path: "returnPolicy", element: <ReturnPolicy /> },
            { path: "privacyPolicy", element: <PrivacyPolicy /> },
            { path: "index.html", element: <Redirect pathname="/" /> },
            { path: "ui/productList.html", element: <Redirect pathname="/products" /> },
            { path: "ui/productDetail.html", element: <Redirect pathname="/products" /> },
            { path: "ui/cart.html", element: <Redirect pathname="/cart" /> },
            { path: "ui/wishlist.html", element: <Redirect pathname="/wishlist" /> },
            { path: "ui/checkout.html", element: <Redirect pathname="/checkout" /> },
            { path: "ui/orderSuccess.html", element: <Redirect pathname="/order-success" /> },
            { path: "ui/orderHistory.html", element: <Redirect pathname="/orders" /> },
            { path: "ui/orderDetail.html", element: <Redirect pathname="/order-detail" /> },
            { path: "ui/orderTracking.html", element: <Redirect pathname="/order-tracking" /> },
            { path: "compare", element: <ComparePage />, loader: productsLoader },
        ]
    }],
    {
        basename: import.meta.env.BASE_URL,
    }
);
