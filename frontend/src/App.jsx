
  import { Routes, Route } from "react-router-dom";

  import Navbar from "./components/Navbar";
  import Footer from "./components/Footer";
  import ScrollToTop from "./components/ScrollToTop";

  import Home from "./pages/Home";
  import About from "./pages/About";
  import Education from "./pages/Education";
  import Skills from "./pages/Skills";
  import Projects from "./pages/Projects";
  import Certificates from "./pages/Certificates";
  import Contact from "./pages/Contact";
  import NotFound from "./pages/NotFound";

  import "./App.css";

  function App() {
    return (
      <>
        <ScrollToTop />

        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/education" element={<Education />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </>
    );
  }

  export default App;
