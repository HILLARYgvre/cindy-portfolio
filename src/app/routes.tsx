import { createBrowserRouter } from "react-router";
import PortfolioHome from "../App";
import { DesignGalleryPage, NotFoundPage, WebProjectPage } from "../pages/ProjectPages";
import ServicesPage from "../pages/ServicesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    children: [
      { index: true, Component: PortfolioHome },
      { path: "services", Component: ServicesPage },
      { path: "design", Component: DesignGalleryPage },
      { path: "web/:slug", Component: WebProjectPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
