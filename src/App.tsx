import { createBrowserRouter, RouterProvider } from "react-router";

// Importing Pages
import {
    HomePage,
    AboutPage,
    ProductsPage,
    ProductDetailsPage,
    CartPage,
    CheckoutPage,
    ContactUsPage,
    WishlistPage,
    RootLayout,
    NotFoundPage,
} from "./pages/index";

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "about",
                element: <AboutPage />,
            },
            {
                path: "products",
                element: <ProductsPage />,
            },
            {
                path: "products/:productId",
                element: <ProductDetailsPage />,
            },
            {
                path: "cart",
                element: <CartPage />,
            },
            {
                path: "checkout",
                element: <CheckoutPage />,
            },
            {
                path: "wishlist",
                element: <WishlistPage />,
            },
            {
                path: "contact",
                element: <ContactUsPage />,
            },
            {
                path: "*",
                element: <NotFoundPage />,
            },
        ],
    },
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;
