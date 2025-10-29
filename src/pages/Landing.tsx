import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* INTRO SECTION */}
      <section className="max-w-[1200px] mx-auto px-12 pt-32 pb-24">
        <h1 className="text-7xl font-bold leading-tight mb-8 text-black">
          改变世界的实验给有想法的年轻人一个机会。
        </h1>
        <p className="text-2xl font-normal text-gray-600 leading-relaxed mb-4">
          两年。无限可能。有些想法,改变不了等待。
        </p>
        <p className="text-lg text-gray-500 mb-12 leading-relaxed max-w-4xl">
          N1是一个实验性项目,面向14至22岁相信未来可以被重新发明的年轻人。跳过或停止传统学习路径,获得资源支持和由创业者、投资人、科学家组成的导师网络。
        </p>
      </section>

      {/* WHAT SECTION */}
      <section className="max-w-[1200px] mx-auto px-12 py-24 border-t border-gray-200">
        <p className="text-sm font-bold tracking-wider text-gray-500 uppercase mb-8">
          我们的使命
        </p>
        <div className="text-xl text-gray-600 leading-relaxed max-w-4xl">
          <p>
            N1是一场实验,探索下一代人如何改变世界。我们相信,真正的教育不是传授知识,而是激发勇气。学习即实践,失败是最好的导师。我们在构建属于AI时代的创业文明。
          </p>
        </div>
      </section>

      {/* WHY SECTION */}
      <section className="max-w-[1200px] mx-auto px-12 py-24 border-t border-gray-200">
        <p className="text-sm font-bold tracking-wider text-gray-500 uppercase mb-12">
          为什么是现在
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Why Item 1 */}
          <div className="relative">
            <div className="text-8xl font-black text-gray-100 leading-none mb-8">01</div>
            <h3 className="text-2xl font-bold mb-6 text-black">一条不同的路</h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              大学教你已经被做过的事。我们帮你建造还没被建造过的东西。下一代不需要证书——他们需要勇气。
            </p>
            <div className="border-l-[3px] border-black pl-6 mt-8">
              <p className="italic text-base text-gray-500 leading-relaxed mb-2">
                "Knowledge that is acquired under compulsion obtains no hold on the mind."
              </p>
              <p className="text-sm text-gray-400">— 柏拉图</p>
            </div>
          </div>

          {/* Why Item 2 */}
          <div className="relative">
            <div className="text-8xl font-black text-gray-100 leading-none mb-8">02</div>
            <h3 className="text-2xl font-bold mb-6 text-black">自由去创造</h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              没有教室。没有成绩。没有干扰。两年时间去追求对你来说重要的想法。我们移除障碍,让你专注于构建改变世界的东西。
            </p>
            <div className="border-l-[3px] border-black pl-6 mt-8">
              <p className="italic text-base text-gray-500 leading-relaxed mb-2">
                "真正的学习,是当你决定用双手去理解世界。"
              </p>
              <p className="text-sm text-gray-400">— N1信条</p>
            </div>
          </div>

          {/* Why Item 3 */}
          <div className="relative">
            <div className="text-8xl font-black text-gray-100 leading-none mb-8">03</div>
            <h3 className="text-2xl font-bold mb-6 text-black">你的网络被解锁</h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              你获得已经改变世界的创始人、投资人和工程师的接触。连接很重要。我们提供它。但你必须去建造。
            </p>
            <div className="border-l-[3px] border-black pl-6 mt-8">
              <p className="italic text-base text-gray-500 leading-relaxed mb-2">
                "The hardest thing about being a young entrepreneur is that you haven't met everyone you'll need to know."
              </p>
              <p className="text-sm text-gray-400">— Thiel Fellowship</p>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO SECTION */}
      <section className="max-w-[1200px] mx-auto px-12 py-24 border-t border-gray-200">
        <p className="text-sm font-bold tracking-wider text-gray-500 uppercase mb-12">
          我们的宣言
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16">
          <div>
            <h4 className="text-xl font-bold mb-5 text-black">我们不是什么</h4>
            <p className="text-lg text-gray-600 leading-relaxed">
              我们不是学校。我们不是加速器。我们不是基金。我们不出售梦想,不提供快速成功的公式。
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-5 text-black">我们是什么</h4>
            <p className="text-lg text-gray-600 leading-relaxed">
              我们是一场实验。一个由相信未来可以被重新发明的人组成的社群。一个让想法变成现实的地方。
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-5 text-black">我们相信什么</h4>
            <p className="text-lg text-gray-600 leading-relaxed">
              学习即实践。失败是最好的导师。真正的教育是让人敢于开始。真正的成长发生在舒适区之外。
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-5 text-black">我们在构建什么</h4>
            <p className="text-lg text-gray-600 leading-relaxed">
              不只是一个项目,而是一个文明。属于建造者、思想家和梦想家的文明。属于AI时代的创业新秩序。
            </p>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section className="max-w-[1200px] mx-auto px-12 py-24 border-t border-gray-200 text-center">
        <p className="text-4xl font-normal text-black leading-snug tracking-tight max-w-4xl mx-auto">
          "创业是科学与艺术的结合,本质是理解世界并重写它。"
        </p>
      </section>

      {/* PILLARS SECTION */}
      <section className="max-w-[1200px] mx-auto px-12 py-24 border-t border-gray-200">
        <p className="text-sm font-bold tracking-wider text-gray-500 uppercase mb-12">
          三大支柱
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="text-left">
            <h4 className="text-xl font-bold mb-4 text-black">Learn by Doing</h4>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              真正的学习,是当你决定用双手去理解世界。不是理论,是实践。不是规划,是行动。
            </p>
            <p className="italic text-base text-gray-500 leading-normal">
              市场是最严苛的老师。
            </p>
          </div>

          <div className="text-left">
            <h4 className="text-xl font-bold mb-4 text-black">Think Independently</h4>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              独立思考不是被教会的,是被逼出来的。当你独自面对选择,你才能真正成长。
            </p>
            <p className="italic text-base text-gray-500 leading-normal">
              勇气比知识更重要。
            </p>
          </div>

          <div className="text-left">
            <h4 className="text-xl font-bold mb-4 text-black">Build with Purpose</h4>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              建造什么不重要,为什么而建造才重要。使命感让人们超越自己的极限。
            </p>
            <p className="italic text-base text-gray-500 leading-normal">
              目的给予力量。
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="max-w-[1200px] mx-auto px-12 py-24 border-t border-gray-200">
        <p className="text-sm font-bold text-gray-500 uppercase mb-12 tracking-wider">
          媒体评价
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-left">
            <p className="text-sm font-bold text-gray-400 uppercase mb-4 tracking-wide">
              — 新华社
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              "N1代表了新一代创业者的精神。他们不被传统教育束缚,用行动改变世界。"
            </p>
          </div>

          <div className="text-left">
            <p className="text-sm font-bold text-gray-400 uppercase mb-4 tracking-wide">
              — 36氪
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              "这不仅是一个孵化项目,而是一场关于教育和创业本质的实验。"
            </p>
          </div>

          <div className="text-left">
            <p className="text-sm font-bold text-gray-400 uppercase mb-4 tracking-wide">
              — 创业黑马
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              "年轻人需要的不是资金,是信念。N1给了他们信念。"
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section
        id="join"
        className="max-w-[1200px] mx-auto px-12 py-32 border-t border-gray-200 text-center"
      >
        <p className="text-3xl font-normal text-black leading-relaxed max-w-3xl mx-auto mb-16">
          无论你是创业者、投资人,还是只是好奇世界的探索者。
          <br />
          如果你相信未来仍然可以被重新发明,那就来这里。
        </p>
        <div className="flex gap-6 justify-center flex-wrap">
          <a
            href="https://example.com/apply"
            className="py-4 px-12 bg-black text-white text-lg font-bold cursor-pointer transition-all duration-150 no-underline inline-block tracking-wide rounded-thiel hover:bg-gray-800"
          >
            立即申请
          </a>
          <a
            href="https://example.com/community"
            className="py-4 px-12 bg-white text-black border-2 border-black text-lg font-semibold cursor-pointer transition-all duration-150 no-underline inline-block tracking-wide rounded-thiel hover:bg-gray-50"
          >
            加入社区
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
