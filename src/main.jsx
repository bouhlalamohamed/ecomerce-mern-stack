import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import App from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import { store } from "./store/index.js";
import { SignInPage } from "./pages/signInOrCreateAccount/signInOrCreateAccount.jsx";
import { FilterProductsPage } from "./pages/filterProductsPage/filterProductsPage.jsx";
import { ProductDetail } from "./pages/productDetail/ProductDetail.jsx";
import { AddToCart } from "./pages/addToCart/AddToCart.jsx";
import { ProfileDashboard } from "./pages/buyer/Buyer.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="/filterProducts" element={<FilterProductsPage />} />
        <Route path="/buyer" element={<ProfileDashboard />} />

      </Route>
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/productDetail/:id" element={<ProductDetail />} />
      <Route path="/addToCart" element={<AddToCart />} />
    </>,
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
