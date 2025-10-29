import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-8');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    sectionsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="w-full bg-white border-b border-gray-100 px-8 py-6">
        <nav className="max-w-[900px] mx-auto flex justify-between items-center">
          <Link to="/" className="text-lg font-bold tracking-tight text-black no-underline">
            N1
          </Link>
          <Link to="/" className="text-sm text-gray-500 no-underline transition-colors duration-300 hover:text-black">
            ← Back
          </Link>
        </nav>
      </header>

      {/* Hero Section - Centered */}
      <section className="max-w-[900px] mx-auto px-8 pt-20 pb-16 text-center">
        <div className="flex justify-center mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-gray-400 text-xs">
            Photo
          </div>
        </div>

        <h1 className="text-5xl font-bold mb-4 leading-tight tracking-tight text-black">
          董科含 Roderick
        </h1>
        <p className="text-xl text-gray-500 mb-8 font-normal">
          Founder & Investor
        </p>

        {/* Contact Links */}
        <div className="flex gap-6 justify-center items-center mb-12">
          <a
            href="mailto:roderick@n1.com"
            className="text-sm text-gray-500 no-underline transition-colors duration-300 hover:text-black"
          >
            Email
          </a>
          <span className="text-gray-300">•</span>
          <a
            href="https://twitter.com/roderick"
            className="text-sm text-gray-500 no-underline transition-colors duration-300 hover:text-black"
          >
            Twitter
          </a>
          <span className="text-gray-300">•</span>
          <a
            href="https://linkedin.com/in/roderick"
            className="text-sm text-gray-500 no-underline transition-colors duration-300 hover:text-black"
          >
            LinkedIn
          </a>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-gray-200">
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-black mb-2">10+</div>
            <div className="text-sm text-gray-500 leading-snug text-center">Years Entrepreneurship</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-black mb-2">6+</div>
            <div className="text-sm text-gray-500 leading-snug text-center">Years in Venture</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-black mb-2">100K+</div>
            <div className="text-sm text-gray-500 leading-snug text-center">Startups Reviewed</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-black mb-2">550+</div>
            <div className="text-sm text-gray-500 leading-snug text-center">Companies Invested</div>
          </div>
        </div>
      </section>

      {/* Main Content - Card Based */}
      <div className="max-w-[900px] mx-auto px-8 pb-24">
        <div className="flex flex-col gap-12">
          {/* Philosophy Section */}
          <div
            ref={(el) => (sectionsRef.current[0] = el)}
            className="bg-white border border-gray-200 rounded-lg p-10 opacity-0 translate-y-8 transition-all duration-700 ease-out"
          >
            <h2 className="text-3xl font-bold mb-6 text-black">Philosophy</h2>
            <div className="flex flex-col gap-5 text-gray-600 leading-relaxed">
              <p>
                我想谈一种常被忽略的天赋。它不像智商或履历那样容易量化，却往往决定了一个人能否走出轨道，走出属于自己的路径。我称它为
                <strong className="font-semibold text-black"> 结构外生长力（Structural Divergence Capacity）</strong>
                。
              </p>
              <p>
                这不是简单的自律或自驱，而是指在没有任务、没有外部压力的情况下，是否能自我设定目标、持续推进、独立成长。
              </p>
            </div>
          </div>

          {/* Backstory Section */}
          <div
            ref={(el) => (sectionsRef.current[1] = el)}
            className="bg-white border border-gray-200 rounded-lg p-10 opacity-0 translate-y-8 transition-all duration-700 ease-out"
          >
            <h2 className="text-3xl font-bold mb-6 text-black">Backstory</h2>
            <div className="flex flex-col gap-5 text-gray-600 leading-relaxed">
              <p>
                我是董科含，十年创业经验，六年投资经验。现就职于某基金任投资与运营负责人、创业学院校长，也是一位连续创业者。曾在OpenAI创始人Sam
                Altman任YC总裁期间，和他一起参与创建YC中国，累计管理过30亿基金，投资超550家初创公司。此外，也在近100所知名大学讲过创业课。
              </p>
              <p>
                我在基金工作期间直接参与过对100000多家创业公司的投资决策，累计面试过8000多位创始人/CEO，累积投资了近550家创业公司，其中包含4家10亿美金以上估值的独角兽。作为早期投资人，关注早期（想法阶段、天使轮、A轮）全领域的创业项目，覆盖新消费、AI、生物医药、航天、出海等20多个赛道。
              </p>
              <p>
                我也花了很多时间投入到创业教育。截止2025年，在清华、北大、复旦、浙大、港大等70多所高校讲过创业课，其中清华属于正式的学分课。致力于打造真正面向未来的科研创业学校。
              </p>
            </div>
          </div>

          {/* On the Lookout For Section */}
          <div
            ref={(el) => (sectionsRef.current[2] = el)}
            className="bg-white border border-gray-200 rounded-lg p-10 opacity-0 translate-y-8 transition-all duration-700 ease-out"
          >
            <h2 className="text-3xl font-bold mb-6 text-black">On the Lookout For</h2>
            <div className="flex flex-col gap-5 text-gray-600 leading-relaxed">
              <p>
                <strong className="font-semibold text-black">2025是创业的黄金年份</strong>
                ，不是因为热钱多，而是因为技术范式真正发生了变化。
              </p>
              <p>
                AI正在重塑各行各业，机会不是留给准备好的人，而是留给能看清趋势、愿意下场的人。这是几十年来第一次普通人可以靠一套电脑+想法，参与重构行业底层逻辑的时代。你可以是学生、工程师、内容创作者，甚至是刚辞职的打工人——只要你能抓住一个真实需求，就可能做出一件不小的事。
              </p>
              <p>
                但从0到1不是靠运气，更不是靠模仿。作为一位连续创业者和投资人，我参与过对10万+项目的判断，投资了550多家公司，见过无数团队在创业第一步就走偏——方向错、表达弱、融资慢，最后输在认知和节奏上。
              </p>
              <p>如果你正在准备融资，或者已经在路上，我可以帮你看清：</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>你的BP是否讲对了那个"能打动投资人也能打动用户"的核心故事？</li>
                <li>你现在的方向是不是投错了时代的节奏点？</li>
                <li>哪种融资方式最适合你？投资人到底怎么看你现在这轮？</li>
                <li>如何少走弯路，快速让别人看懂你、信你、愿意投你？</li>
              </ul>
              <p>
                我的角色不是导师，而是一个站在你旁边的合伙人——从投资人角度，替你找风险，替你放大亮点。
              </p>
              <p>
                创业永远不容易，但现在，可能是你一生中逆转命运的最好窗口。其实，这几年大量投资之后，我发现大多数人在创业这件事上，缺乏的只是认知和勇气。你来见我聊一次，可能不会直接拿到钱，但你会知道"为什么别人还拿到了钱，而你没拿到"。
              </p>
            </div>
          </div>

          {/* Media Section */}
          <div
            ref={(el) => (sectionsRef.current[3] = el)}
            className="bg-white border border-gray-200 rounded-lg p-10 opacity-0 translate-y-8 transition-all duration-700 ease-out"
          >
            <h2 className="text-3xl font-bold mb-6 text-black">Press & Media</h2>
            <div className="flex flex-col gap-4">
              <a
                href="https://example.com/article1"
                className="group flex items-center justify-between py-4 border-b border-gray-100 no-underline transition-all duration-300 hover:pl-2"
              >
                <span className="text-base text-black font-medium">Featured in Sequoia Report</span>
                <span className="text-gray-400 transition-all duration-300 group-hover:text-black group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="https://example.com/article2"
                className="group flex items-center justify-between py-4 border-b border-gray-100 no-underline transition-all duration-300 hover:pl-2"
              >
                <span className="text-base text-black font-medium">YC China: The Early Days</span>
                <span className="text-gray-400 transition-all duration-300 group-hover:text-black group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="https://example.com/article3"
                className="group flex items-center justify-between py-4 no-underline transition-all duration-300 hover:pl-2"
              >
                <span className="text-base text-black font-medium">On Founding in 2025</span>
                <span className="text-gray-400 transition-all duration-300 group-hover:text-black group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Contact CTA */}
          <div
            ref={(el) => (sectionsRef.current[4] = el)}
            className="bg-gray-50 border border-gray-200 rounded-lg p-10 text-center opacity-0 translate-y-8 transition-all duration-700 ease-out"
          >
            <h3 className="text-2xl font-bold text-black mb-4">Ready to Build?</h3>
            <p className="text-base text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto">
              If you're building something meaningful and want to discuss strategy, fundraising, or just need
              perspective from someone who's been there, let's talk.
            </p>
            <a
              href="mailto:roderick@n1.com"
              className="inline-block py-3 px-10 bg-black text-white no-underline text-base font-semibold rounded-lg cursor-pointer transition-all duration-300 hover:bg-gray-800"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-[900px] mx-auto px-8 py-16 border-t border-gray-200 text-center">
        <div className="flex flex-col gap-6">
          <div className="flex gap-8 justify-center text-sm">
            <Link to="/" className="text-gray-500 no-underline transition-colors duration-300 hover:text-black">
              Home
            </Link>
            <Link to="/faq" className="text-gray-500 no-underline transition-colors duration-300 hover:text-black">
              FAQ
            </Link>
            <a
              href="mailto:roderick@n1.com"
              className="text-gray-500 no-underline transition-colors duration-300 hover:text-black"
            >
              Contact
            </a>
          </div>
          <p className="text-sm text-gray-400">© 2025 N1. Building the Future.</p>
        </div>
      </footer>
    </div>
  );
}
