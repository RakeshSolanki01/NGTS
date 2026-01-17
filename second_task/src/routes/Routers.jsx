import { Routes, Route } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import PageLayout from "../layout/PageLayout";

import Login from "../pages/Login";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Pages from "../pages/Pages";
import Blog from "../pages/Blog";
import Contact from "../pages/Contact";

function Routers() {
  return (
    <Routes>
      {/* Login page — NO NAVBAR */}
      <Route path="/" element={<Login />} />

      {/* Pages WITH Navbar */}
      <Route element={<MainLayout/>}>
        <Route path="/home" element={<Home />} />
      </Route>
      <Route element={<PageLayout />}>
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/pages" element={<Pages />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default Routers;
