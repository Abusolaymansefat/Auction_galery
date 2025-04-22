import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root/Root';
import Home from '../Pages/Home/Home';
import LawyerDetails from '../Pages/LawyerDetails/LawyerDetails';
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Blogs from "../Pages/Blogs/Blogs";
import MyBookings from "../Pages/MyBookings/MyBookings";
import BookingsPage from "../Pages/BookingsPage/BookingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: <Root />,
    children: [
      {
        index: true,
        loader: () => fetch('/lowearData.json'),
        element: <Home />
      },
      {
        path: "/lawyer/:id",
        loader: async ({ params }) => {
          const res = await fetch('/lowearData.json');
          const data = await res.json();
          const selectedLawyer = data.find(lawyer => lawyer.id === parseInt(params.id));
          if (!selectedLawyer) {
            throw new Response("Not Found", { status: 404 });
          }
          return selectedLawyer;
        },
        element: <LawyerDetails />
      },
      {
        path: "/BookingsPage",
        Component: BookingsPage
      },
      {
        path:"/myBookings",
        Component: MyBookings
      },
      {
        path: "/Blogs",
        Component: Blogs
      }
    ]
    
  }
 
]);

  
