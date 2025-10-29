import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import FAQ from './pages/FAQ';
import FAQInteractive from './pages/FAQInteractive';
import About from './pages/About';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/faq/interactive" element={<FAQInteractive />} />
      </Routes>
    </Router>
  );
}

export default App;
