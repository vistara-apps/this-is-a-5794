import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { GeneratorPage } from './pages/GeneratorPage';
import { LibraryPage } from './pages/LibraryPage';
import { FeedPage } from './pages/FeedPage';
import { useAuthStore } from './store/authStore';

function App() {
  const { user } = useAuthStore();

  return (
    <Router>
      <div className="min-h-screen bg-bg">
        <Navbar />
        <main className="container mx-auto px-4 py-6 md:px-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/generate" element={<GeneratorPage />} />
            <Route path="/library" element={user ? <LibraryPage /> : <HomePage />} />
            <Route path="/feed" element={<FeedPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;