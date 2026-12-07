import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/LogIn";
import Register from "./pages/Register";
import Card from "./pages/Card";
import Products from "./pages/Products";
import NotFound from "./pages/NotFound";
function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slade-50 text-slate-900">
      <h1>Navbar</h1>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/card" element={<Card />} />
        <Route path="/products" element={<Products />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
