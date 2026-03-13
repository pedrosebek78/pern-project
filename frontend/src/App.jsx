import Products from "./pages/Products";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/HomePage";
import Navbar from "./components/Navbar";
import ProductForm from "./components/ProductCreateForm";

export default function App() {

  return (
    <div>
        <Navbar />
        <ProductForm />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
        </Routes>
    </div>
  );
}

