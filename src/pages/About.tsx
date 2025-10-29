import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-5');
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
      <header className="w-full bg-white border-b border-gray-100 px-12 py-6 sticky top-0 z-[100]">
        <nav className="max-w-[1400px] mx-auto flex justify-between items-center">
          <Link to="/" className="text-lg font-extrabold tracking-tight text-black no-underline">
            N1
          </Link>
          <Link to="/" className="text-sm text-gray-400 no-underline transition-colors duration-300 hover:text-black">
            ← Back to N1
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-24">
          {/* Left Section - Sticky */}
          <div className="lg:sticky lg:top-[100px]">
            <h1 className="text-6xl font-black mb-8 leading-none tracking-tight text-black">
              Roderick
            </h1>
            <p className="text-lg text-gray-600 mb-12 font-normal leading-relaxed">
              Founder & Investor
            </p>

            <div className="w-full aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-8 flex items-center justify-center text-gray-400 text-sm">
              [Portrait Photo 3:4]
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-200">
              <div className="flex flex-col">
                <div className="text-3xl font-extrabold text-black mb-2">10+</div>
                <div className="text-sm text-gray-400 leading-snug">Years of Entrepreneurship</div>
              </div>
              <div className="flex flex-col">
                <div className="text-3xl font-extrabold text-black mb-2">6+</div>
                <div className="text-sm text-gray-400 leading-snug">Years in Venture</div>
              </div>
              <div className="flex flex-col">
                <div className="text-3xl font-extrabold text-black mb-2">100K+</div>
                <div className="text-sm text-gray-400 leading-snug">Startups Reviewed</div>
              </div>
              <div className="flex flex-col">
                <div className="text-3xl font-extrabold text-black mb-2">550+</div>
                <div className="text-sm text-gray-400 leading-snug">Companies Invested</div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex flex-col gap-16">
            {/* Philosophy Section */}
            <div
              ref={(el) => (sectionsRef.current[0] = el)}
              className="flex flex-col gap-6 opacity-0 translate-y-5 transition-all duration-600 ease-out"
            >
              <div className="text-sm text-gray-400 font-semibold uppercase tracking-wider">
                Philosophy
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-base text-gray-600 leading-relaxed">
                  我想谈一种常被忽略的天赋。它不像智商或履历那样容易量化，却往往决定了一个人能否走出轨道，走出属于自己的路径。我称它为
                  <strong className="font-semibold text-black">结构外生长力（Structural Divergence Capacity）</strong>
                  。
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  这不是简单的自律或自驱，而是指在没有任务、没有外部压力的情况下，是否能自我设定目标、持续推进、独立成长。
                </p>
              </div>
            </div>

            {/* Backstory Section */}
            <div
              ref={(el) => (sectionsRef.current[1] = el)}
              className="flex flex-col gap-6 opacity-0 translate-y-5 transition-all duration-600 ease-out"
            >
              <div className="text-sm text-gray-400 font-semibold uppercase tracking-wider">
                Backstory
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-base text-gray-600 leading-relaxed">
                  我是董科含，十年创业经验，六年投资经验。现就职于某基金任投资与运营负责人、创业学院校长，也是一位连续创业者。曾在OpenAI创始人Sam
                  Altman任YC总裁期间，和他一起参与创建YC中国，累计管理过30亿基金，投资超550家初创公司。此外，也在近100所知名大学讲过创业课。
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  我在基金工作期间直接参与过对100000多家创业公司的投资决策，累计面试过8000多位创始人/CEO，累积投资了近550家创业公司，其中包含4家10亿美金以上估值的独角兽。作为早期投资人，关注早期（想法阶段、天使轮、A轮）全领域的创业项目，覆盖新消费、AI、生物医药、航天、出海等20多个赛道。
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  我也花了很多时间投入到创业教育。截止2025年，在清华、北大、复旦、浙大、港大等70多所高校讲过创业课，其中清华属于正式的学分课。致力于打造真正面向未来的科研创业学校。
                </p>
              </div>
            </div>

            {/* On the Lookout For Section */}
            <div
              ref={(el) => (sectionsRef.current[2] = el)}
              className="flex flex-col gap-6 opacity-0 translate-y-5 transition-all duration-600 ease-out"
            >
              <div className="text-sm text-gray-400 font-semibold uppercase tracking-wider">
                On the Lookout For
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-base text-gray-600 leading-relaxed">
                  <strong className="font-semibold text-black">2025是创业的黄金年份</strong>
                  ，不是因为热钱多，而是因为技术范式真正发生了变化。
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  AI正在重塑各行各业，机会不是留给准备好的人，而是留给能看清趋势、愿意下场的人。这是几十年来第一次普通人可以靠一套电脑+想法，参与重构行业底层逻辑的时代。你可以是学生、工程师、内容创作者，甚至是刚辞职的打工人——只要你能抓住一个真实需求，就可能做出一件不小的事。
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  但从0到1不是靠运气，更不是靠模仿。作为一位连续创业者和投资人，我参与过对10万+项目的判断，投资了550多家公司，见过无数团队在创业第一步就走偏——方向错、表达弱、融资慢，最后输在认知和节奏上。
                </p>
                <p className="text-base text-gray-600 leading-relaxed">如果你正在准备融资，或者已经在路上，我可以帮你看清：</p>
                <div className="my-4 pl-6 text-gray-600 text-[0.95rem] leading-relaxed">
                  • 你的BP是否讲对了那个"能打动投资人也能打动用户"的核心故事？
                  <br />
                  • 你现在的方向是不是投错了时代的节奏点？
                  <br />
                  • 哪种融资方式最适合你？投资人到底怎么看你现在这轮？
                  <br />• 如何少走弯路，快速让别人看懂你、信你、愿意投你？
                </div>
                <p className="text-base text-gray-600 leading-relaxed">
                  我的角色不是导师，而是一个站在你旁边的合伙人——从投资人角度，替你找风险，替你放大亮点。
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  创业永远不容易，但现在，可能是你一生中逆转命运的最好窗口。其实，这几年大量投资之后，我发现大多数人在创业这件事上，缺乏的只是认知和勇气。你来见我聊一次，可能不会直接拿到钱，但你会知道"为什么别人还拿到了钱，而你没拿到"。
                </p>
              </div>
            </div>

            {/* Media Section */}
            <div
              ref={(el) => (sectionsRef.current[3] = el)}
              className="flex flex-col gap-6 pt-16 border-t border-gray-200 opacity-0 translate-y-5 transition-all duration-600 ease-out"
            >
              <div className="text-sm text-gray-400 font-semibold uppercase tracking-wider">
                In the Media
              </div>
              <div className="flex flex-col gap-4">
                <a
                  href="https://example.com/article1"
                  className="inline-flex items-center gap-2 text-base text-black no-underline transition-colors duration-300 w-fit hover:text-gray-600 group"
                >
                  Featured in Sequoia Report
                  <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">→</span>
                </a>
                <a
                  href="https://example.com/article2"
                  className="inline-flex items-center gap-2 text-base text-black no-underline transition-colors duration-300 w-fit hover:text-gray-600 group"
                >
                  YC China: The Early Days
                  <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">→</span>
                </a>
                <a
                  href="https://example.com/article3"
                  className="inline-flex items-center gap-2 text-base text-black no-underline transition-colors duration-300 w-fit hover:text-gray-600 group"
                >
                  On Founding in 2025
                  <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">→</span>
                </a>
              </div>
            </div>

            {/* Contact CTA */}
            <div
              ref={(el) => (sectionsRef.current[4] = el)}
              className="mt-12 p-8 bg-gray-50 border border-gray-100 rounded-lg opacity-0 translate-y-5 transition-all duration-600 ease-out"
            >
              <div className="text-sm text-black mb-4 font-semibold">Ready to Build?</div>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                If you're building something meaningful and want to discuss strategy, fundraising, or just need
                perspective from someone who's been there, let's talk.
              </p>
              <a
                href="mailto:roderick@n1.com"
                className="inline-block py-3 px-8 bg-black text-white no-underline text-sm font-semibold border border-black cursor-pointer transition-all duration-300 hover:bg-transparent hover:text-black"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-[1400px] mx-auto px-12 py-16 pb-8 border-t border-gray-100 flex justify-between items-start gap-8 flex-wrap">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-gray-400">
            <strong className="text-black">Contact</strong>
          </p>
          <a
            href="mailto:roderick@n1.com"
            className="text-black no-underline transition-opacity duration-300 hover:opacity-70"
          >
            roderick@n1.com
          </a>
          <p className="mt-4 text-sm text-gray-400">© 2025 N1. Building the Future.</p>
        </div>
        <div className="flex gap-8 text-sm">
          <Link to="/" className="text-gray-400 no-underline transition-colors duration-300 hover:text-black">
            Home
          </Link>
          <Link
            to="/#manifesto"
            className="text-gray-400 no-underline transition-colors duration-300 hover:text-black"
          >
            Manifesto
          </Link>
          <Link to="/apply" className="text-gray-400 no-underline transition-colors duration-300 hover:text-black">
            Join
          </Link>
          <a
            href="https://blog.n1.com"
            className="text-gray-400 no-underline transition-colors duration-300 hover:text-black"
          >
            Blog
          </a>
        </div>
        <div className="w-full text-center text-xs text-gray-400 mt-8">© 2025 N1</div>
      </footer>
    </div>
  );
}
