import { Link } from 'react-router-dom';

interface HeaderProps {
  showFaqLink?: boolean;
}

export default function Header({ showFaqLink = false }: HeaderProps) {
  return (
    <header className="w-full bg-white border-b border-gray-200 px-12 py-8">
      <nav className="max-w-[1400px] mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-black tracking-[2px] text-black no-underline hover:text-gray-600 transition-colors duration-150">
          N1
        </Link>
        <div className="flex gap-8 items-center">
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
      </nav>
    </header>
  );
}
