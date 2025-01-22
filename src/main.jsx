import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home/Home";
import CardsPage from "./Pages/CardPage/CardsPage";
import Information from "./Pages/InformationPage/Information_bigDevices";
import SkillsPage from "./Pages/SkillsPage/SkillsPage";
import EcommerceDetail from "./Pages/ProjectDetailsPage/EcommerceDetail";
import TodoDetail from "./Pages/ProjectDetailsPage/TodoDetail";
import BloggingDetail from "./Pages/ProjectDetailsPage/BloggingDetail";
import ContactUsPage from "./Pages/ContactUsPage/ContactUsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <App />
      </>
    ),
    children: [
      {
        path: "/",
        element: (
          <>
            <Home />,
            <SkillsPage />,
            <CardsPage />
          </>
        ),
      },
      {
        path: "info",
        element: <Information />,
      },
      {
        path: "project-details/ecommerce",
        element: <EcommerceDetail />,
      },
      {
        path: "project-details/blogging",
        element: <BloggingDetail />,
      },
      {
        path: "project-details/todo",
        element: <TodoDetail />,
      },
      {
        path: "contact-us",
        element: <ContactUsPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
