import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import smilingRedBear from '../assets/bears/smiling_red_bear.svg';
import experiencedGreen from '../assets/bears/experienced_green.svg';
import experiencedPink from '../assets/bears/experienced_pink.svg';
import plainBear from '../assets/bears/plain_bear.svg';

interface PageContent {
  bear: string;
  question: string;
  answer: string;
}

export default function FAQInteractive() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const pages: PageContent[] = [
    {
      bear: smilingRedBear,
      question: 'N1 常见问题',
      answer: '关于N1实验的一切——面向相信未来可以被重新发明的年轻人',
    },
    {
      bear: smilingRedBear,
      question: 'N1到底是什么?',
      answer:
        'N1是一场实验,面向14至22岁相信未来可以被重新发明的年轻人。我们不是学校、加速器或基金。我们是一个社群,致力于构建属于AI时代的创业文明。',
    },
    {
      bear: smilingRedBear,
      question: 'N1和学校有什么区别?',
      answer:
        '学校教你已经被做过的事。N1帮你建造还没被建造过的东西。这里没有教室、没有成绩、没有考试。我们相信学习即实践,失败是最好的导师。重要的是思想,而不是文凭。下一代改变世界的人,不会来自一张纸。他们来自想法、勇气,和行动。',
    },
    {
      bear: smilingRedBear,
      question: 'N1和加速器有什么区别?',
      answer:
        '加速器通常提供资金和短期指导,目标是快速放大。N1是长期的、哲学性的。我们关心的不是快速成功,而是真正的成长。你有两年时间追求对你来说真正重要的想法。这是足够长去做出改变,足够短去保持专注。',
    },
    {
      bear: experiencedGreen,
      question: '参加N1有年龄限制吗?',
      answer:
        '我们的目标人群是14至22岁的年轻人。但最重要的不是年龄——是你对改变世界的承诺和独立思考的能力。年龄只是数字。心态才是一切。',
    },
    {
      bear: experiencedGreen,
      question: '我需要有创业经验吗?',
      answer:
        '不需要。我们寻找的是好奇心、勇气和独立思考的能力。经验可以学到。信念改不了。最好的创业者不是那些开过最多公司的人,而是那些最敢于尝试的人。',
    },
    {
      bear: experiencedGreen,
      question: '我需要有一个idea才能申请吗?',
      answer:
        '不需要。我们不是在寻找完美的idea——我们在寻找完美的心态。好的idea会在你的行动中显现。很多伟大的创始人最开始连知道自己要做什么都不知道。他们只是开始建造,然后世界向他们展示了方向。',
    },
    {
      bear: experiencedPink,
      question: '如何申请N1?',
      answer:
        '访问我们的申请页面并填写申请表。我们会审阅你的答案,了解你是谁、你信什么、你想建造什么。这不是一个传统的申请——它更像一次对话。我们关心的是你的想法和勇气,不是你的简历。',
    },
    {
      bear: experiencedPink,
      question: '选择过程需要多长时间?',
      answer:
        '通常4-8周。我们会进行多轮审查。如果你进入了下一轮,我们可能会邀请你参加面试或一对一的对话。我们会和你深入讨论你的想法、你为什么想做这件事,以及你如何看待改变。',
    },
    {
      bear: experiencedPink,
      question: '我会得到什么?',
      answer:
        '资源支持、导师指导、以及由创始人、投资人、工程师和思想家组成的网络。最重要的是——一个允许你用双手改造世界的地方。你会有时间、空间和支持去追求你的想法。你会有人相信你,即使你自己还不相信自己。',
    },
    {
      bear: plainBear,
      question: 'N1需要多长时间?',
      answer: '两年。这足够长,让你真正做出改变。足够短,让你保持专注。两年足以从想法到产品,从产品到市场。',
    },
    {
      bear: plainBear,
      question: '我可以同时上学吗?',
      answer: '可以。但我们建议你专注于一件事。真正的学习需要专注。如果你决定全力投入N1,我们会支持你。',
    },
  ];

  const totalPages = pages.length - 1;

  const goToPage = (pageNum: number) => {
    if (pageNum < 0 || pageNum > totalPages || isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(pageNum);
      setIsTransitioning(false);
    }, 300);
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 0) {
      goToPage(currentPage - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        nextPage();
      } else if (e.key === 'ArrowLeft') {
        previousPage();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-n1-beige relative overflow-x-hidden">
      {/* Progress Indicator */}
      <div className="fixed top-8 right-8 text-base text-gray-700 bg-white/90 py-2 px-5 rounded-full border border-gray-200 z-50 font-medium backdrop-blur-sm">
        {currentPage} / {totalPages}
      </div>

      {/* Back to FAQ Link */}
      <Link
        to="/faq"
        className="fixed top-8 left-8 text-base text-gray-700 bg-white/90 py-2 px-5 rounded-full border border-gray-200 hover:bg-gray-100 hover:border-gray-300 transition-all duration-150 z-50 no-underline font-medium backdrop-blur-sm"
      >
        ← 返回FAQ
      </Link>

      {/* Page Container */}
      <div className="min-h-screen flex flex-col justify-center items-center px-8 py-8">
        <div
          className={`max-w-[42rem] text-center transition-all duration-[600ms] ease-out ${
            isTransitioning ? 'opacity-0 translate-y-[-30%]' : 'opacity-100 translate-y-0'
          }`}
        >
          {/* Bear Illustration */}
          <img
            src={pages[currentPage].bear}
            alt="N1 Bear"
            className="w-[280px] h-auto mx-auto mb-12 block md:w-[280px] sm:w-[200px]"
          />

          {/* Question */}
          <h2 className="text-5xl font-bold text-gray-900 mb-8 leading-tight md:text-5xl sm:text-3xl">
            {pages[currentPage].question}
          </h2>

          {/* Answer */}
          <p className="text-xl text-gray-600 leading-relaxed mb-12 md:text-xl sm:text-lg">
            {pages[currentPage].answer}
          </p>

          {/* Start Button (only on first page) */}
          {currentPage === 0 && (
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={() => goToPage(1)}
                className="bg-gray-900 text-white border border-gray-900 rounded-full py-4 px-12 text-xl font-semibold cursor-pointer transition-all duration-150 hover:bg-gray-800 active:scale-[0.98]"
              >
                开始
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-[100]">
        <button
          onClick={previousPage}
          disabled={currentPage === 0}
          className="bg-white/90 border border-gray-200 rounded-full py-3 px-7 text-base font-medium text-gray-700 cursor-pointer transition-all duration-150 hover:bg-gray-100 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed backdrop-blur-sm"
        >
          上一个
        </button>
        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className="bg-white/90 border border-gray-200 rounded-full py-3 px-7 text-base font-medium text-gray-700 cursor-pointer transition-all duration-150 hover:bg-gray-100 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed backdrop-blur-sm"
        >
          {currentPage === totalPages ? '完成' : '下一个'}
        </button>
      </div>
    </div>
  );
}
