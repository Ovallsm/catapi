import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import List from "./list.jsx";
import { RouterProvider, createBrowserRouter } from "react-router";
import Root from "./nav.jsx"
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        path: "/breeds",
        Component: List,
      }
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
);
