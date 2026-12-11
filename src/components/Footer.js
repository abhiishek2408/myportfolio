import React from 'react';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaArrowUp, FaArrowRight } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#211a13] dark:bg-[#100d0a] text-[#ede5d6]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <p className="font-label text-[11px] text-[#e07b4e] mb-4">— fin.</p>
            <p className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
              Let&apos;s build something
              <br />
              <span className="italic text-[#e07b4e]">useful.</span>
            </p>
            <p className="font-hand text-2xl text-[#a79b89] mt-4 -rotate-1 origin-left">
              (or just talk cricket, that works too)
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-5">
            <a
              href="mailto:abhishekydv2408@gmail.com"
              className="text-lg font-medium text-[#ede5d6] no-underline border-b-2 border-[#e07b4e] pb-1 hover:text-[#e07b4e] transition-colors"
            >
              abhishekydv2408@gmail.com
            </a>
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/abhiishek2408"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[#ede5d6]/30 hover:bg-[#ede5d6] hover:text-[#211a13] transition-all"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/abhishek-yadav-829212257/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[#ede5d6]/30 hover:bg-[#ede5d6] hover:text-[#211a13] transition-all"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="mailto:abhishekydv2408@gmail.com"
                aria-label="Email"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[#ede5d6]/30 hover:bg-[#ede5d6] hover:text-[#211a13] transition-all"
              >
                <FaEnvelope />
              </a>
              <a
                href="#home"
                aria-label="Back to top"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[#ede5d6]/30 hover:bg-[#e07b4e] hover:border-[#e07b4e] hover:text-white transition-all"
              >
                <FaArrowUp className="text-xs" />
              </a>
            </div>
            <nav className="flex gap-6 text-sm text-[#a79b89]">
              <a href="#about" className="no-underline hover:text-[#ede5d6] transition-colors">About</a>
              <a href="#projects" className="no-underline hover:text-[#ede5d6] transition-colors">Work</a>
              <a href="#blog" className="no-underline hover:text-[#ede5d6] transition-colors">Notes</a>
              <a href="#contact" className="no-underline hover:text-[#ede5d6] transition-colors">Contact</a>
            </nav>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#ede5d6]/15 flex flex-col sm:flex-row justify-between gap-3 text-sm text-[#a79b89]">
          <p className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-1">
            © {currentYear} Abhishek Yadav <span aria-hidden="true">·</span> Ghazipur, UP
            <FaArrowRight className="text-[10px] text-[#e07b4e]" aria-label="to" /> Punjab
          </p>
          <p className="font-hand text-lg text-[#a79b89]">built with React, debugged with patience</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
