import { createBrowserRouter, Outlet } from "react-router";
import Layout from "../layout/layout";
import HomePage from "../../pages/home/home-page";
import LogPage from "../../pages/auth/log-page";
import RegPage from "../../pages/auth/reg-page";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: 'auth',
                element: <Outlet />,
                children: [
                    {
                        path: 'login',
                        element: <LogPage />
                    },
                    {
                        path: 'register',
                        element: <RegPage />
                    }
                ]
            }
        ]
    }
])

export default router