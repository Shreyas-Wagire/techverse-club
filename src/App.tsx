import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContexts';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import GroupPage from './pages/GroupPage';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/group/:groupName" element={<GroupPage />} />
              <Route path="/events" element={<Events />} />
              <Route path="/gallery" element={<Gallery />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;