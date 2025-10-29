import { Link } from 'react-router-dom';
import { useState } from 'react';

interface HeaderProps {
  showFaqLink?: boolean;
}

export default function Header({ showFaqLink = false }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-full bg-white border-b border-gray-200 px-6 md:px-12 py-8">
      <nav className="max-w-[1400px] mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-black tracking-[2px] text-black no-underline hover:text-gray-600 transition-colors duration-150">
          N1
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          {showFaqLink && (
            <Link
              to="/faq"
              className="text-base text-gray-600 no-underline font-medium transition-colors duration-150 hover:text-black"
            >
              FAQ
            </Link>
          )}
          <Link
            to="/#join"
            className="text-base text-white no-underline font-semibold py-3 px-8 bg-black rounded-thiel transition-all duration-150 hover:bg-gray-800"
          >
            Apply
          </Link>
        </div>

        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center z-50 relative"
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-black transition-all duration-300 ${
              isMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-black transition-all duration-300 ${
              isMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-black transition-all duration-300 ${
              isMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-40 md:hidden ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-6 p-8 mt-20">
            {showFaqLink && (
              <Link
                to="/faq"
                className="text-lg text-gray-600 no-underline font-medium transition-colors duration-150 hover:text-black"
                onClick={toggleMenu}
              >
                FAQ
              </Link>
            )}
            <Link
              to="/#join"
              className="text-lg text-center text-white no-underline font-semibold py-3 px-8 bg-black rounded-thiel transition-all duration-150 hover:bg-gray-800"
              onClick={toggleMenu}
            >
              Apply
            </Link>
          </div>
        </div>

        {/* Overlay */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={toggleMenu}
          />
        )}
      </nav>
    </header>
  );
}
