import React from 'react';
import { motion } from 'framer-motion';
import {
  SiC, SiCplusplus, SiJavascript, SiPhp, SiHtml5, SiCss3, SiReact, SiAngular,
  SiNodedotjs, SiExpress, SiLaravel, SiDjango, SiMysql, SiPostgresql, SiMongodb,
  SiGit, SiDocker, SiPostman, SiFigma, SiFramer, SiCanva,
} from 'react-icons/si';
import { FaJava, FaLightbulb, FaMobileAlt, FaPalette, FaPenNib } from 'react-icons/fa';
import InternshipTraining from './InternshipTraining';

const toolbox = [
  {
    group: 'Languages I write in',
    items: [
      { name: 'JavaScript', icon: <SiJavascript className="text-[#d4a017]" /> },
      { name: 'C / C++', icon: <SiC className="text-blue-500" /> },
      { name: 'Java', icon: <FaJava className="text-red-500" /> },
      { name: 'PHP', icon: <SiPhp className="text-indigo-500" /> },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'HTML & CSS', icon: <span className="flex"><SiHtml5 className="text-[#e34f26]" /><SiCss3 className="text-[#1572b6] -ml-1" /></span> },
      { name: 'React', icon: <SiReact className="text-[#149eca]" /> },
      { name: 'React Native', icon: <SiReact className="text-[#61dafb]" /> },
      { name: 'Angular', icon: <SiAngular className="text-[#dd0031]" /> },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Node.js + Express', icon: <SiNodedotjs className="text-[#339933]" /> },
      { name: 'Laravel (PHP)', icon: <SiLaravel className="text-[#ff2d20]" /> },
      { name: 'Django (Python)', icon: <SiDjango className="text-[#0c4b33]" /> },
    ],
  },
  {
    group: 'Databases',
    items: [
      { name: 'MySQL', icon: <SiMysql className="text-[#4479a1]" /> },
      { name: 'PostgreSQL', icon: <SiPostgresql className="text-[#336791]" /> },
      { name: 'MongoDB', icon: <SiMongodb className="text-[#47a248]" /> },
    ],
  },
  {
    group: 'Tools & design',
    items: [
      { name: 'Git & GitHub', icon: <SiGit className="text-[#f05032]" /> },
      { name: 'Docker', icon: <SiDocker className="text-[#2496ed]" /> },
      { name: 'Postman', icon: <SiPostman className="text-[#ff6c37]" /> },
      { name: 'Figma', icon: <SiFigma className="text-[#a259ff]" /> },
      { name: 'Framer / Canva', icon: <span className="flex"><SiFramer className="text-[#211a13] dark:text-white" /><SiCanva className="text-[#00c4cc] -ml-1" /></span> },
      { name: 'Graphic Design', icon: <FaPalette className="text-[#e07b4e]" /> },
      { name: 'UI Design', icon: <SiFigma className="text-[#a259ff]" /> },
      { name: 'UX Design', icon: <FaLightbulb className="text-[#d4a017]" /> },
      { name: 'Logo Design', icon: <FaPenNib className="text-[#bc4420]" /> },
      { name: 'App Design', icon: <FaMobileAlt className="text-[#149eca]" /> },
    ],
  },
];

const toolboxItems = toolbox.flatMap((section) => section.items);
const toolboxRows = [
  toolboxItems.slice(0, Math.ceil(toolboxItems.length / 2)),
  toolboxItems.slice(Math.ceil(toolboxItems.length / 2)),
];

const ToolboxMarqueeRow = ({ items, reverse = false }) => (
  <div
    className="toolbox-marquee"
    role="list"
    aria-label={reverse ? 'Second toolbox row' : 'First toolbox row'}
  >
    <div className={`toolbox-marquee-track${reverse ? ' toolbox-marquee-track--reverse' : ''}`}>
      {[0, 1].map((copy) => (
        <div
          key={copy}
          className="toolbox-marquee-set"
          aria-hidden={copy === 1 ? 'true' : undefined}
        >
          {items.map((item) => (
            <span
              key={item.name}
              role="listitem"
              className="inline-flex shrink-0 items-center gap-2 px-3 py-2 rounded-lg border border-[#ddd2bd] dark:border-[#3b332a] bg-white dark:bg-[#211b16] text-sm text-[#4a4238] dark:text-[#cbc1ae] shadow-sm"
            >
              <span className="text-lg leading-none">{item.icon}</span>
              {item.name}
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const education = [
  { years: '2022 — 2026', title: 'B.Tech, Computer Science', place: 'Lovely Professional University', note: 'Graduated in 2026; focused on software development, data structures and databases.' },
  { years: '2019 — 2021', title: 'Senior Secondary (XII)', place: 'Glenhill School', note: 'Studied Mathematics, Physics and Chemistry.' },
  { years: '2017 — 2019', title: 'Secondary School (X)', place: 'Glenhill School', note: 'Completed secondary school at Glenhill School.' },
];

const About = () => {
  return (
    <section className="relative w-full py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-end justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
              A little about me
            </h2>
          </div>
          <span className="font-hand text-2xl text-[#6f6455] dark:text-[#a79b89] -rotate-2">B.Tech CSE graduate · LPU ’26</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="space-y-5 text-[17px] leading-relaxed text-[#4a4238] dark:text-[#cbc1ae]">
              <p>
                I&apos;m from <strong className="text-[#211a13] dark:text-[#ede5d6] font-semibold">Ghazipur, Uttar Pradesh</strong>,
                and I completed my B.Tech in Computer Science at LPU in 2026. I started with C, then
                moved on to React and learned how the pieces of a full-stack app fit together.
              </p>
              <p>
                I&apos;ve built a React Native puzzle app, a news platform, a restaurant billing
                system and a library manager. These projects have given me practice connecting
                interfaces, application logic and data across web and mobile.
              </p>
              <p>
                I try to keep my code clear and leave notes when I run into a problem, so it&apos;s
                easier to understand when I come back to it.
              </p>
              <p>
                Since graduating in 2026, I&apos;ve been building my skills in how applications handle
                growth and failure, and how to make them easier to maintain. Away from my laptop, I
                usually spend weekends playing cricket.
              </p>
            </div>
          </motion.div>

          {/* toolbox */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-xl border border-[#ddd2bd] dark:border-[#3b332a] bg-white dark:bg-[#211b16] p-5 sm:p-6 shadow-[0_10px_30px_rgba(33,26,19,0.06)]">
              <div className="flex flex-wrap items-end justify-between gap-3 mb-6 pb-5 border-b border-dashed border-[#ddd2bd] dark:border-[#3b332a]">
                <div>
                  <p className="font-label text-[9px] text-[#bc4420] dark:text-[#e07b4e] mb-1">My stack</p>
                  <h3 className="font-display text-2xl font-semibold text-[#211a13] dark:text-[#ede5d6]">My toolbox</h3>
                </div>
                <span className="font-hand text-lg text-[#bc4420] dark:text-[#e07b4e] -rotate-1">
                  Used in my projects
                </span>
              </div>
              <div className="space-y-3">
                <ToolboxMarqueeRow items={toolboxRows[0]} />
                <ToolboxMarqueeRow items={toolboxRows[1]} reverse />
              </div>
              <p className="mt-5 pt-4 border-t border-dashed border-[#ddd2bd] dark:border-[#3b332a] text-sm text-[#6f6455] dark:text-[#a79b89] italic">
                I add to this list as I work on new projects.
              </p>
            </div>
          </motion.div>
        </div>

        {/* experience */}
        <InternshipTraining />

        {/* education */}
        <div className="mt-20">
          <h3 className="font-display text-3xl font-semibold text-[#211a13] dark:text-[#ede5d6] mb-8">Education</h3>
          <div className="relative ml-1 border-l border-[#bc4420]/40 dark:border-[#e07b4e]/40">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="relative grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-7 pl-6 md:pl-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full bg-[#bc4420] ring-4 ring-[#f6f1e7] dark:bg-[#e07b4e] dark:ring-[#171310]"
                />
                <div className="md:col-span-12">
                  <h4 className="font-display text-xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
                    {edu.title}
                    <span className="text-[#bc4420] dark:text-[#e07b4e]"> · {edu.place}</span>
                  </h4>
                  <span className="mt-1 block font-label text-[11px] text-[#6f6455] dark:text-[#a79b89]">{edu.years}</span>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#6f6455] dark:text-[#a79b89] max-w-2xl">{edu.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
