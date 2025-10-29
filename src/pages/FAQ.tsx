import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function FAQ() {
  const faqItemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    faqItemsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const faqData = [
    {
      section: '关于N1',
      questions: [
        {
          q: 'N1到底是什么?',
          a: 'N1是一场实验,面向14至22岁相信未来可以被重新发明的年轻人。我们不是学校、加速器或基金。我们是一个社群,致力于构建属于AI时代的创业文明。',
        },
        {
          q: 'N1和学校有什么区别?',
          a: '学校教你已经被做过的事。N1帮你建造还没被建造过的东西。这里没有教室、没有成绩、没有考试。我们相信学习即实践,失败是最好的导师。\n\n重要的是思想,而不是文凭。下一代改变世界的人,不会来自一张纸。他们来自想法、勇气,和行动。',
        },
        {
          q: 'N1和加速器有什么区别?',
          a: '加速器通常提供资金和短期指导,目标是快速放大。N1是长期的、哲学性的。我们关心的不是快速成功,而是真正的成长。\n\n你有两年时间追求对你来说真正重要的想法。这是足够长去做出改变,足够短去保持专注。',
        },
      ],
    },
    {
      section: '我可以参加吗',
      questions: [
        {
          q: '参加N1有年龄限制吗?',
          a: '我们的目标人群是14至22岁的年轻人。但最重要的不是年龄——是你对改变世界的承诺和独立思考的能力。年龄只是数字。心态才是一切。',
        },
        {
          q: '我需要有创业经验吗?',
          a: '不需要。我们寻找的是好奇心、勇气和独立思考的能力。经验可以学到。信念改不了。\n\n最好的创业者不是那些开过最多公司的人,而是那些最敢于尝试的人。',
        },
        {
          q: '我需要有一个idea才能申请吗?',
          a: '不需要。我们不是在寻找完美的idea——我们在寻找完美的心态。好的idea会在你的行动中显现。\n\n很多伟大的创始人最开始连知道自己要做什么都不知道。他们只是开始建造,然后世界向他们展示了方向。',
        },
      ],
    },
    {
      section: '申请和选择',
      questions: [
        {
          q: '如何申请N1?',
          a: '访问我们的申请页面并填写申请表。我们会审阅你的答案,了解你是谁、你信什么、你想建造什么。这不是一个传统的申请——它更像一次对话。\n\n我们关心的是你的想法和勇气,不是你的简历。',
        },
        {
          q: '选择过程需要多长时间?',
          a: '通常4-8周。我们会进行多轮审查。如果你进入了下一轮,我们可能会邀请你参加面试或一对一的对话。\n\n我们会和你深入讨论你的想法、你为什么想做这件事,以及你如何看待改变。',
        },
        {
          q: '我会得到什么?',
          a: '资源支持、导师指导、以及由创始人、投资人、工程师和思想家组成的网络。最重要的是——一个允许你用双手改造世界的地方。\n\n你会有时间、空间和支持去追求你的想法。你会有人相信你,即使你自己还不相信自己。',
        },
      ],
    },
    {
      section: '参加后',
      questions: [
        {
          q: 'N1需要多长时间?',
          a: '两年。这足够长,让你真正做出改变。足够短,让你保持专注。两年足以从想法到产品,从产品到市场。',
        },
        {
          q: '我可以同时上学吗?',
          a: '可以。但我们建议你专注于一件事。真正的学习需要专注。如果你决定全力投入N1,我们会支持你。',
        },
      ],
    },
  ];

  let itemIndex = 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="w-full bg-white border-b border-gray-200 px-12 py-8">
        <nav className="max-w-[1200px] mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-black tracking-[2px] text-black no-underline hover:text-gray-600 transition-colors duration-150">
            N1
          </Link>
          <div className="flex gap-8 items-center">
            <Link
              to="/"
              className="text-base text-gray-600 no-underline font-medium transition-colors duration-150 hover:text-black"
            >
              Home
            </Link>
            <a
              href="#faq"
              className="text-base text-gray-600 no-underline font-medium transition-colors duration-150 hover:text-black"
            >
              FAQ
            </a>
            <Link
              to="/#join"
              className="text-base text-white no-underline font-semibold py-3 px-8 bg-black rounded-thiel transition-all duration-150 hover:bg-gray-800"
            >
              Apply
            </Link>
          </div>
        </nav>
      </header>

      {/* FAQ Intro */}
      <section className="max-w-[1000px] mx-auto px-12 pt-24 pb-16">
        <h1 className="text-6xl font-bold leading-tight mb-6 text-black">常见问题</h1>
        <p className="text-2xl font-normal text-gray-600 leading-relaxed mb-4">
          关于N1,你想知道的一切。
        </p>
        <p className="text-lg text-gray-500 leading-relaxed">
          如果你的问题没有在这里找到答案,请随时{' '}
          <a
            href="mailto:team@n1.com"
            className="text-black font-semibold no-underline transition-colors duration-150 hover:text-gray-600 border-b border-black"
          >
            联系我们
          </a>
          。
        </p>
      </section>

      {/* FAQ Content */}
      <section id="faq" className="max-w-[900px] mx-auto px-12 pb-24">
        {faqData.map((group, groupIdx) => (
          <div key={groupIdx}>
            {/* Section Divider */}
            <div className="my-20 py-12 border-t border-b border-gray-200 text-center opacity-0 animate-fade-in-up">
              <h2 className="text-2xl font-bold text-black tracking-tight">{group.section}</h2>
            </div>

            {/* Questions */}
            {group.questions.map((item, idx) => {
              const currentIndex = itemIndex++;
              return (
                <div
                  key={idx}
                  ref={(el) => (faqItemsRef.current[currentIndex] = el)}
                  className="mb-8 flex gap-4 opacity-0 transition-all duration-[600ms] ease-out [&.visible_.faq-answer]:max-h-[800px] [&.visible_.faq-answer]:opacity-100"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  {/* Avatar */}
                  <div className="w-9 h-9 min-w-[36px] flex items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-500 mt-1">
                    Q
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    {/* Question Bubble */}
                    <div className="bg-gray-50 border border-gray-200 rounded-[20px] py-5 px-6 cursor-pointer transition-all duration-150 font-semibold text-black text-lg leading-normal hover:bg-gray-100">
                      {item.q}
                    </div>

                    {/* Answer */}
                    <div className="faq-answer max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.320,1)] mt-2">
                      <div className="bg-white border border-gray-200 rounded-[20px] p-6 text-gray-600 text-lg leading-relaxed font-normal mt-3">
                        {item.a.split('\n\n').map((paragraph, pIdx) => (
                          <p key={pIdx} className={pIdx < item.a.split('\n\n').length - 1 ? 'mb-4' : ''}>
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="max-w-[900px] mx-auto px-12 py-32 border-t border-gray-200 text-center">
        <h2 className="text-4xl font-bold mb-8 text-black">还有疑问?</h2>
        <p className="text-xl text-gray-600 mb-12 leading-relaxed">
          我们很乐意倾听。直接联系我们,我们会尽快回复。
        </p>
        <a
          href="mailto:team@n1.com"
          className="inline-block py-4 px-12 bg-black text-white text-lg font-bold cursor-pointer transition-all duration-150 no-underline tracking-wide rounded-thiel hover:bg-gray-800"
        >
          联系我们
        </a>
      </section>

      <Footer />
    </div>
  );
}
