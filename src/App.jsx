import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./component/Home";
import DetailsPage from "./component/DetailsPage";
import About from "./component/About";
import CategoryPage from "./component/CategoryPage";
import Contact from "./component/Contact";  // 👈 Import Contact component

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/details/:titleforRouting" element={<DetailsPage />} />
        <Route path="/category/:type" element={<CategoryPage />} />
        <Route path="/contact" element={<Contact />} /> {/* 👈 Add the route for Contact */}
      </Routes>
    </Router>
  );
};

export default App;
