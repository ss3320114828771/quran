"use client";
import AnimatedBox from '@/components/AnimatedBox';

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 px-6 min-h-screen relative">
      {/* Background RGB Ambient Glow */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-gray-400">Reach out for guidance, suggestions, or collaborations.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Side: Contact Form */}
          <div className="bg-slate-900/50 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6 text-emerald-400">Send a Message</h2>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                  <input type="text" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all text-white" placeholder="hafiz sajid " />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all text-white" placeholder="sajidsyedhafizsajidsyed@gmail.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Subject</label>
                <input type="text" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all text-white" placeholder="Guidance Inquiry" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all text-white" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 text-white font-bold hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all active:scale-95">
                Send Message
              </button>
            </form>
          </div>

          {/* Right Side: Info & Directions */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <AnimatedBox title="Visit Us">
                <p className="text-sm">village adlana dist chiniot <br />bhawana city </p>
              </AnimatedBox>
              <AnimatedBox title="Call/WhatsApp">
                <p className="text-sm">0923084591993<br />Available 24/7</p>
              </AnimatedBox>
            </div>

            {/* Directions / Map Placeholder */}
            <div className="relative group rounded-3xl overflow-hidden border border-white/10 h-64">
               <div className="absolute inset-0 bg-slate-800 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
                  </div>
                  <h3 className="text-white font-bold mb-2">Our Location</h3>
                  <p className="text-gray-400 text-xs">Click below to open in Google Maps</p>
                  <button className="mt-4 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-xs hover:bg-white/10 transition">
                    Open Map Directions
                  </button>
               </div>
            </div>

            {/* Social Media Link Grid */}
            <div>
              <h3 className="text-white font-semibold mb-4 ml-2">Follow our Journey</h3>
              <div className="flex flex-wrap gap-3">
                {['WhatsApp', 'YouTube', 'GitHub', 'Twitter', 'Facebook'].map((social) => (
                  <button key={social} className="px-5 py-2 rounded-full bg-slate-800 border border-white/5 text-sm text-gray-400 hover:border-emerald-500/50 hover:text-emerald-400 transition-all">
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}