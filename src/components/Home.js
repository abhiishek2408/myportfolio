import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaArrowDown } from 'react-icons/fa';
import mypic from '../image/mypic.jpg';

const socials = [
  { label: 'GitHub', icon: <FaGithub />, href: 'https://github.com/abhiishek2408' },
  { label: 'LinkedIn', icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/abhishek-yadav-829212257/' },
  { label: 'Email', icon: <FaEnvelope />, href: 'mailto:abhishekydv2408@gmail.com' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: 'easeOut' },
  }),
};

const Home = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden pt-20 pb-8">
      {/* faint dotted notebook grid */}
      <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />
      <div className="absolute -right-10 top-24 font-display italic text-[220px] leading-none text-[#211a13]/[0.04] dark:text-[#ede5d6]/[0.04] select-none pointer-events-none hidden lg:block">
        A
      </div>

      <div className="relative max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        {/* ---- text ---- */}
        <div className="lg:col-span-7">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2.5 text-sm text-[#6f6455] dark:text-[#a79b89] border border-dashed border-[#bc4420]/50 dark:border-[#e07b4e]/50 rounded-full px-4 py-1.5 mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
            Open to internships &amp; project work
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#211a13] dark:text-[#ede5d6]"
          >
            Hi, I&apos;m Abhishek.
            <br />
            I build full-stack
            <br />
            <span className="scribble italic">web apps.</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-5 text-lg leading-relaxed text-[#6f6455] dark:text-[#a79b89] max-w-xl"
          >
            I&apos;m a 2026 B.Tech CSE graduate from LPU and a React Native app developer. I build
            full-stack web apps with React, Node.js and Laravel, alongside mobile apps with React Native.
          </motion.p>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-3 font-hand text-2xl text-[#bc4420] dark:text-[#e07b4e] -rotate-1 origin-left"
          >
            Outside of coding, I enjoy cricket and puzzles.
          </motion.p>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-6 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#211a13] dark:bg-[#ede5d6] text-[#f6f1e7] dark:text-[#171310] font-semibold text-[15px] no-underline hover:bg-[#bc4420] dark:hover:bg-[#e07b4e] hover:text-white transition-colors"
            >
              <FaArrowDown className="text-xs" /> See what I&apos;ve built
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 rounded-md border border-[#211a13]/35 dark:border-[#ede5d6]/35 text-[#211a13] dark:text-[#ede5d6] font-semibold text-[15px] no-underline hover:border-[#bc4420] hover:text-[#bc4420] dark:hover:text-[#e07b4e] transition-colors"
            >
              Say hello
            </a>
            <div className="flex items-center gap-2.5 ml-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-[#211a13]/25 dark:border-[#ede5d6]/25 text-[#211a13] dark:text-[#ede5d6] hover:bg-[#211a13] hover:text-[#f6f1e7] dark:hover:bg-[#ede5d6] dark:hover:text-[#171310] transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 pt-4 border-t border-dashed border-[#cbbb9d] dark:border-[#3b332a] flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#6f6455] dark:text-[#a79b89]"
          >
            <span><span className="font-display font-semibold text-[#211a13] dark:text-[#ede5d6]">B.Tech CSE ’26</span> · LPU, Punjab</span>
            <span><span className="font-display font-semibold text-[#211a13] dark:text-[#ede5d6]">From</span> Ghazipur, UP</span>
            <span><span className="font-display font-semibold text-[#211a13] dark:text-[#ede5d6]">Build with</span> React · React Native · Node · Laravel</span>
          </motion.div>
        </div>

        {/* ---- photo, taped polaroid style ---- */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-5 relative mx-auto w-full max-w-sm"
        >
          {/* hand-drawn arrow + note */}
          <div className="hidden md:flex absolute -top-12 -left-6 items-end gap-1 z-20 -rotate-6">
            <span className="font-hand text-2xl text-[#bc4420] dark:text-[#e07b4e]">that&apos;s me</span>
            <svg width="52" height="38" viewBox="0 0 52 38" fill="none" className="text-[#bc4420] dark:text-[#e07b4e]">
              <path d="M6 4 C 22 22, 34 26, 45 28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M37 23 L46 29 L36 33" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="relative bg-white dark:bg-[#211b16] p-3.5 pb-4 shadow-[0_18px_40px_rgba(33,26,19,0.16)] border border-[#e7ddc9] dark:border-[#3b332a] rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
            <div className="tape absolute -top-3 left-8 w-24 h-6 -rotate-6 z-10" />
            <div className="tape absolute -top-3 right-8 w-24 h-6 rotate-3 z-10" />
            <img
              src={mypic.src}
              alt="Abhishek Yadav"
              className="w-full h-[380px] object-cover object-top"
            />
            <p className="font-hand text-center text-2xl text-[#6f6455] dark:text-[#a79b89] mt-3">
              At a college fest.
            </p>
          </div>

          {/* sticky note */}
          <div className="absolute -bottom-6 -left-4 sm:-left-10 bg-amber-200 text-stone-800 px-4 py-3 w-40 -rotate-6 shadow-md z-20">
            <p className="font-hand text-lg leading-tight">B.Tech CSE graduate · LPU &apos;26</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
