import React from 'react';
import { motion } from 'framer-motion';
import { GiCricketBat } from 'react-icons/gi';
import {
  SiC, SiCplusplus, SiJavascript, SiPhp, SiHtml5, SiCss3, SiReact, SiAngular,
  SiNodedotjs, SiExpress, SiLaravel, SiDjango, SiMysql, SiPostgresql, SiMongodb,
  SiGit, SiDocker, SiPostman, SiFigma, SiFramer, SiCanva,
} from 'react-icons/si';
import { FaJava, FaArrowRight } from 'react-icons/fa';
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
    ],
  },
];

const education = [
  { years: '2022 — 2026', title: 'B.Tech, Computer Science', place: 'Lovely Professional University', note: 'Full-stack development, DSA, databases — and a lot of late-night debugging in the hostel.' },
  { years: '2019 — 2021', title: 'Senior Secondary (XII)', place: 'Glenhill School', note: 'Maths, Physics, Chemistry. The maths part turned out to be useful.' },
  { years: '2017 — 2019', title: 'Secondary School (X)', place: 'Glenhill School', note: 'General education, and where the "first computer" story started.' },
];

const About = () => {
  return (
    <section className="relative w-full py-24">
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
            <p className="font-label text-xs text-[#bc4420] dark:text-[#e07b4e] mb-3">01 — About</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
              A little about me
            </h2>
          </div>
          <span className="font-hand text-2xl text-[#6f6455] dark:text-[#a79b89] -rotate-2">(the short, honest version)</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="space-y-5 text-[17px] leading-relaxed text-[#4a4238] dark:text-[#cbc1ae]">
              <p>
                I&apos;m from <strong className="text-[#211a13] dark:text-[#ede5d6] font-semibold">Ghazipur, Uttar Pradesh</strong>, and
                I&apos;m finishing my B.Tech in Computer Science at LPU this year. My way into coding was
                pretty ordinary — C in first year, a few broken React apps, then slowly figuring out
                how the backend actually works.
              </p>
              <p>
                These days I build full-stack apps end to end: a news platform, a restaurant billing
                system, a library manager. Nothing fancy — just software that solves one specific
                person&apos;s specific headache. Honestly, that&apos;s my favourite kind.
              </p>
              <p>
                I like the unglamorous parts of the job: naming things well, writing down what broke
                and why, and leaving code the next person (usually future me) can understand.
              </p>
            </div>

            {/* currently note */}
            <div className="mt-10 border-2 border-dashed border-[#cbbb9d] dark:border-[#3b332a] rounded-lg p-6 bg-white/70 dark:bg-[#211b16]/60">
              <p className="font-label text-[11px] text-[#bc4420] dark:text-[#e07b4e] mb-4">Right now</p>
              <ul className="space-y-3 text-[15px] text-[#4a4238] dark:text-[#cbc1ae]">
                <li className="flex gap-3">
                  <FaArrowRight className="text-[#bc4420] dark:text-[#e07b4e] text-[11px] mt-1.5 shrink-0" />
                  Final-year projects and placement prep at LPU
                </li>
                <li className="flex gap-3">
                  <FaArrowRight className="text-[#bc4420] dark:text-[#e07b4e] text-[11px] mt-1.5 shrink-0" />
                  Going deeper into how systems scale (and fail)
                </li>
                <li className="flex gap-3 items-start">
                  <FaArrowRight className="text-[#bc4420] dark:text-[#e07b4e] text-[11px] mt-1.5 shrink-0" />
                  Cricket on weekends
                  <GiCricketBat className="text-lg text-[#6f6455] dark:text-[#a79b89] shrink-0" />
                </li>
              </ul>
            </div>
          </motion.div>

          {/* toolbox */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="rounded-lg border border-[#ddd2bd] dark:border-[#3b332a] bg-white dark:bg-[#211b16] p-7 shadow-[0_10px_30px_rgba(33,26,19,0.06)]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-7">
                <h3 className="font-display text-2xl font-semibold text-[#211a13] dark:text-[#ede5d6]">My toolbox</h3>
                <span className="font-hand text-xl text-[#bc4420] dark:text-[#e07b4e] -rotate-1">only things I&apos;ve actually used</span>
              </div>
              <div className="space-y-6">
                {toolbox.map((section) => (
                  <div key={section.group}>
                    <p className="font-label text-[10px] text-[#6f6455] dark:text-[#a79b89] mb-3">{section.group}</p>
                    <div className="flex flex-wrap gap-2">
                      {section.items.map((item) => (
                        <span
                          key={item.name}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#ddd2bd] dark:border-[#3b332a] text-sm text-[#4a4238] dark:text-[#cbc1ae] hover:border-[#bc4420] hover:text-[#bc4420] dark:hover:text-[#e07b4e] transition-colors cursor-default"
                        >
                          <span className="text-base leading-none">{item.icon}</span>
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-7 pt-5 border-t border-dashed border-[#ddd2bd] dark:border-[#3b332a] text-sm text-[#6f6455] dark:text-[#a79b89] italic">
                …and whatever the project needs next. Learning that on the job is half the fun.
              </p>
            </div>
          </motion.div>
        </div>

        {/* experience */}
        <InternshipTraining />

        {/* education */}
        <div className="mt-20">
          <h3 className="font-display text-3xl font-semibold text-[#211a13] dark:text-[#ede5d6] mb-8">Education</h3>
          <div>
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-7 border-t border-[#ddd2bd] dark:border-[#3b332a] last:border-b"
              >
                <div className="md:col-span-2">
                  <span className="font-label text-[11px] text-[#6f6455] dark:text-[#a79b89]">{edu.years}</span>
                </div>
                <div className="md:col-span-10">
                  <h4 className="font-display text-xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
                    {edu.title}
                    <span className="text-[#bc4420] dark:text-[#e07b4e]"> · {edu.place}</span>
                  </h4>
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
