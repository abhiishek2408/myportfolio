'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Workflow from './components/Workflow';
import Contact from './components/Contact';
import Blog from './components/Blog';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import './App.css';

import { FaArrowUp } from 'react-icons/fa';

function MyPortfolio() {
  const [showScroll, setShowScroll] = React.useState(false);

  React.useEffect(() => {
    const checkScroll = () => setShowScroll(window.scrollY > 500);
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  return (
    <div className="relative w-full min-h-screen flex flex-col overflow-x-clip">
      <Navbar />
      <main>
        <section id="home"><Home /></section>
        <section id="about"><About /></section>
        <section id="projects"><Projects /></section>
        <section id="workflow"><Workflow /></section>
        <section id="blog"><Blog /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
      <CustomCursor />

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: showScroll ? 1 : 0 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-[90] w-11 h-11 bg-[#211a13] dark:bg-[#ede5d6] text-[#f6f1e7] dark:text-[#171310] rounded-full shadow-lg flex items-center justify-center hover:bg-[#bc4420] dark:hover:bg-[#e07b4e] transition-colors"
        style={{ pointerEvents: showScroll ? 'auto' : 'none' }}
      >
        <FaArrowUp className="text-xs" />
      </motion.button>
    </div>
  );
}

export default MyPortfolio;
