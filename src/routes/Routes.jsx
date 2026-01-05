import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import AboutUs from "../pages/AboutUs";
import Service from "../pages/Service";
import Contacts from "../pages/Contacts";
import Skills from "../pages/Skills";
import Projects from "../pages/Projects";


export const router = createBrowserRouter([
    {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/about-us',
        element: <AboutUs />,
      },
      {
        path: '/service',
        element: <Service />,
      },
      {
        path: '/contacts',
        element: <Contacts />,
      },
       {
        path: '/skills',
        element: <Skills />,
      },
       {
        path: '/projects',
        element: <Projects />,
      },
    ]
    }
]);