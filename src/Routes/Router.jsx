import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root";
import HomePage from "../Pages/HomePage";

export const router = createBrowserRouter([
    {
        path: '/',
        Component:Root,
        children:[
            {
                index: true,
                element:<HomePage></HomePage>
            }
        ]
    }
])