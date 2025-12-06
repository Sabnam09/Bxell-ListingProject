import BlogDetails from "../components/Blog/BlogDetails";
import PropertyBuySinglePage from "../components/Buy/BuyProperty/PropertyBuySinglePage";
import AboutUs from "../pages/AboutUs";
import Blog from "../pages/Blog";
import Buy from "../pages/Buy";
import ExploreAllListing from "../pages/ExploreAllListing";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import Sell from "../pages/Sell";
import SellBusiness from "../pages/SellBusiness";
import SellProperty from "../pages/SellProperty";

export const routeArray = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/aboutUs",
    element: <AboutUs />,
  },
  {
    path: "/buy",
    element: <Buy />,
  },
  {
    path: "/sell",
    element: <Sell />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/sell-business",
    element: <SellBusiness />,
  },
  {
    path: "/sell-property",
    element: <SellProperty />,
  },
  {
    path: "/single-page",
    element: <PropertyBuySinglePage />,
  },
  {
    path: "/explore-listings",
    element: <ExploreAllListing />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog-details/:id",
    element: <BlogDetails />,
  },

  // {
  //   path: "*",
  //   element: <SomethingWentWrong />,
  // },
];
