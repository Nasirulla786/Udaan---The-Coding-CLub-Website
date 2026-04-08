import { Instagram, Mail, Phone, MapPin, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20 -z-10">
        <div className="absolute top-0 -left-96 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 -right-96 w-96 h-96 bg-cyan-600 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="animate-fadeInUp">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <img
                    src="/logo.jpeg"
                    alt="Udaan Logo"
                    className="h-10 w-10 rounded-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold gradient-text">Udaan</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-2">
                The Endless Journey
              </p>
              <p className="text-gray-500 text-xs italic">
                Empowering innovation through technology
              </p>
            </div>

            {/* Quick Links */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'About', 'Events', 'Gallery', 'Contact'].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <h4 className="text-lg font-bold mb-6">Connect With Us</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-blue-400 flex-shrink-0 mt-1" />
                  <a
                    href="mailto:udaan@coeruniversity.ac.in"
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm break-all"
                  >
                    udaan@coeruniversity.ac.in
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                  <a
                    href="tel:+919759688284"
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                  >
                    +91 97596 88284
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-1" />
                  <span className="text-gray-400 text-sm">
                    College of Smart Computing, University Campus
                  </span>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
              <h4 className="text-lg font-bold mb-6">Follow Us</h4>
              <div className="flex gap-4 mb-8">
                <a
                  href="https://www.instagram.com/udaan_tech2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-800 hover:bg-gradient-to-br hover:from-blue-500 hover:to-cyan-500 rounded-lg transition-all duration-300 hover:shadow-glow"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="mailto:udaan@coeruniversity.ac.in"
                  className="p-3 bg-slate-800 hover:bg-gradient-to-br hover:from-blue-500 hover:to-cyan-500 rounded-lg transition-all duration-300 hover:shadow-glow"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-slate-800 hover:bg-gradient-to-br hover:from-blue-500 hover:to-cyan-500 rounded-lg transition-all duration-300 hover:shadow-glow"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>

              <div className="glass-dark p-4 rounded-lg">
                <p className="text-xs text-gray-400">
                  <span className="text-blue-400 font-semibold">🎨 Designed & Built</span> with passion by the Udaan Team
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-700/50 pt-8">
            {/* Bottom Info */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400">
              <p>
                &copy; {currentYear} <span className="text-blue-400 font-semibold">Udaan - The Endless Journey</span> • College of Smart Computing (COSC)
              </p>
              <p>
                Crafted with <span className="text-cyan-400">💙</span> for innovators
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
