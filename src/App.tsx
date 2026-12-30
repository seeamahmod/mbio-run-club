import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { BasketProvider } from "./lib/basket";
import { Home } from "./pages/Home";

export const App = () => (
  <BasketProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  </BasketProvider>
);
