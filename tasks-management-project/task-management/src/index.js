import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import routes from "./routes";
const router = createBrowserRouter([
  {
    path: routes.HOME,
    element: <App />,
  },
  {
    path: routes.CREATE_TASK,
    element:<App/>
  },
  {
    path: routes.TASK(),
    element: <App />,
  },
  {
    path: routes.EDIT_TASK(),
    element: <App />,
  },
  {
    path: "*",
    element: <Navigate to={routes.HOME} replace />,
  }
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={router}/>
  </React.StrictMode>
);
reportWebVitals();
