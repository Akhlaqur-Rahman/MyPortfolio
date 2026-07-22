import React from 'react';
import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-dark-bg border-t border-white/5 pt-12 pb-8 z-10">
      {/* Glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/5 items-center md:items-start text-center md:text-left">

  


          {/* Logo & Brief */}
        <div className="flex flex-col items-center md:items-start space-y-3">
  <div className="flex items-center space-x-2">
    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center font-display font-extrabold text-white">
      A
    </div>
    <span className="font-display font-bold text-lg text-white">
      <span className="text-primary">Akhlaqur</span> Rahman
    </span>
  </div>

  <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
    Full Stack MERN Developer passionate about building scalable web
    applications, AI-powered solutions, and production-ready software using
    React, Node.js, MongoDB, Next.js, and Generative AI.
  </p>
</div>

          {/* Contact Quick Details */}
         <div className="flex flex-col items-center md:items-start space-y-2">
  <h4 className="text-white font-display font-semibold text-sm uppercase tracking-wider mb-2">
    Get In Touch
  </h4>

  <div className="flex items-center space-x-2 text-gray-400 text-sm">
    <Mail className="w-4 h-4 text-primary" />
    <a href="mailto:akhlaqurrahman2004@gmail.com">
      akhlaqurrahman2004@gmail.com
    </a>
  </div>

  <div className="flex items-center space-x-2 text-gray-400 text-sm">
    <Phone className="w-4 h-4 text-primary" />
    <a href="tel:+91XXXXXXXXXX">+91 XXXXXXXXXX</a>
  </div>

  <div className="flex items-center space-x-2 text-gray-400 text-sm">
    <MapPin className="w-4 h-4 text-primary" />
    <span>Chandigarh, India</span>
  </div>
</div>


      

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-end space-y-4">
            <h4 className="text-white font-display font-semibold text-sm uppercase tracking-wider">
              Follow Me
            </h4>
            <div className="flex space-x-3">
              <a
                href="https://github.com/Akhlaqur-Rahman"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glassmorphism-light border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/akhlaqurrahman2004/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glassmorphism-light border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <a
              href="#hero"
              onClick={handleScrollToTop}
              className="text-xs text-accent hover:text-white transition-colors duration-200"
            >
              Back to top
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
      <p className="flex flex-wrap justify-center items-center gap-1">
  Designed & Developed by
  <span className="text-white font-semibold">Akhlaqur Rahman</span>
  using
  <span className="text-primary font-medium"> React</span>,
  <span className="text-primary font-medium"> Tailwind CSS</span>,
  <span className="text-primary font-medium"> Framer Motion</span>,
  <span className="text-primary font-medium"> Vite</span> &
  <span className="text-primary font-medium"> Modern UI/UX</span>.
</p>

     </div>
    </footer>
  );
};

export default Footer;
