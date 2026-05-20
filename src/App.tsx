import { Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FavoritesPage from './pages/FavoritesPage';
import BottomNav from './components/BottomNav';

function App() {
  const location = useLocation();

  return (
    <div className="app">
      <div className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </div>
      <BottomNav currentPath={location.pathname} />
    </div>
  );
}

export default App;