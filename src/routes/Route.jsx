import { createBrowserRouter } from "react-router";
import Header from "../Components/Header";
import Homelayout from "../Layout/Homelayout";
import Homepage from "../pages/Homepage";
import Category from "../pages/Category";

const Route = createBrowserRouter([
    {
        path:'/',
        Component:Homelayout,
        children:[
            {
                path:'',
                element:<Homepage></Homepage>
        },
            {
                path:'/category/:id',
                element:<Category></Category>,
                loader:() => fetch('/public/news.json'),
            
        }
        ]
    },
    {
        path:'/auth',
        element:<h2>Auth Layout</h2>
    },
    {
        path:'/news',
        element:<h2>news Layout</h2>
    },
    {
        path:'/*',
        element:<h2>Error Layout</h2>
    }
])

export default Route;