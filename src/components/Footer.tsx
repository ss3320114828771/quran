"use client";
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'WhatsApp', url: 'https://wa.me/yourlink', color: 'hover:text-green-400' },
    { name: 'YouTube', url: 'https://youtube.com/yourlink', color: 'hover:text-red-500' },
    { name: 'Facebook', url: 'https://facebook.com/yourlink', color: 'hover:text-blue-500' },
    { name: 'GitHub', url: 'https://github.com/yourlink', color: 'hover:text-purple-400' },
    { name: 'Twitter', url: 'https://twitter.com/yourlink', color: 'hover:text-sky-400' },
  ];

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-slate-950/50 backdrop-blur-md">
      {/* Top Accent Line (RGB Animation Effect) */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              QURAN GUIDANCE
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Providing a digital gateway to the eternal wisdom of the Holy Quran. 
              Built with modern technology for a timeless message.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-emerald-400 transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-emerald-400 transition">About Us</Link></li>
              <li><Link href="/philosophy" className="hover:text-emerald-400 transition">Philosophy</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-400 transition">Contact & Directions</Link></li>
            </ul>
          </div>

          {/* Connect Column (Social Media) */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect With Us</h3>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-sm text-gray-400 transition-colors duration-300 ${social.color} font-medium`}
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter/Suggestion Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">Suggestions</h3>
            <p className="text-xs text-gray-500 mb-4">Help us improve your experience.</p>
            <button className="w-full py-2 px-4 rounded-lg bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 text-sm hover:bg-emerald-500 hover:text-white transition-all duration-300">
              Send Feedback
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 text-center md:text-left">
            © {currentYear} Quran Guidance Platform. All rights reserved. 
            <span className="block md:inline ml-0 md:ml-2 italic">Peace be upon those who follow the guidance.</span>
          </p>
          
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] uppercase tracking-widest text-gray-400">System Live</span>
          </div>
        </div>
      </div>
    </footer>
  );
}