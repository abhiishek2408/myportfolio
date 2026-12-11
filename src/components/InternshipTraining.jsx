import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';

const defaultExperiences = [
  {
    role: 'Full Stack Web Development Intern',
    company: 'Edu-versity',
    duration: 'Feb 2026 — Apr 2026',
    description:
      'Worked on production-style full-stack apps end to end — pages, APIs and the database. Mostly learned how professional teams review code (and how much of the job is reading error messages properly).',
    link: 'https://drive.google.com/file/d/1eTviaknjwV3XdiU5vJ6M4h5nzi5v9rKy/view?usp=sharing',
  },
  {
    role: 'Data Structures & Algorithms',
    company: 'GeeksforGeeks',
    duration: '3 months · 2024',
    description:
      'Trees, graphs and dynamic programming — the unglamorous stuff that quietly makes everything else faster. Finished the course and kept a notebook of patterns I actually reuse.',
    link: 'https://drive.google.com/file/d/15_I81DvEqp-VEo-oxMtaQUIHPfNlHNVk/view?usp=sharing',
  },
  {
    role: 'Open Source Contributor',
    company: 'GitHub community',
    duration: '2024 — present',
    description:
      'Small fixes and UI improvements on JavaScript projects. Nothing glamorous, but it taught me to read other people\'s code before touching anything.',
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
          (the certificates are real, promise)
        </span>
      </div>

      <div>
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-7 border-t border-[#ddd2bd] dark:border-[#3b332a] last:border-b group"
          >
            <div className="md:col-span-2">
              <span className="font-label text-[11px] text-[#6f6455] dark:text-[#a79b89]">{exp.duration}</span>
            </div>
            <div className="md:col-span-10">
              <h4 className="font-display text-xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
                {exp.role}
                <span className="text-[#bc4420] dark:text-[#e07b4e]"> · {exp.company}</span>
              </h4>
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
