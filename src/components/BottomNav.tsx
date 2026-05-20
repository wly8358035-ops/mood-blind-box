import { Link } from 'react-router-dom';

interface BottomNavProps {
  currentPath: string;
}

function BottomNav({ currentPath }: BottomNavProps) {
  return (
    <nav className="bottom-nav">
      <Link to="/" className={`nav-item ${currentPath === '/' ? 'active' : ''}`}>
        <span className="nav-icon">🏠</span>
        <span className="nav-label">首页</span>
      </Link>
      <Link to="/favorites" className={`nav-item ${currentPath === '/favorites' ? 'active' : ''}`}>
        <span className="nav-icon">❤️</span>
        <span className="nav-label">收藏</span>
      </Link>
    </nav>
  );
}

export default BottomNav;