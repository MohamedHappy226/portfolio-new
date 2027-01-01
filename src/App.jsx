import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ScrollChrome } from './components/fx';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

// The old multi-page URLs still work: each opens the one-page site at its section.
const OLD = ['about', 'experience', 'projects', 'morvex', 'services', 'skills', 'contact'];

export default function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {OLD.map((id) => (
          <Route key={id} path={`/${id}`} element={<Home section={id} />} />
        ))}
        {/* vercel.json rewrites every path to index.html, so unknown paths need a page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <ScrollChrome />
    </BrowserRouter>
  );
}
