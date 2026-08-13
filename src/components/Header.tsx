import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-amber-600 w-full shadow-md sticky top-0 z-50">
      <div className="max-w-225 mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-white font-extrabold text-lg sm:text-xl tracking-tight hover:opacity-90 transition-opacity"
        >
          <span className="text-2xl">🍳</span>
          <span>
            Meal<span className="text-amber-200">Master</span>
          </span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-6">
          <Link 
            to="/" 
            className="text-white font-medium text-sm hover:text-amber-200 transition-colors"
          >
            Receitas
          </Link>
          <a 
            href="https://themealdb.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold px-2.5 sm:px-3 py-1.5 rounded-lg border border-amber-500/30 transition-all shadow-sm whitespace-nowrap"
          >
            API Docs
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;