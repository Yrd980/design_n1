import { Link } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import FAQ from '../pages/FAQ';
import FAQInteractive from '../pages/FAQInteractive';
import About from '../pages/About';


export default function Footer() {
  return (
    <footer className="max-w-[1400px] mx-auto px-12 py-24 pb-12 bg-white border-t border-gray-200 text-center">
      <p className="text-base text-gray-600 mb-4 leading-normal">
        <strong className="font-bold text-black">N1 Experiment</strong>
      </p>
      <p className="text-base text-gray-500 mb-4 leading-normal">
        改变世界的实验
      </p>

      <div className="my-8 flex gap-8 justify-center flex-wrap">
        <Link
          to="/#why"
          className="text-gray-600 no-underline font-medium transition-colors duration-150 hover:text-black"
        >
          为什么是现在
        </Link>
        <a
          href="mailto:team@n1.com"
          className="text-gray-600 no-underline font-medium transition-colors duration-150 hover:text-black"
        >
          联系我们
        </a>
        <Link
          to="/faq"
          className="text-gray-600 no-underline font-medium transition-colors duration-150 hover:text-black"
        >
          为什么是现在
        </Link>
        <Link
          to="/about"
          className="text-gray-600 no-underline font-medium transition-colors duration-150 hover:text-black"
        >
          关于我们
        </Link>
        <Link
          to="/faq"
          className="text-gray-600 no-underline font-medium transition-colors duration-150 hover:text-black"
        >
          常见问题
        </Link>
        <Link
          to="/faq/interactive"
          className="text-gray-600 no-underline font-medium transition-colors duration-150 hover:text-black"
        >
          互动问答
        </Link>

      </div>

      <p className="text-base text-gray-500 mb-4 leading-normal">
        <a
          href="mailto:team@n1.com"
          className="text-gray-500 no-underline transition-colors duration-150 hover:text-black"
        >
          team@n1.com
        </a>
      </p>

    </footer>
  );
}
