"use client";
import AnimatedBox from '@/components/AnimatedBox';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 px-6 min-h-screen relative overflow-hidden">
      {/* Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-600/10 blur-[120px] rounded-full -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Our Mission
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            We aim to present the Holy Quran not just as a religious text, but as a 
            <strong> complete constitutional framework</strong> for human success, ethics, and spiritual evolution.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img 
              src="/n1.jpeg" 
              alt="Quranic Wisdom" 
              className="relative rounded-2xl shadow-2xl w-full object-cover aspect-video md:aspect-auto"
            />
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">The Ultimate Guidance</h2>
            <p className="text-gray-300 leading-relaxed">
              The Quran is described as <span className="text-emerald-400 font-semibold italic">"Hudan lil-nas"</span> (Guidance for Mankind). 
              Our platform is dedicated to exploring the depths of its philosophy, from social justice 
              to scientific miracles, providing a roadmap for contemporary living.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 h-5 w-5 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                </div>
                <p className="text-gray-400"><span className="text-white font-medium">Holistic Approach:</span> Balancing the body, mind, and soul.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-5 w-5 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500">
                  <div className="h-2 w-2 rounded-full bg-cyan-500" />
                </div>
                <p className="text-gray-400"><span className="text-white font-medium">Universal Ethics:</span> Compassion for all living beings.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy Cards using AnimatedBox */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatedBox title="The Core Philosophy">
            <p className="text-sm leading-relaxed">
              At its heart, the Quranic philosophy teaches <strong>Justice ('Adl)</strong> and 
              <strong> Excellence (Ihsan)</strong>. It encourages humanity to observe the universe 
              and reflect on the signs of the Creator.
            </p>
          </AnimatedBox>

          <AnimatedBox title="Social Impact">
            <p className="text-sm leading-relaxed">
              The Quran established rights for women, orphans, and the underprivileged 
              over 1400 years ago, creating a blueprint for a balanced and fair society.
            </p>
          </AnimatedBox>

          <AnimatedBox title="Spiritual Growth">
            <p className="text-sm leading-relaxed">
              Through prayer and contemplation, the Quran guides the individual from 
              the "Self that commands evil" to the "Self at peace."
            </p>
          </AnimatedBox>
        </div>

        {/* Call to Action Section */}
        <div className="mt-20 p-10 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Have Questions About the Quran?</h3>
          <p className="text-gray-400 mb-8">Our team is here to provide resources and guidance for your journey.</p>
          <a 
            href="/contact" 
            className="inline-block px-8 py-3 rounded-full bg-emerald-500 text-slate-900 font-bold hover:bg-emerald-400 hover:scale-105 transition-all duration-300"
          >
            Contact Us Today
          </a>
        </div>
      </div>
    </div>
  );
}