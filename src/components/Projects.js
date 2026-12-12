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
      'A React news platform with category filters, headline search and pagination. I built the interface and the API using Node.js, Express and MongoDB.',
    hardestPart:
      'Keeping category filters, search results and pagination in sync.',
    image: newsWeb,
    glow: 'from-sky-400 via-blue-600 to-cyan-200',
    github: 'https://github.com/abhiishek2408/online-news-platform',
    repo: 'github.com/abhiishek2408/online-news-platform',
  },
  {
    title: 'DineSmart',
    category: 'Restaurant management',
    tech: ['React', 'PHP', 'MySQL'],
    description:
      'A restaurant management app for handling tables, orders and bills, with an admin dashboard for a quick view of daily activity.',
    hardestPart:
      'Making sure order totals matched across the cart, bill and dashboard.',
    image: RestroWeb,
    glow: 'from-amber-300 via-orange-500 to-rose-500',
    github: 'https://github.com/abhiishek2408/Restaurant-Management-System-MERN-Stack',
    repo: 'github.com/abhiishek2408/Restaurant-Management-System-MERN-Stack',
  },
  {
    title: 'Eduzzle',
    category: 'Mobile app · React Native',
    tech: ['React Native', 'Express', 'Node.js'],
    description:
      'A React Native puzzle app for school students, built around short games that encourage problem-solving.',
    hardestPart:
      'Finding the right difficulty for each puzzle and making the touch gestures work as expected.',
    image: PuzzleApp,
    glow: 'from-violet-500 via-fuchsia-500 to-cyan-300',
    github: 'https://github.com/abhiishek2408/EduzzleApp-React-Native',
    repo: 'github.com/abhiishek2408/EduzzleApp-React-Native',
  },
  {
    title: 'LibriTrack',
    category: 'Library management',
    tech: ['Laravel', 'Blade', 'MySQL'],
    description:
      'A Laravel library system with separate librarian and student roles. It tracks book issues, returns and due dates.',
    hardestPart:
      'Keeping issue and return records clear, including who borrowed each book and when it is due.',
    image: Lms,
    glow: 'from-red-500 via-rose-700 to-orange-400',
    github: 'https://github.com/abhiishek2408/Library-management-system',
    repo: 'github.com/abhiishek2408/Library-management-system',
  },
];

const Projects = () => {
  return (
    <section className="relative w-full py-16">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-end justify-between gap-4 mb-6"
        >
          <div>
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
                <div className="relative isolate group">
                  <div
                    aria-hidden="true"
                    className={`absolute -inset-1 rounded-[1rem] bg-gradient-to-br ${project.glow} opacity-0 blur-[1px] transition-opacity duration-500 group-hover:opacity-100`}
                  />
                  <div className="relative z-10 rounded-lg overflow-hidden border border-[#ddd2bd] dark:border-[#3b332a] bg-white dark:bg-[#211b16] shadow-[0_12px_32px_rgba(33,26,19,0.08)] transition-transform duration-500 ease-out group-hover:scale-[0.86] group-hover:shadow-[0_18px_40px_rgba(33,26,19,0.28)]">
                    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#e7ddc9] dark:border-[#3b332a]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#d8cbb0] dark:bg-[#4a4238]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#d8cbb0] dark:bg-[#4a4238]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#d8cbb0] dark:bg-[#4a4238]" />
                      <span className="ml-2 text-[11px] font-mono text-[#6f6455] dark:text-[#a79b89] truncate">{project.repo}</span>
                    </div>
                    <div className="overflow-hidden">
                      <img
                        src={project.image.src}
                        alt={`${project.title} screenshot`}
                        className="block w-full h-64 sm:h-72 object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* write-up */}
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
                  {project.title}
                  <span className="font-sans text-base font-normal text-[#6f6455] dark:text-[#a79b89]"> — {project.category}</span>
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
          You can find more projects and experiments on{' '}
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
