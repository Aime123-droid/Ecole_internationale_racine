import { HashRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Academics } from "./pages/Academics";
import { Admissions } from "./pages/Admissions";
import { Facilities } from "./pages/Facilities";
import { News } from "./pages/News";
import { Contact } from "./pages/Contact";
import { Apply } from "./pages/Apply";
import { SchoolGear } from "./pages/SchoolGear";
import { ParentPortal } from "./pages/ParentPortal";
import "./i18n";
import "./index.css";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/school-gear" element={<SchoolGear />} />
        <Route path="/parent-portal" element={<ParentPortal />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
