import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRainbow, FaBars, FaTimes, FaArrowDown } from 'react-icons/fa';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVibgyor, setIsVibgyor] = useState(false);

  useEffect(() => {
    const enabled = localStorage.getItem('vibgyor') === 'true';
    setIsVibgyor(enabled);
    document.documentElement.classList.add('dark');
    document.documentElement.classList.toggle('vibgyor', enabled);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleVibgyor = () => {
    setIsVibgyor((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('vibgyor', next);
      localStorage.setItem('vibgyor', String(next));
      return next;
    });
  };

  const menuItems = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#projects' },
    { label: 'Notes', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 z-[100] w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#f6f1e7]/90 dark:bg-[#171310]/90 backdrop-blur-md border-b border-[#ddd2bd] dark:border-[#3b332a]'
          : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="no-underline flex items-baseline gap-1.5 group">
          <span className="font-display text-2xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
            Abhishek<span className="text-[#bc4420] dark:text-[#e07b4e]">.</span>
          </span>
          <span className="hidden sm:inline font-hand text-lg text-[#6f6455] dark:text-[#a79b89] group-hover:text-[#bc4420] transition-colors -rotate-2 inline-block">
            (yep, that's me)
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[15px] font-medium text-[#211a13] dark:text-[#ede5d6] no-underline hover:text-[#bc4420] dark:hover:text-[#e07b4e] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={toggleVibgyor}
            aria-label={isVibgyor ? 'Turn off VIBGYOR effect' : 'Turn on VIBGYOR effect'}
            aria-pressed={isVibgyor}
            title={isVibgyor ? 'VIBGYOR effect on' : 'Enable VIBGYOR effect'}
            className="vibgyor-control w-9 h-9 flex items-center justify-center rounded-full border border-[#ede5d6]/25 text-[#ede5d6] hover:bg-[#ede5d6] hover:text-[#171310] transition-all"
          >
            <FaRainbow className="text-sm" />
          </button>
          <a
            href="https://drive.google.com/file/d/1Pw205EJbTDjPZVVUpcuQQfN-IQ3hNngF/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md bg-[#211a13] dark:bg-[#ede5d6] text-[#f6f1e7] dark:text-[#171310] no-underline hover:bg-[#bc4420] dark:hover:bg-[#e07b4e] transition-colors"
          >
            <FaArrowDown className="text-[10px]" /> Résumé
          </a>
        </nav>

        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleVibgyor}
            aria-label={isVibgyor ? 'Turn off VIBGYOR effect' : 'Turn on VIBGYOR effect'}
            aria-pressed={isVibgyor}
            title={isVibgyor ? 'VIBGYOR effect on' : 'Enable VIBGYOR effect'}
            className="vibgyor-control w-9 h-9 flex items-center justify-center rounded-full border border-[#ede5d6]/25 text-[#ede5d6]"
          >
            <FaRainbow className="text-sm" />
          </button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#211a13] dark:bg-[#ede5d6] text-[#f6f1e7] dark:text-[#171310]"
          >
            {isMenuOpen ? <FaTimes className="text-xs" /> : <FaBars className="text-xs" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-white dark:bg-[#211b16] border-b border-[#ddd2bd] dark:border-[#3b332a]"
          >
            <div className="px-6 py-4 flex flex-col">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3 font-display text-xl text-[#211a13] dark:text-[#ede5d6] no-underline border-b border-dashed border-[#ddd2bd] dark:border-[#3b332a] last:border-0"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
