import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Sidebar from './components/Sidebar';
import ImageViewer from './components/ImageViewer';
import imageData from './imageData';
import LearnMore from "./LearnMore";
import './App.css';

const allCategories = Object.keys(imageData);

function App() {
  const [selectedCategories, setSelectedCategories] = useState([]);

  // If "Random" is selected, treat it as selecting all categories
  const categoriesToUse = selectedCategories.includes('Random')
    ? allCategories
    : selectedCategories;

  const allImages = categoriesToUse.flatMap((cat) => imageData[cat] || []);

  return (
    <Router>
      <Routes>
        
        {/* Learn More page */}
        <Route path="/learn-more" element={<LearnMore />} />

        {/* Main App page */}
        <Route
          path="/"
          element={
            <div className="app-wrapper">
              <div className="app-container">
                <Sidebar
                  selectedCategories={selectedCategories}
                  setSelectedCategories={setSelectedCategories}
                  header={
                    <header className="sidebar-header">
                      <h1>Daily Drawing Practice</h1>
                      <p>
                        <strong>Draw More. Stress Less.</strong><br /><br />
                        Select one or more reference categories and start drawing.
                      </p>
                    </header>
                  }
                  description={
                    <div className="sidebar-description">
                      <p>
                        <strong>About:</strong><br />
                        This site is designed to help artists develop a daily drawing habit by providing categorized reference images.
                        Built using React and powered by modern frontend development practices.{" "}
                        <Link to="/learn-more">Learn more</Link>
                      </p>
                    </div>
                  }
                />
                <ImageViewer images={allImages} />
              </div>

              <footer className="footer">
                © {new Date().getFullYear()} Kai Spellman. Reference images provided by artists on{' '}
                <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a>.
                All image rights belong to their respective creators.
              </footer>
            </div>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;
