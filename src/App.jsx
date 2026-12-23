import React from "react";

import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Home from "@pages/Home";
import Login from "@pages/Login";
import Register from "@pages/Register";
import OTPForm from "@components/OTPForm";
import RequireAuth from "@components/RequireAuth";
import Shell from "@components/Shell";
import AddFoodItem from "@components/AddFoodItem";
import FoodItemList from "@components/FoodItemList";
import UpdateFoodItem from "@components/UpdateFoodItem";
import Cart from "@pages/Cart";
import OrderList from "@pages/OrderList";
import AllOrderListAdmin from "@pages/AllOrderListAdmin";
import NotFound from "@pages/NotFound";


const App = () => {
  return (
    <Router>
      <Routes>
        <Route element={<Shell />}>
          <Route element={<RequireAuth />}>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<OrderList />} />
            <Route element={<RequireAuth adminOnly={true} />}>
              <Route path="/manage-food-items" element={<FoodItemList />} />
              <Route path="/add-food-item" element={<AddFoodItem />} />
              <Route path="/all-orders-admin" element={<AllOrderListAdmin />} />
              <Route path="/update-food-item/:id" element={<UpdateFoodItem />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/register" element={<Register />} />
        <Route path="/otp-login" element={<Login withotp={true} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/request-otp" element={<OTPForm />} />
      </Routes>
    </Router>
  );
};

export default App;
