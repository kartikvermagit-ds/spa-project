import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>

      <nav style={{background:"#222", padding:"15px"}}>
        <Link to="/" style={{color:"white", marginRight:"20px"}}>Home</Link>
        <Link to="/about" style={{color:"white", marginRight:"20px"}}>About</Link>
        <Link to="/contact" style={{color:"white"}}>Contact</Link>
      </nav>

      <div style={{padding:"20px"}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

    </Router>
  );
}

export default App;