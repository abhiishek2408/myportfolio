import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';

const defaultExperiences = [
  {
    role: 'Full Stack Web Development Intern',
    company: 'Edu-versity',
    duration: 'Feb 2026 — Apr 2026',
    description:
      'Worked across pages, APIs and databases on full-stack projects. I also got practice reading existing code, debugging issues and incorporating feedback from code reviews.',
    link: 'https://drive.google.com/file/d/1eTviaknjwV3XdiU5vJ6M4h5nzi5v9rKy/view?usp=sharing',
  },
  {
    role: 'Data Structures & Algorithms',
    company: 'GeeksforGeeks',
    duration: '3 months · 2024',
    description:
      'Completed a three-month course covering trees, graphs and dynamic programming. I keep notes on the patterns I use while solving problems.',
    link: 'https://drive.google.com/file/d/15_I81DvEqp-VEo-oxMtaQUIHPfNlHNVk/view?usp=sharing',
  },
  {
    role: 'Open Source Contributor',
    company: 'GitHub community',
    duration: '2024 — present',
    description:
      'Contributed small fixes and UI improvements to JavaScript projects. Reading the existing code before making a change has been an important part of that work.',
    link: 'https://github.com/abhiishek2408',
  },
];

const InternshipTraining = ({ experiences = defaultExperiences }) => {
  return (
    <div className="mt-20">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-8">
        <h3 className="font-display text-3xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
          Internships &amp; training
        </h3>
        <span className="font-hand text-xl text-[#bc4420] dark:text-[#e07b4e] -rotate-1">
          A few things I&apos;ve worked on
        </span>
      </div>

      <div className="relative ml-1 border-l border-[#bc4420]/40 dark:border-[#e07b4e]/40">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          className="group relative grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-7 pl-6 md:pl-8"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full bg-[#bc4420] ring-4 ring-[#f6f1e7] dark:bg-[#e07b4e] dark:ring-[#171310]"
            />
          <div className="md:col-span-12">
              <h4 className="font-display text-xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
                {exp.role}
                <span className="text-[#bc4420] dark:text-[#e07b4e]"> · {exp.company}</span>
              </h4>
            <span className="mt-1 block font-label text-[11px] text-[#6f6455] dark:text-[#a79b89]">{exp.duration}</span>
              <p className="mt-2 text-[15px] leading-relaxed text-[#6f6455] dark:text-[#a79b89] max-w-2xl">
                {exp.description}
              </p>
              <a
                href={exp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 text-sm font-medium text-[#bc4420] dark:text-[#e07b4e] no-underline hover:underline underline-offset-4"
              >
                View certificate <FaExternalLinkAlt className="text-[9px]" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default InternshipTraining;
