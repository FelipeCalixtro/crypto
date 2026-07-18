import { Link } from "react-router-dom"

const Header = () => (
  <header className="flex items-center justify-between px-6 py-4 bg-gray-800 border-b border-gray-700">
    
    <Link to="/">
      <div className="text-xl font-bold text-white">
        Logo
      </div>
    </Link>

    <nav className="flex gap-6">
      <Link to="/" className="text-gray-300 hover:text-white transition-colors">
        Inicio
      </Link>
      <Link to="/watchlist" className="text-gray-300 hover:text-white transition-colors">
        Favoritos
      </Link>
    </nav>
  </header>
)

export default Header
