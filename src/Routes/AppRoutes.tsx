import { Routes, Route } from "react-router";

import { ProductDetails } from "../Pages/ProductDetails";
import { Products } from "../Pages/Products/Products";
import { Home } from "../Pages/Home/Home";
import { Layout } from "../Layout";
import { PageNotFound } from "../Pages/PageNotFound";

export function AppRoutes(){
    return (
        <div>
        <Routes>
        <Route element={<Layout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/products/:id" element={<ProductDetails/>}/>
        </Route>
        <Route path="/*" element={<PageNotFound/>}/>
        </Routes>
        </div>
    )
}