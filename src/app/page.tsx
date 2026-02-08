import Image from 'next/image';

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Advanced RGB Animated Background */}
      <div className="fixed inset-0 -z-10 animate-pulse bg-[radial-gradient(circle_at_50%_50%,_rgba(16,185,129,0.1),_rgba(59,130,246,0.1),_rgba(0,0,0,1))] shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]" />

      <section className="pt-24 pb-12 px-6 text-center">
        {/* Arabic Bismillah */}
        <h1 className="text-4xl md:text-6xl text-emerald-400 mb-8 font-serif">
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto italic">
          "The Quran: A complete way of guidance for all mankind."
        </p>
      </section>

      {/* Multicolored Boxed Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 max-w-6xl mx-auto">
        {['Wisdom', 'Peace', 'Justice'].map((item, idx) => (
          <div key={idx} className="group relative p-1 rounded-2xl bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 animate-gradient-x">
            <div className="bg-slate-900 p-8 rounded-[14px] hover:bg-transparent transition duration-500">
              <h3 className="text-2xl font-bold mb-2 group-hover:text-white">{item}</h3>
              <p className="text-gray-400">Exploring the divine pillars of life through the Holy Text.</p>
            </div>
          </div>
        ))}
      </div>

      {/* Philosophy Section */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-8 border-l-4 border-emerald-500 pl-4">The Philosophy of Quran</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <img src="/n1.jpeg" alt="Guidance" className="rounded-lg shadow-2xl hover:scale-105 transition duration-300" />
          <img src="/n2.jpeg" alt="Light" className="rounded-lg shadow-2xl hover:scale-105 transition duration-300" />
          <img src="/n3.jpeg" alt="Balance" className="rounded-lg shadow-2xl hover:scale-105 transition duration-300" />
        </div>
        <div className="prose prose-invert max-w-none bg-slate-800/50 p-8 rounded-xl backdrop-blur-md">
          <p className="text-lg leading-relaxed text-gray-200">
            The philosophy of the Quran is rooted in <strong>Tawhid (Oneness)</strong>. It is not merely a book of laws, 
            but a comprehensive map for the human soul. It balances the physical and spiritual, teaching that 
            every action in this world resonates in the hereafter. It calls for intellect, reflection, and 
            mercy towards all creation.
          </p>
        </div>
      </section>
    </div>
  );
}