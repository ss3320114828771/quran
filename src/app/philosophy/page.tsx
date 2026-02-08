"use client";
import AnimatedBox from '@/components/AnimatedBox';

export default function PhilosophyPage() {
  return (
    <div className="pt-24 pb-20 px-6 min-h-screen relative overflow-hidden">
      {/* Dynamic RGB Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/10 via-slate-950 to-slate-950 -z-20" />

      <div className="max-w-5xl mx-auto">
        {/* Title Section */}
        <div className="mb-16 border-b border-white/10 pb-10">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-white">
            The <span className="text-emerald-500">Philosophy</span> <br />
            of the Holy Quran
          </h1>
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
            A profound exploration into the metaphysical and ethical framework that 
            governs the relationship between the Creator, the human soul, and the universe.
          </p>
        </div>

        {/* Section 1: The Concept of Tawhid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold mb-6 text-cyan-400">01. Oneness & Unity (Tawhid)</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                The primary philosophy of the Quran is the absolute Oneness of God. This is not just a 
                theological claim, but a philosophical foundation for the **Unity of Mankind**.
              </p>
              <p>
                When the Source is one, the creation is inherently connected. This eliminates 
                superiority based on race, class, or geography, establishing a global brotherhood.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2 group">
            <div className="relative overflow-hidden rounded-3xl border border-white/20">
              <img src="/n1.jpeg" alt="Divine Unity" className="w-full h-80 object-cover group-hover:scale-110 transition duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </div>

        {/* Section 2: Intellect and Observation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="group">
            <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
              <img src="/n2.jpeg" alt="Scientific Observation" className="w-full h-80 object-cover group-hover:scale-110 transition duration-700" />
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6 text-emerald-400">02. Reason & Reflection ('Aql)</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Unlike many philosophical systems that separate faith from reason, the Quran 
                commands humans to <strong>"Think," "Reflect," and "Observe."</strong>
              </p>
              <p>
                It presents the natural world as a "Book of Signs" (Ayat). The philosophy here 
                is that scientific discovery is a form of worship, as it unveils the 
                complexity and wisdom of the Divine Architect.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: The Middle Path */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold mb-6 text-pink-400">03. The Balanced Nation (Wasat)</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                The Quranic philosophy rejects both extreme asceticism (abandoning the world) 
                and extreme materialism (forgetting the soul).
              </p>
              <p>
                It advocates for the <strong>"Middle Path"</strong>—engaging with the world 
                productively while maintaining a heart anchored in the Eternal.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2 relative">
             <img src="/ne.jpeg" alt="The Middle Path" className="rounded-3xl border border-white/10 shadow-2xl" />
             <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-pink-500/20 blur-2xl rounded-full" />
          </div>
        </div>

        {/* Explanatory Note Component */}
        <AnimatedBox title="Summary Explanatory Note" className="bg-emerald-500/5">
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-gray-200">
              In summary, the philosophy of the Quran is **Existential Purpose**. It 
              answers the three fundamental questions of every human: 
              <em> Where did I come from? Why am I here? Where am I going? </em>
              By providing a comprehensive ethical code (Sharia) alongside a profound 
              spiritual truth (Haqiqa), it ensures that human progress is never 
              divorced from human morality.
            </p>
          </div>
        </AnimatedBox>
      </div>
    </div>
  );
}