import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaArrowRight } from 'react-icons/fa';

const notes = [
  {
    date: '2025',
    tag: 'Backend',
    title: 'CORS errors in Express, for the tenth time',
    text: 'The checklist I now run before panicking: origin, credentials flag, and whether the frontend URL is actually what I think it is.',
    href: 'https://github.com/abhiishek2408/online-news-platform',
  },
  {
    date: '2024',
    tag: 'DSA',
    title: 'What I actually kept from my DSA course',
    text: 'Three months of trees, graphs and DP at GeeksforGeeks. Most of it faded — here\'s the short version that didn\'t.',
    href: 'https://drive.google.com/file/d/15_I81DvEqp-VEo-oxMtaQUIHPfNlHNVk/view?usp=sharing',
  },
  {
    date: '2025',
    tag: 'Laravel',
    title: 'LibriTrack taught me Laravel forces good structure',
    text: 'Models, migrations, roles. Building a library system in Laravel was less about the code and more about deciding things early.',
    href: 'https://github.com/abhiishek2408/Library-management-system',
  },
  {
    date: '2024',
    tag: 'Frontend',
    title: 'Grid or Flexbox? (my honest rule of thumb)',
    text: 'One-dimensional vs two-dimensional sounds obvious until 2am. The question I ask now: is it a row, or a whole layout?',
    href: 'https://github.com/abhiishek2408',
  },
];

const Blog = () => {
  return (
    <section className="relative w-full py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="font-label text-xs text-[#bc4420] dark:text-[#e07b4e] mb-3">04 — Notes</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
              Notes to self
            </h2>
          </div>
          <span className="font-hand text-2xl text-[#6f6455] dark:text-[#a79b89] -rotate-2">
            (mostly written so I don&apos;t forget the fix)
          </span>
        </motion.div>

        <div>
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
              className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline py-7 px-3 -mx-3 rounded-md border-t border-[#ddd2bd] dark:border-[#3b332a] last:border-b no-underline hover:bg-[#fffdf8] dark:hover:bg-[#211b16] transition-colors"
            >
              <div className="md:col-span-2 flex md:block items-center gap-3">
                <span className="font-label text-[11px] text-[#6f6455] dark:text-[#a79b89]">{note.date}</span>
                <span className="md:hidden font-label text-[10px] text-[#bc4420] dark:text-[#e07b4e]">{note.tag}</span>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-display text-2xl font-semibold text-[#211a13] dark:text-[#ede5d6] group-hover:text-[#bc4420] dark:group-hover:text-[#e07b4e] transition-colors">
                  {note.title}
                </h3>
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
          I write these as I learn things — the detailed versions live with the code on{' '}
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
