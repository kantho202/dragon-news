import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import CategoriesNews from "../pages/CategoriesNews";

const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        children: [
            {
                path: "",
                Component: Home,
               
            },
            {
                path: "/category/:id",
                Component: CategoriesNews,
                loader: () => fetch("/news.json")
            },
               {
                        path: "/about",
                        element: <h2>about</h2>
                    },
                    {
                        path: "/career",
                        element: <h2>career</h2>
                    },
        ]
    },

    {
        path: "/*",
        element: <h2>Error-404</h2>
    }
])

export default router