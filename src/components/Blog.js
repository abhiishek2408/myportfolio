import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaArrowRight } from 'react-icons/fa';

const notes = [
  {
    date: '2025',
    tag: 'Backend',
    title: 'A quick checklist for Express CORS issues',
    text: 'When a request fails, I check the allowed origin, the credentials setting and the URL the frontend is sending.',
    href: 'https://github.com/abhiishek2408/online-news-platform',
  },
  {
    date: '2024',
    tag: 'DSA',
    title: 'Notes from my DSA course',
    text: 'A short collection of the tree, graph and dynamic programming patterns I still refer to.',
    href: 'https://drive.google.com/file/d/15_I81DvEqp-VEo-oxMtaQUIHPfNlHNVk/view?usp=sharing',
  },
  {
    date: '2025',
    tag: 'Laravel',
    title: 'What I learned building LibriTrack with Laravel',
    text: 'Planning the models, migrations and user roles early helped me understand how the parts of the library system fit together.',
    href: 'https://github.com/abhiishek2408/Library-management-system',
  },
  {
    date: '2024',
    tag: 'Frontend',
    title: 'Choosing between Grid and Flexbox',
    text: 'I use Flexbox for a row or column of items, and Grid when I need to manage rows and columns together.',
    href: 'https://github.com/abhiishek2408',
  },
];

const Blog = () => {
  return (
    <section className="relative w-full py-16">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-end justify-between gap-4 mb-10"
        >
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
              Notes to self
            </h2>
          </div>
          <span className="font-hand text-2xl text-[#6f6455] dark:text-[#a79b89] -rotate-2">
            (mostly written so I don&apos;t forget the fix)
          </span>
        </motion.div>

        <div className="relative ml-1 border-l border-[#bc4420]/40 dark:border-[#e07b4e]/40">
          {notes.map((note, i) => (
            <motion.a
              key={note.title}
              href={note.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group relative grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline py-7 pl-6 pr-3 rounded-md no-underline hover:bg-white dark:hover:bg-[#211b16] transition-colors"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full bg-[#bc4420] ring-4 ring-[#f6f1e7] dark:bg-[#e07b4e] dark:ring-[#171310]"
              />
              <div className="md:col-span-11">
                <h3 className="font-display text-2xl font-semibold text-[#211a13] dark:text-[#ede5d6] group-hover:text-[#bc4420] dark:group-hover:text-[#e07b4e] transition-colors">
                  {note.title}
                </h3>
                <div className="mt-1 flex items-center gap-3">
                  <span className="font-label text-[11px] text-[#6f6455] dark:text-[#a79b89]">{note.date}</span>
                  <span className="md:hidden font-label text-[10px] text-[#bc4420] dark:text-[#e07b4e]">{note.tag}</span>
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#6f6455] dark:text-[#a79b89] max-w-2xl">
                  {note.text}
                </p>
              </div>
              <div className="hidden md:flex md:col-span-1 justify-end">
                <FaArrowRight className="text-[#bc4420] dark:text-[#e07b4e] text-sm group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 text-[15px] text-[#6f6455] dark:text-[#a79b89]"
        >
          I keep these notes alongside the code on{' '}
          <a
            href="https://github.com/abhiishek2408"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#bc4420] dark:text-[#e07b4e] no-underline hover:underline underline-offset-4"
          >
            <FaGithub className="text-base" /> GitHub
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
};

export default Blog;
