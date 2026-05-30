import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layout/RootLayout";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { Pricing } from "./pages/Pricing";
import { Blog } from "./pages/Blog";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "products", Component: Products },
      { path: "pricing", Component: Pricing },
      { path: "blog", Component: Blog },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
    ],
  },
]);
