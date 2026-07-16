import { Routes, Route } from "react-router-dom";
import Momo from "./Pages/Momo";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Service from "./Pages/Service";
import AllergyAdviced from "./Pages/AllergyAdviced";
import Menu from "./Pages/Menu";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import NavBar from "./Components/NavBar";
import ProductDescription from "./Pages/ProductDescription";
import Cart from "./Pages/Cart";
import Payment from "./Pages/Payment";
function App() {
  return (
    <div >
      <NavBar/>
      <Routes>
        <Route path="/" element={<Momo />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Service />} />
        <Route path="/allergyAdviced" element={<AllergyAdviced />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/productDescription/:id" element={<ProductDescription  />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/ayment" element={<Payment/>}/>
      </Routes>
    </div>
  );
}

export default App;