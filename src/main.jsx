import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./shell/App.jsx";
import Home from "./pages/Home.jsx";
import NewRound from "./pages/NewRound.jsx";
import PlayRound from "./pages/PlayRound.jsx";
import History from "./pages/History.jsx";
import Bag from "./pages/Bag.jsx";
import Stats from "./pages/Stats.jsx";
import Settings from "./pages/Settings.jsx";
import Welcome from "./pages/Welcome.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Welcome /> }, // Always show Welcome first
      { path: "home", element: <Home /> }, // Home now at /home
      { path: "round/new", element: <NewRound /> },
      { path: "round/play/:roundId", element: <PlayRound /> },
      { path: "history", element: <History /> },
      { path: "bag", element: <Bag /> },
      { path: "stats", element: <Stats /> },
      { path: "settings", element: <Settings /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
