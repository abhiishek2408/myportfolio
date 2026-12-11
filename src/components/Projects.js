import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaArrowRight } from 'react-icons/fa';
import newsWeb from '../image/NewsWeb.png';
import RestroWeb from '../image/RestroWeb.png';
import Lms from '../image/Library.jpeg';
import PuzzleApp from '../image/Puzzle.jpg';

const projects = [
  {
    title: 'Eco-News Platform',
    category: 'Full-stack web app',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    description:
      'A news platform where readers browse by category and search headlines without the page reloading every two seconds. Built the API and the interface, end to end.',
    hardestPart:
      'Making category filters, search and pagination agree with each other — the state juggling took longer than the actual pages.',
    image: newsWeb,
    github: 'https://github.com/abhiishek2408/online-news-platform',
    repo: 'github.com/abhiishek2408/online-news-platform',
  },
  {
    title: 'DineSmart',
    category: 'Restaurant management',
    tech: ['React', 'PHP', 'MySQL'],
    description:
      'Billing and order management for a small restaurant setup — tables, orders, bills, and an admin dashboard to see the day at a glance instead of in a register book.',
    hardestPart:
      'Getting the billing maths to match everywhere: cart, printed bill and dashboard had to show the same numbers, always.',
    image: RestroWeb,
    github: 'https://github.com/abhiishek2408/Restaurant-Management-System-MERN-Stack',
    repo: 'github.com/abhiishek2408/Restaurant-Management-System-MERN-Stack',
  },
  {
    title: 'Eduzzle',
    category: 'Mobile app · React Native',
    tech: ['React Native', 'Express', 'Node.js'],
    description:
      'A puzzle app for school kids — short, friendly games meant to make you stop and actually think instead of just tapping fast.',
    hardestPart:
      'Designing puzzles a kid can finish but still feels clever about. React Native gestures fought back more than once.',
    image: PuzzleApp,
    github: 'https://github.com/abhiishek2408/EduzzleApp-React-Native',
    repo: 'github.com/abhiishek2408/EduzzleApp-React-Native',
  },
  {
    title: 'LibriTrack',
    category: 'Library management',
    tech: ['Laravel', 'Blade', 'MySQL'],
    description:
      'A library system with separate roles for librarian and students — issuing, returning, and knowing exactly who has which book right now.',
    hardestPart:
      'Issue/return tracking with due dates. "Who has this book, and since when?" had to be answerable in one click.',
    image: Lms,
    github: 'https://github.com/abhiishek2408/Library-management-system',
    repo: 'github.com/abhiishek2408/Library-management-system',
  },
];

const Projects = () => {
  return (
    <section className="relative w-full py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-end justify-between gap-4 mb-6"
        >
          <div>
            <p className="font-label text-xs text-[#bc4420] dark:text-[#e07b4e] mb-3">02 — Work</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
              Things I&apos;ve built
            </h2>
          </div>
          <span className="font-hand text-2xl text-[#6f6455] dark:text-[#a79b89] -rotate-2">(full code on GitHub — bugs documented too)</span>
        </motion.div>

        <div>
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center py-12 border-t border-dashed border-[#cbbb9d] dark:border-[#3b332a] ${
                i === projects.length - 1 ? 'border-b' : ''
              }`}
            >
              {/* screenshot in a plain browser frame */}
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="rounded-lg overflow-hidden border border-[#ddd2bd] dark:border-[#3b332a] bg-[#fffdf8] dark:bg-[#211b16] shadow-[0_12px_32px_rgba(33,26,19,0.08)] group">
                  <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#e7ddc9] dark:border-[#3b332a]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d8cbb0] dark:bg-[#4a4238]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d8cbb0] dark:bg-[#4a4238]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d8cbb0] dark:bg-[#4a4238]" />
                    <span className="ml-2 text-[11px] font-mono text-[#6f6455] dark:text-[#a79b89] truncate">{project.repo}</span>
                  </div>
                  <div className="overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      className="w-full h-64 sm:h-72 object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>

              {/* write-up */}
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <p className="font-label text-[11px] text-[#bc4420] dark:text-[#e07b4e] mb-3">
                  {String(i + 1).padStart(2, '0')} · {project.category}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
                  {project.title}
                </h3>
                <p className="mt-4 text-[16px] leading-relaxed text-[#6f6455] dark:text-[#a79b89]">
                  {project.description}
                </p>
                <div className="mt-5 pl-4 border-l-2 border-[#bc4420] dark:border-[#e07b4e]">
                  <p className="font-label text-[10px] text-[#6f6455] dark:text-[#a79b89] mb-1.5">Hardest part</p>
                  <p className="text-[15px] italic leading-relaxed text-[#4a4238] dark:text-[#cbc1ae]">
                    {project.hardestPart}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded bg-[#efe7d5] dark:bg-[#2b241c] text-[12px] font-medium text-[#6f6455] dark:text-[#a79b89]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-7 font-semibold text-[15px] text-[#211a13] dark:text-[#ede5d6] no-underline group/link"
                >
                  <FaGithub className="text-lg group-hover/link:text-[#bc4420] transition-colors" />
                  <span className="border-b-2 border-[#bc4420] dark:border-[#e07b4e] pb-0.5">View the code</span>
                  <FaArrowRight className="text-[10px] group-hover/link:translate-x-1 group-hover/link:text-[#bc4420] transition-all" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 text-center text-[15px] text-[#6f6455] dark:text-[#a79b89]"
        >
          More experiments and half-finished ideas live on{' '}
          <a
            href="https://github.com/abhiishek2408"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#bc4420] dark:text-[#e07b4e] no-underline hover:underline underline-offset-4"
          >
            my GitHub
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
};

export default Projects;
