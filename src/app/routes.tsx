import { createBrowserRouter } from "react-router";
import PortfolioHome from "../App";
import { DesignGalleryPage, NotFoundPage, WebProjectPage } from "../pages/ProjectPages";

export const router = createBrowserRouter([
  {
    path: "/",
    children: [
      { index: true, Component: PortfolioHome },
      { path: "design", Component: DesignGalleryPage },
      { path: "web/:slug", Component: WebProjectPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
